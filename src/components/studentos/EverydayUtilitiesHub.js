import { tools } from '../../tools/toolRegistry.js';
import { createToolCard } from '../../utils/dom.js';
import { navigate } from '../../router.js';
import { Analytics, AnalyticsEvents } from '../../analytics/analytics.js';

export const renderEverydayUtilitiesHub = (container) => {
    // Dynamically calculate counts from actual registry
    const categoryCounts = {
        all: tools.length,
        pdf: tools.filter(t => t.category === 'pdf').length,
        image: tools.filter(t => t.category === 'image').length,
        developer: tools.filter(t => t.category === 'developer').length,
        calculator: tools.filter(t => t.category === 'calculator').length,
        text: tools.filter(t => t.category === 'text').length,
        student: tools.filter(t => t.category === 'student').length,
        media: tools.filter(t => t.category === 'media').length
    };

    container.innerHTML = `
        <section class="studentos-hub-section reveal-on-scroll" id="everyday-utilities" aria-label="Everyday Student Utilities">
            <div class="hub-header">
                <div class="hub-badge">
                    <span class="hub-badge-dot"></span>
                    <span>STUDENTOS PILLAR 4</span>
                </div>
                <h2 class="hub-title">Everyday Student Utilities</h2>
                <p class="hub-subtitle">From last-minute PDF merges to developer tools and image resizing — your full browser workbench.</p>
            </div>

            <!-- Filter Tabs with Dynamic Real Counts -->
            <div class="utilities-filter-bar">
                <div class="utilities-tabs-scroll" role="tablist" aria-label="Utility Categories">
                    <button type="button" class="util-tab-btn active" data-filter="all" role="tab" aria-selected="true">
                        <span>✨ All Utilities</span>
                        <span class="tab-count-badge">${categoryCounts.all}</span>
                    </button>
                    <button type="button" class="util-tab-btn" data-filter="pdf" role="tab" aria-selected="false">
                        <span>📄 PDF</span>
                        <span class="tab-count-badge">${categoryCounts.pdf}</span>
                    </button>
                    <button type="button" class="util-tab-btn" data-filter="image" role="tab" aria-selected="false">
                        <span>🖼️ Image</span>
                        <span class="tab-count-badge">${categoryCounts.image}</span>
                    </button>
                    <button type="button" class="util-tab-btn" data-filter="text" role="tab" aria-selected="false">
                        <span>📝 Text</span>
                        <span class="tab-count-badge">${categoryCounts.text}</span>
                    </button>
                    <button type="button" class="util-tab-btn" data-filter="developer" role="tab" aria-selected="false">
                        <span>💻 Developer</span>
                        <span class="tab-count-badge">${categoryCounts.developer}</span>
                    </button>
                    <button type="button" class="util-tab-btn" data-filter="calculator" role="tab" aria-selected="false">
                        <span>🧮 Calculators</span>
                        <span class="tab-count-badge">${categoryCounts.calculator}</span>
                    </button>
                    <button type="button" class="util-tab-btn" data-filter="media" role="tab" aria-selected="false">
                        <span>🎵 Media</span>
                        <span class="tab-count-badge">${categoryCounts.media}</span>
                    </button>
                </div>

                <div class="utilities-search-inline">
                    <span class="search-icon-sm">🔍</span>
                    <input type="text" id="utilFilterSearch" placeholder="Filter by name or tag..." aria-label="Quick filter utilities" />
                </div>
            </div>

            <!-- Active Category Banner & Deep Link -->
            <div class="util-category-info-strip" id="utilCategoryInfoStrip" style="display: none;">
                <span id="utilCategoryDescription"></span>
                <a href="/pdf-tools" id="utilCategoryPageLink" class="btn-link-xs">View full category page →</a>
            </div>

            <!-- Dynamic Tool Grid -->
            <div class="tool-grid" id="utilitiesToolGrid"></div>
        </section>
    `;

    const grid = container.querySelector('#utilitiesToolGrid');
    const searchInput = container.querySelector('#utilFilterSearch');
    const tabBtns = container.querySelectorAll('.util-tab-btn');
    const infoStrip = container.querySelector('#utilCategoryInfoStrip');
    const catDesc = container.querySelector('#utilCategoryDescription');
    const catLink = container.querySelector('#utilCategoryPageLink');

    let currentFilter = 'all';
    let searchQuery = '';

    const categoryPaths = {
        pdf: { path: '/pdf-tools', desc: 'Merge, split, compress, watermark, protect, and sign PDF documents.' },
        image: { path: '/image-tools', desc: 'Compress, convert, crop, resize, and edit photos and graphics.' },
        text: { path: '/text-tools', desc: 'Format, analyze, clean, diff check, and convert text content.' },
        developer: { path: '/developer-tools', desc: 'JSON/SQL formatters, Base64, JWT decoders, regex testing, and hash generators.' },
        calculator: { path: '/calculators', desc: 'Loan EMIs, SIP investments, salary conversion, GST, and math calculations.' },
        media: { path: '/media-tools', desc: 'Trim audio clips and convert media formats client-side.' }
    };

    const renderFilteredGrid = () => {
        if (!grid) return;
        grid.innerHTML = '';

        const filtered = tools.filter(tool => {
            const matchesCategory = (currentFilter === 'all') || (tool.category === currentFilter);
            if (!matchesCategory) return false;

            if (!searchQuery) return true;
            const q = searchQuery.toLowerCase();
            const nameMatch = tool.name.toLowerCase().includes(q);
            const descMatch = tool.description.toLowerCase().includes(q);
            const kwMatch = tool.keywords && tool.keywords.some(k => k.toLowerCase().includes(q));
            return nameMatch || descMatch || kwMatch;
        });

        // Update Category Strip
        if (currentFilter !== 'all' && categoryPaths[currentFilter] && infoStrip && catDesc && catLink) {
            infoStrip.style.display = 'flex';
            catDesc.textContent = categoryPaths[currentFilter].desc;
            catLink.href = categoryPaths[currentFilter].path;
            catLink.textContent = `Browse dedicated ${currentFilter.toUpperCase()} hub (${categoryCounts[currentFilter]} tools) →`;
        } else if (infoStrip) {
            infoStrip.style.display = 'none';
        }

        if (filtered.length === 0) {
            grid.innerHTML = `
                <div class="search-no-results-box" style="grid-column: 1 / -1; text-align:center; padding:3rem 1rem;">
                    <span style="font-size:2.5rem; display:block; margin-bottom:0.5rem;">🔍</span>
                    <strong style="color:var(--text-primary); font-size:1.15rem;">No utilities found for "${escapeHtml(searchQuery)}"</strong>
                    <p style="color:var(--text-secondary); margin-top:0.25rem;">Try clearing your search query or selecting "All Utilities".</p>
                </div>
            `;
            return;
        }

        // Limit initial display in "all" view to top 16 popular utilities for performance, full list in category view
        const displayItems = (currentFilter === 'all' && !searchQuery) ? filtered.slice(0, 16) : filtered;

        displayItems.forEach(tool => {
            const card = createToolCard(tool);
            const btn = card.querySelector('.tool-button');
            if (btn) {
                btn.onclick = (e) => {
                    e.preventDefault();
                    Analytics.event(AnalyticsEvents.TOOL_VIEW, { tool_slug: tool.slug });
                    navigate(`/tools/${tool.slug}`);
                };
            }
            grid.appendChild(card);
        });

        // If in "all" view and more exist, show a "View all tools" CTA button
        if (currentFilter === 'all' && !searchQuery && filtered.length > 16) {
            const moreWrap = document.createElement('div');
            moreWrap.style.gridColumn = '1 / -1';
            moreWrap.style.textAlign = 'center';
            moreWrap.style.padding = '2rem 0 1rem 0';
            moreWrap.innerHTML = `
                <button type="button" class="btn-primary-sm" id="loadAllToolsBtn" style="padding: 0.85rem 2rem; border-radius: var(--radius-full);">
                    View All ${categoryCounts.all} Online Utilities ↓
                </button>
            `;
            moreWrap.querySelector('#loadAllToolsBtn').onclick = () => {
                moreWrap.remove();
                filtered.slice(16).forEach(tool => {
                    const card = createToolCard(tool);
                    const btn = card.querySelector('.tool-button');
                    if (btn) {
                        btn.onclick = (e) => {
                            e.preventDefault();
                            Analytics.event(AnalyticsEvents.TOOL_VIEW, { tool_slug: tool.slug });
                            navigate(`/tools/${tool.slug}`);
                        };
                    }
                    grid.appendChild(card);
                });
            };
            grid.appendChild(moreWrap);
        }
    };

    // Tab Listeners
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            currentFilter = btn.getAttribute('data-filter');
            Analytics.event(AnalyticsEvents.CATEGORY_FILTER, { category: currentFilter });
            renderFilteredGrid();
        });
    });

    // Inline Search Input Listener
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.trim();
            renderFilteredGrid();
        });
    }

    // Category Page Link SPA intercept
    if (catLink) {
        catLink.addEventListener('click', (e) => {
            e.preventDefault();
            const href = catLink.getAttribute('href');
            if (href) navigate(href);
        });
    }

    // Initial render
    renderFilteredGrid();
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
