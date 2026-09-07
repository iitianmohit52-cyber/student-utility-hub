import { createElement } from '../utils/dom.js';
import { categories, tools } from '../tools/toolRegistry.js';
import { articles } from '../tools/articleRegistry.js';
import { getFavorites, getRecentlyUsed } from '../utils/userStorage.js';
import { navigate } from '../router.js';
import { Analytics, AnalyticsEvents } from '../analytics/analytics.js';

export const renderHero = (container) => {
    const heroSection = createElement('section', 'hero-section');
    
    // Check for returning user data (Favorites & Recents)
    const favIds = getFavorites();
    const recentIds = getRecentlyUsed();
    const hasRetentionData = favIds.length > 0 || recentIds.length > 0;

    let retentionHTML = '';
    if (hasRetentionData) {
        const topRecentIds = [...new Set([...recentIds, ...favIds])].slice(0, 5);
        const retentionTools = tools.filter(t => topRecentIds.includes(t.id));

        if (retentionTools.length > 0) {
            retentionHTML = `
                <div class="retention-user-panel" role="region" aria-label="Recent and Favorite Tools">
                    <div class="retention-header">
                        <strong class="retention-title">👋 Welcome Back!</strong>
                        <span class="retention-subtitle">Quick jump to your recent and favorited utilities:</span>
                    </div>
                    <div class="retention-pills">
                        ${retentionTools.map(t => `
                            <button type="button" class="retention-pill-btn" data-slug="${t.slug}" aria-label="Open ${t.name}">
                                <span>${t.icon}</span> <span>${t.name}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;
        }
    }

    // Category counts derived directly from actual tool registry
    const categoryCounts = {};
    tools.forEach(t => {
        categoryCounts[t.category] = (categoryCounts[t.category] || 0) + 1;
    });

    const activeCategories = categories.filter(c => c.id !== 'all');

    heroSection.innerHTML = `
        <div class="hero-ambient-glow" aria-hidden="true">
            <div class="ambient-orb ambient-orb-1"></div>
            <div class="ambient-orb ambient-orb-2"></div>
            <div class="ambient-grid-overlay"></div>
        </div>
        
        <div class="hero-content">
            ${retentionHTML}
            
            <div class="hero-badge-wrapper">
                <span class="hero-badge">
                    <span class="badge-dot"></span>
                    StudentOS · ${tools.length}+ Free Client-Side Tools
                </span>
            </div>
            
            <h1 class="hero-title">
                Everything a student needs, <span class="gradient-text">in one place.</span>
            </h1>
            
            <p class="hero-description">
                Study smarter, plan better, manage your money, and get everyday student tasks done — without jumping between dozens of websites.
            </p>
            
            <!-- Hero Search-First Bar (Command Palette Style) -->
            <div class="hero-search-wrapper" role="search" aria-label="Search all tools and workflows">
                <div class="hero-search-box">
                    <span class="hero-search-icon" aria-hidden="true">🔍</span>
                    <input 
                        type="text" 
                        id="heroSearchInput" 
                        class="hero-search-input" 
                        placeholder="What do you need help with? e.g. calculate my CGPA, plan study time, budget..." 
                        autocomplete="off" 
                        spellcheck="false"
                        aria-label="Search tools, guides, and workflows"
                        aria-autocomplete="list"
                        aria-controls="heroSearchResults"
                    />
                    <button type="button" class="hero-search-clear-btn" id="heroSearchClearBtn" aria-label="Clear search query" style="display: none;">✕</button>
                    <span class="hero-search-shortcut" aria-hidden="true"><kbd>Ctrl</kbd> <kbd>K</kbd></span>
                </div>
                
                <!-- Live Search Dropdown Suggestions -->
                <div class="hero-search-results" id="heroSearchResults" role="listbox" aria-label="Tool and workflow results" style="display: none;"></div>
            </div>

            <!-- Hero Quick Actions (Intent-Based Real Workflows) -->
            <div class="hero-quick-actions" role="region" aria-label="Student Quick Actions">
                <span class="quick-actions-label">QUICK ACTIONS:</span>
                <div class="quick-actions-pills">
                    <button type="button" class="quick-action-pill" data-target="/tools/gpa-calculator">
                        <span>📚</span> Calculate my grades
                    </button>
                    <button type="button" class="quick-action-pill" data-scroll="#study-academic">
                        <span>⏱️</span> Plan my study time
                    </button>
                    <button type="button" class="quick-action-pill" data-scroll="#plan-semester">
                        <span>📝</span> Manage an assignment
                    </button>
                    <button type="button" class="quick-action-pill" data-scroll="#study-academic">
                        <span>🎯</span> Prepare for an exam
                    </button>
                    <button type="button" class="quick-action-pill" data-scroll="#student-money">
                        <span>💰</span> Plan my student budget
                    </button>
                    <button type="button" class="quick-action-pill" data-target="/pdf-tools">
                        <span>📄</span> Work with a PDF
                    </button>
                </div>
            </div>
        </div>
        
        <!-- Quick Category Navigation Strip -->
        <div class="hero-category-strip-container" id="categories-nav">
            <div class="hero-category-strip" role="navigation" aria-label="Quick Category Navigation">
                ${activeCategories.map(cat => {
                    const count = categoryCounts[cat.id] || 0;
                    const catSlug = cat.id === 'calculator' ? 'calculators' : `${cat.id}-tools`;
                    return `
                        <a href="/${catSlug}" class="category-strip-pill" data-category="${cat.id}">
                            <span class="cat-pill-icon">${cat.icon}</span>
                            <span class="cat-pill-name">${cat.name}</span>
                            <span class="cat-pill-count">${count}</span>
                        </a>
                    `;
                }).join('')}
            </div>
        </div>
    `;

    // Retention Pill Click Handlers
    heroSection.querySelectorAll('.retention-pill-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const slug = btn.getAttribute('data-slug');
            if (slug) navigate(`/tools/${slug}`);
        });
    });

    // Category Strip Click Handlers (SPA Navigation)
    heroSection.querySelectorAll('.category-strip-pill').forEach(pill => {
        pill.addEventListener('click', (e) => {
            e.preventDefault();
            const href = pill.getAttribute('href');
            if (href) navigate(href);
        });
    });

    // Quick Action Pill Click Handlers
    heroSection.querySelectorAll('.quick-action-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            const target = pill.getAttribute('data-target');
            const scrollId = pill.getAttribute('data-scroll');

            Analytics.event(AnalyticsEvents.STUDENTOS_ACTION_CLICKED, { 
                action_text: pill.textContent.trim(),
                target: target || scrollId 
            });

            if (target) {
                navigate(target);
            } else if (scrollId) {
                const targetEl = document.querySelector(scrollId);
                if (targetEl) {
                    targetEl.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Hero Live Search Logic with Intent Matching
    const searchInput = heroSection.querySelector('#heroSearchInput');
    const searchResults = heroSection.querySelector('#heroSearchResults');
    const clearBtn = heroSection.querySelector('#heroSearchClearBtn');

    let activeSuggestionIndex = -1;

    // Student Intent Keywords Dictionary
    const workflowIntents = [
        {
            keywords: ['cgpa', 'gpa', 'grades', 'percentage', 'marks', 'scale', 'convert grade', 'calculate my cgpa', 'how much do i need'],
            title: 'Calculate My Grades & CGPA',
            desc: 'Semester GPA Calculator, CGPA to Percentage, GPA Scale Converter',
            icon: '🎓',
            type: 'WORKFLOW',
            route: '/tools/gpa-calculator'
        },
        {
            keywords: ['exam', 'countdown', 'finals', 'midterm', 'prepare for an exam', 'study schedule', 'exam countdown'],
            title: 'Exam Study Time & Countdown',
            desc: 'Calculate daily study hours, topic milestones, and exam countdowns',
            icon: '🎯',
            type: 'WORKFLOW',
            scroll: '#study-academic'
        },
        {
            keywords: ['pomodoro', 'focus', 'study time', 'timer', 'plan my study time', '25 minutes', 'stopwatch'],
            title: 'Pomodoro Study Focus Timer',
            desc: 'Timed 25-minute study intervals with automated break cycles',
            icon: '⏱️',
            type: 'WORKFLOW',
            route: '/tools/pomodoro-timer'
        },
        {
            keywords: ['budget', 'money', 'rent', 'expense', 'student budget', 'plan my student budget', 'affordability', 'cost'],
            title: 'Student Monthly Budget Calculator',
            desc: 'Calculate living costs, rent affordability (30% rule), and part-time hours',
            icon: '💰',
            type: 'WORKFLOW',
            scroll: '#student-money'
        },
        {
            keywords: ['assignment', 'task', 'homework', 'manage an assignment', 'due date', 'coursework', 'deadline'],
            title: 'Assignment & Task Planner',
            desc: 'Track assignment deadlines, priority, and remaining days locally',
            icon: '📝',
            type: 'WORKFLOW',
            scroll: '#plan-semester'
        },
        {
            keywords: ['pdf', 'compress a pdf', 'merge pdf', 'split pdf', 'work with a pdf', 'convert image to pdf'],
            title: 'PDF & Document Suite',
            desc: 'Compress, merge, split, watermark, and sign PDF files client-side',
            icon: '📄',
            type: 'WORKFLOW',
            route: '/pdf-tools'
        },
        {
            keywords: ['abroad', 'international', 'visa', 'study abroad', 'living cost abroad', 'foreign student'],
            title: 'International Student Tools',
            desc: 'Living costs, tuition planning, visa work caps, and abroad budgeting',
            icon: '🌍',
            type: 'WORKFLOW',
            route: '/international-student-tools'
        }
    ];

    // Local Recent Searches Store
    const RECENT_SEARCHES_KEY = 'studentos_recent_searches';
    const getRecentSearches = () => {
        try {
            const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    };

    const addRecentSearch = (term) => {
        if (!term || typeof term !== 'string') return;
        const clean = term.trim();
        if (clean.length < 2) return;
        try {
            const existing = getRecentSearches().filter(q => q.toLowerCase() !== clean.toLowerCase());
            existing.unshift(clean);
            localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(existing.slice(0, 5)));
        } catch {}
    };

    const clearRecentSearches = () => {
        try {
            localStorage.removeItem(RECENT_SEARCHES_KEY);
        } catch {}
    };

    const renderEmptyStateSuggestions = () => {
        const recents = getRecentSearches();
        let html = '';
        if (recents.length > 0) {
            html += `
                <div class="search-recents-section" style="padding: 0.75rem 1rem 0.5rem; border-bottom: 1px solid var(--border-subtle);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                        <span style="font-size: 0.75rem; font-weight: 700; color: var(--text-muted); letter-spacing: 0.05em;">🕒 RECENT SEARCHES</span>
                        <button type="button" id="clearSearchHistoryBtn" style="background: none; border: none; font-size: 0.75rem; color: var(--accent-color); cursor: pointer;">Clear history</button>
                    </div>
                    <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
                        ${recents.map(q => `<button type="button" class="search-recent-chip" data-query="${escapeHtml(q)}" style="background: var(--surface-elevated); border: 1px solid var(--tool-card-border); color: var(--text-primary); padding: 0.3rem 0.65rem; border-radius: 50px; font-size: 0.8rem; cursor: pointer;">${escapeHtml(q)}</button>`).join('')}
                    </div>
                </div>
            `;
        }
        html += `
            <div class="search-quick-suggestions" style="padding: 0.75rem 1rem;">
                <div style="font-size: 0.75rem; font-weight: 700; color: var(--text-muted); letter-spacing: 0.05em; margin-bottom: 0.5rem;">⚡ POPULAR UTILITIES</div>
                <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
                    <button type="button" class="search-recent-chip" data-query="GPA" style="background: var(--surface-elevated); border: 1px solid var(--tool-card-border); color: var(--text-primary); padding: 0.3rem 0.65rem; border-radius: 50px; font-size: 0.8rem; cursor: pointer;">🎓 GPA Calculator</button>
                    <button type="button" class="search-recent-chip" data-query="PDF Merge" style="background: var(--surface-elevated); border: 1px solid var(--tool-card-border); color: var(--text-primary); padding: 0.3rem 0.65rem; border-radius: 50px; font-size: 0.8rem; cursor: pointer;">📄 Merge PDF</button>
                    <button type="button" class="search-recent-chip" data-query="Pomodoro" style="background: var(--surface-elevated); border: 1px solid var(--tool-card-border); color: var(--text-primary); padding: 0.3rem 0.65rem; border-radius: 50px; font-size: 0.8rem; cursor: pointer;">⏱️ Pomodoro Timer</button>
                    <button type="button" class="search-recent-chip" data-query="Student Budget" style="background: var(--surface-elevated); border: 1px solid var(--tool-card-border); color: var(--text-primary); padding: 0.3rem 0.65rem; border-radius: 50px; font-size: 0.8rem; cursor: pointer;">💰 Monthly Budget</button>
                    <button type="button" class="search-recent-chip" data-query="Image Compress" style="background: var(--surface-elevated); border: 1px solid var(--tool-card-border); color: var(--text-primary); padding: 0.3rem 0.65rem; border-radius: 50px; font-size: 0.8rem; cursor: pointer;">🖼️ Compress Image</button>
                </div>
            </div>
        `;
        searchResults.innerHTML = html;
        searchResults.style.display = 'block';

        const clearHistory = searchResults.querySelector('#clearSearchHistoryBtn');
        if (clearHistory) {
            clearHistory.onclick = (e) => {
                e.stopPropagation();
                clearRecentSearches();
                renderEmptyStateSuggestions();
            };
        }

        searchResults.querySelectorAll('.search-recent-chip').forEach(chip => {
            chip.onclick = (e) => {
                e.stopPropagation();
                const q = chip.getAttribute('data-query');
                if (q && searchInput) {
                    searchInput.value = q;
                    renderHeroSearchResults(q);
                    addRecentSearch(q);
                }
            };
        });
    };

    const renderHeroSearchResults = (query) => {
        const cleanQuery = query.trim().toLowerCase();
        activeSuggestionIndex = -1;

        if (!cleanQuery) {
            renderEmptyStateSuggestions();
            if (clearBtn) clearBtn.style.display = 'none';
            return;
        }

        if (clearBtn) clearBtn.style.display = 'flex';

        // 1. Match Workflow Intents
        const matchedWorkflows = workflowIntents.filter(wf => 
            wf.keywords.some(k => k.includes(cleanQuery) || cleanQuery.includes(k))
        ).slice(0, 2);

        // 2. Match Tools
        const matchedTools = tools.filter(tool => {
            const nameMatch = tool.name.toLowerCase().includes(cleanQuery);
            const descMatch = tool.description.toLowerCase().includes(cleanQuery);
            const kwMatch = tool.keywords && tool.keywords.some(k => k.toLowerCase().includes(cleanQuery));
            const catMatch = tool.category.toLowerCase().includes(cleanQuery);
            return nameMatch || descMatch || kwMatch || catMatch;
        }).slice(0, 5);

        // 3. Match Guides
        const matchedGuides = articles ? articles.filter(a => 
            a.title.toLowerCase().includes(cleanQuery) || 
            (a.summary && a.summary.toLowerCase().includes(cleanQuery))
        ).slice(0, 2) : [];

        const totalMatches = matchedWorkflows.length + matchedTools.length + matchedGuides.length;

        if (totalMatches === 0) {
            searchResults.innerHTML = `
                <div class="search-no-results">
                    <span class="no-results-emoji">🔍</span>
                    <span>No tools found matching "<strong>${escapeHtml(query)}</strong>"</span>
                    <button type="button" class="btn-link-sm" id="heroSearchBrowseAll">Browse all ${tools.length}+ utilities →</button>
                </div>
            `;
            searchResults.style.display = 'block';

            const browseAll = searchResults.querySelector('#heroSearchBrowseAll');
            if (browseAll) {
                browseAll.addEventListener('click', () => {
                    searchResults.style.display = 'none';
                    const targetEl = document.getElementById('everyday-utilities') || document.querySelector('.tool-grid');
                    if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
                });
            }
            return;
        }

        let resultsHTML = '';

        // Render Workflow Suggestions
        matchedWorkflows.forEach((wf, idx) => {
            resultsHTML += `
                <div class="search-suggestion-item is-workflow" role="option" data-route="${wf.route || ''}" data-scroll="${wf.scroll || ''}" data-index="${idx}" tabindex="-1">
                    <div class="suggestion-item-icon">${wf.icon}</div>
                    <div class="suggestion-item-content">
                        <div class="suggestion-item-title">${escapeHtml(wf.title)}</div>
                        <div class="suggestion-item-desc">${escapeHtml(wf.desc)}</div>
                    </div>
                    <span class="suggestion-item-category tag-workflow">WORKFLOW</span>
                </div>
            `;
        });

        // Render Tool Suggestions
        matchedTools.forEach((tool, idx) => {
            resultsHTML += `
                <div class="search-suggestion-item" role="option" data-slug="${tool.slug}" data-index="${matchedWorkflows.length + idx}" tabindex="-1">
                    <div class="suggestion-item-icon">${tool.icon}</div>
                    <div class="suggestion-item-content">
                        <div class="suggestion-item-title">${highlightMatch(tool.name, cleanQuery)}</div>
                        <div class="suggestion-item-desc">${escapeHtml(tool.description)}</div>
                    </div>
                    <span class="suggestion-item-category">${tool.category.toUpperCase()}</span>
                </div>
            `;
        });

        // Render Guide Suggestions
        matchedGuides.forEach((art, idx) => {
            resultsHTML += `
                <div class="search-suggestion-item is-guide" role="option" data-guide="${art.slug}" data-index="${matchedWorkflows.length + matchedTools.length + idx}" tabindex="-1">
                    <div class="suggestion-item-icon">📚</div>
                    <div class="suggestion-item-content">
                        <div class="suggestion-item-title">${highlightMatch(art.title, cleanQuery)}</div>
                        <div class="suggestion-item-desc">${escapeHtml(art.summary)}</div>
                    </div>
                    <span class="suggestion-item-category tag-guide">GUIDE</span>
                </div>
            `;
        });

        searchResults.innerHTML = resultsHTML;
        searchResults.style.display = 'block';

        // Add Click Handlers to Suggestion Items
        searchResults.querySelectorAll('.search-suggestion-item').forEach(item => {
            item.addEventListener('click', () => {
                searchResults.style.display = 'none';
                const slug = item.getAttribute('data-slug');
                const route = item.getAttribute('data-route');
                const scrollId = item.getAttribute('data-scroll');
                const guideSlug = item.getAttribute('data-guide');

                if (slug) {
                    addRecentSearch(searchInput.value || slug);
                    navigate(`/tools/${slug}`);
                } else if (route) {
                    addRecentSearch(searchInput.value || route);
                    navigate(route);
                } else if (guideSlug) {
                    addRecentSearch(searchInput.value || guideSlug);
                    navigate(`/guides/${guideSlug}`);
                } else if (scrollId) {
                    addRecentSearch(searchInput.value || scrollId);
                    const el = document.querySelector(scrollId);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    };

    if (searchInput) {
        searchInput.addEventListener('focus', () => {
            if (!searchInput.value.trim()) {
                renderHeroSearchResults('');
            }
        });

        searchInput.addEventListener('input', (e) => {
            renderHeroSearchResults(e.target.value);
            const globalSearch = document.getElementById('globalSearch');
            if (globalSearch && globalSearch !== searchInput) {
                globalSearch.value = e.target.value;
            }
        });

        searchInput.addEventListener('keydown', (e) => {
            const items = searchResults.querySelectorAll('.search-suggestion-item');
            if (searchResults.style.display !== 'none' && items.length > 0) {
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    activeSuggestionIndex = (activeSuggestionIndex + 1) % items.length;
                    updateActiveSuggestion(items);
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    activeSuggestionIndex = (activeSuggestionIndex - 1 + items.length) % items.length;
                    updateActiveSuggestion(items);
                } else if (e.key === 'Enter') {
                    e.preventDefault();
                    const targetItem = (activeSuggestionIndex >= 0 && items[activeSuggestionIndex]) ? items[activeSuggestionIndex] : items[0];
                    if (targetItem) {
                        targetItem.click();
                    }
                } else if (e.key === 'Escape') {
                    searchResults.style.display = 'none';
                }
            }
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (searchInput) {
                searchInput.value = '';
                searchInput.focus();
                renderHeroSearchResults('');
            }
        });
    }

    // Close search dropdown on outside click
    document.addEventListener('click', (e) => {
        if (!heroSection.contains(e.target)) {
            if (searchResults) searchResults.style.display = 'none';
        }
    });

    const updateActiveSuggestion = (items) => {
        items.forEach((item, idx) => {
            if (idx === activeSuggestionIndex) {
                item.classList.add('active');
                item.scrollIntoView({ block: 'nearest' });
            } else {
                item.classList.remove('active');
            }
        });
    };

    container.appendChild(heroSection);
};

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, (m) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[m]));
}

function highlightMatch(text, query) {
    if (!query) return escapeHtml(text);
    const escapedText = escapeHtml(text);
    const lower = escapedText.toLowerCase();
    const index = lower.indexOf(query);
    if (index === -1) return escapedText;
    const match = escapedText.substring(index, index + query.length);
    return `${escapedText.substring(0, index)}<mark class="search-highlight">${match}</mark>${escapedText.substring(index + query.length)}`;
}
