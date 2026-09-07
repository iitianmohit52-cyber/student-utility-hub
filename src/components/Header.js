import { createElement } from '../utils/dom.js';
import { safeStorage } from '../utils/safeStorage.js';
import { Analytics, AnalyticsEvents } from '../analytics/analytics.js';

export const renderHeader = () => {
    const header = createElement('header', 'app-header');
    
    header.innerHTML = `
        <div class="header-container">
            <div class="logo">
                <a href="/" style="display:flex; align-items:center; text-decoration:none; gap:0.6rem;">
                    <img src="/logo.png" alt="Student Utility Hub Logo" class="brand-logo" width="44" height="44" />
                    <div class="brand-text-block" style="display:flex; flex-direction:column; line-height:1.15;">
                        <span class="logo-title" style="font-size:1.18rem; font-weight:800; color:var(--text-primary); letter-spacing:-0.02em;">StudentOS</span>
                        <span class="logo-subtitle" style="font-size:0.72rem; color:var(--text-secondary); font-weight:500;">by Student Utility Hub</span>
                    </div>
                </a>
            </div>

            <!-- Desktop Nav Items -->
            <nav class="desktop-main-nav" aria-label="Main Navigation">
                <a href="/#study-academic" class="desktop-nav-link" data-scroll="#study-academic">Study</a>
                <a href="/#student-money" class="desktop-nav-link" data-scroll="#student-money">Money</a>
                <a href="/#plan-semester" class="desktop-nav-link" data-scroll="#plan-semester">Productivity</a>
                <a href="/#everyday-utilities" class="desktop-nav-link" data-scroll="#everyday-utilities">Tools</a>
                <a href="/international-student-tools" class="desktop-nav-link" data-route="/international-student-tools">Abroad</a>
                <a href="/blog" class="desktop-nav-link" data-route="/blog">Guides</a>
                <a href="/about" class="desktop-nav-link" data-route="/about">About</a>
            </nav>
            
            <!-- Desktop Right Actions -->
            <div class="desktop-header-right">
                <!-- Desktop Command Palette Search Bar -->
                <div class="search-container desktop-search-only">
                    <span class="search-icon">🔍</span>
                    <input type="text" id="globalSearch" placeholder="Search tools..." accesskey="k" aria-label="Global tool search">
                    <span class="search-shortcut"><kbd>Ctrl</kbd> <kbd>K</kbd></span>
                </div>
                <!-- Desktop Theme Toggle -->
                <div class="desktop-theme-toggle-wrapper">
                    <button type="button" class="theme-icon-btn" id="desktopThemeBtn" aria-label="Toggle dark/light theme" title="Toggle theme">
                        <span class="theme-btn-icon" id="desktopThemeIcon">🌙</span>
                    </button>
                </div>
            </div>

            <!-- Mobile Controls -->
            <div class="mobile-header-controls">
                <button type="button" class="mobile-search-icon-btn" id="mobileHeaderSearchBtn" aria-label="Open search modal">🔍</button>
                <div class="hamburger-menu" id="mobileMenuBtn" role="button" tabindex="0" aria-expanded="false" aria-label="Open navigation menu" aria-controls="mobileNavDrawer">
                    <span></span><span></span><span></span>
                </div>
            </div>
        </div>

        <!-- Backdrop Overlay -->
        <div class="mobile-nav-overlay" id="mobileNavOverlay" aria-hidden="true"></div>

        <!-- Mobile Drawer Navigation -->
        <div class="mobile-nav-drawer" id="mobileNavDrawer" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Site Navigation">
            <div class="drawer-header">
                <div class="drawer-logo">
                    <img src="/logo.png" alt="Student Utility Hub Logo" class="brand-logo" width="36" height="36" />
                    <span class="drawer-title">Student Utility Hub</span>
                </div>
                <button type="button" class="drawer-close-btn" id="drawerCloseBtn" aria-label="Close navigation menu">✕</button>
            </div>

            <!-- Quick In-Drawer Search Input -->
            <div class="drawer-search-wrapper">
                <span class="drawer-search-icon">🔍</span>
                <input type="text" id="drawerSearchInput" placeholder="Search 77+ free utilities..." aria-label="Search tools in drawer">
            </div>

            <!-- Main Drawer Navigation Links -->
            <div class="drawer-scroll-body">
                <div class="drawer-section-label">STUDENTOS WORKSPACES</div>
                <nav class="drawer-nav-list" aria-label="StudentOS Workspaces">
                    <a href="/#study-academic" class="drawer-nav-item" data-scroll="#study-academic">
                        <span class="drawer-item-icon">🎓</span>
                        <div class="drawer-item-text">
                            <strong>Study &amp; Academic</strong>
                            <span>GPA calculator, study timer, and exam prep</span>
                        </div>
                    </a>
                    <a href="/#student-money" class="drawer-nav-item" data-scroll="#student-money">
                        <span class="drawer-item-icon">💰</span>
                        <div class="drawer-item-text">
                            <strong>Student Money</strong>
                            <span>Monthly budget, rent ratio, and loan EMIs</span>
                        </div>
                    </a>
                    <a href="/#plan-semester" class="drawer-nav-item" data-scroll="#plan-semester">
                        <span class="drawer-item-icon">📋</span>
                        <div class="drawer-item-text">
                            <strong>Plan Your Semester</strong>
                            <span>Assignment deadlines and Pomodoro workflows</span>
                        </div>
                    </a>
                    <a href="/international-student-tools" class="drawer-nav-item" data-route="/international-student-tools">
                        <span class="drawer-item-icon">🌍</span>
                        <div class="drawer-item-text">
                            <strong>International Student Tools</strong>
                            <span>Study abroad cost estimator &amp; part-time limits</span>
                        </div>
                    </a>
                </nav>

                <div class="drawer-section-label">ALL UTILITY CATEGORIES</div>
                <nav class="drawer-nav-list" aria-label="Mobile Tool Categories">
                    <a href="/pdf-tools" class="drawer-nav-item" data-route="/pdf-tools">
                        <span class="drawer-item-icon">📄</span>
                        <div class="drawer-item-text">
                            <strong>PDF Tools</strong>
                            <span>Merge, split, compress, and sign PDFs</span>
                        </div>
                    </a>
                    <a href="/image-tools" class="drawer-nav-item" data-route="/image-tools">
                        <span class="drawer-item-icon">🖼️</span>
                        <div class="drawer-item-text">
                            <strong>Image Tools</strong>
                            <span>Compress, convert, resize, and edit photos</span>
                        </div>
                    </a>
                    <a href="/developer-tools" class="drawer-nav-item" data-route="/developer-tools">
                        <span class="drawer-item-icon">💻</span>
                        <div class="drawer-item-text">
                            <strong>Developer Tools</strong>
                            <span>JSON/SQL formatters, Base64, and JWT</span>
                        </div>
                    </a>
                    <a href="/calculators" class="drawer-nav-item" data-route="/calculators">
                        <span class="drawer-item-icon">🧮</span>
                        <div class="drawer-item-text">
                            <strong>Calculators</strong>
                            <span>EMI, SIP, GST, BMI, and CGPA</span>
                        </div>
                    </a>
                    <a href="/text-tools" class="drawer-nav-item" data-route="/text-tools">
                        <span class="drawer-item-icon">📝</span>
                        <div class="drawer-item-text">
                            <strong>Text & Content</strong>
                            <span>Word count, case convert, and diff check</span>
                        </div>
                    </a>
                    <a href="/student-tools" class="drawer-nav-item" data-route="/student-tools">
                        <span class="drawer-item-icon">🎓</span>
                        <div class="drawer-item-text">
                            <strong>Student Utilities</strong>
                            <span>Pomodoro, GPA converters, and citations</span>
                        </div>
                    </a>
                    <a href="/media-tools" class="drawer-nav-item" data-route="/media-tools">
                        <span class="drawer-item-icon">🎵</span>
                        <div class="drawer-item-text">
                            <strong>Audio & Video</strong>
                            <span>Trim audio clips and convert video</span>
                        </div>
                    </a>
                </nav>

                <div class="drawer-section-label">EXPLORE & LEARN</div>
                <nav class="drawer-nav-list" aria-label="Mobile Guides and Info">
                    <a href="/blog" class="drawer-nav-item" data-route="/blog">
                        <span class="drawer-item-icon">📚</span>
                        <div class="drawer-item-text">
                            <strong>Knowledge Hub</strong>
                            <span>Step-by-step tutorials and productivity guides</span>
                        </div>
                    </a>
                    <a href="/about" class="drawer-nav-item" data-route="/about">
                        <span class="drawer-item-icon">ℹ️</span>
                        <div class="drawer-item-text">
                            <strong>About Platform</strong>
                            <span>Mission, architecture & privacy commitment</span>
                        </div>
                    </a>
                </nav>

                <!-- Drawer Theme Switcher -->
                <div class="drawer-theme-box">
                    <span class="drawer-theme-label">Appearance</span>
                    <label class="ios-switch">
                        <input type="checkbox" id="iosThemeToggle" aria-label="Toggle dark/light theme">
                        <span class="slider"></span>
                    </label>
                    <span class="theme-text" id="themeLabel">Dark Mode</span>
                </div>
            </div>
        </div>

        <!-- Mobile Search Modal (Triggered by Search Icon Button) -->
        <div class="mobile-search-modal" id="mobileSearchModal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Search Modal">
            <div class="mobile-search-dialog">
                <div class="mobile-search-input-box">
                    <span class="modal-search-icon">🔍</span>
                    <input type="text" id="modalSearchInput" placeholder="Search 77+ online tools..." aria-label="Search tools">
                    <button type="button" class="modal-close-search-btn" id="modalCloseSearchBtn" aria-label="Close search">✕</button>
                </div>
                <div class="modal-search-results" id="modalSearchResults" role="listbox" aria-label="Search suggestions"></div>
                <div class="modal-search-suggestions">
                    <span class="suggestion-label">Popular Searches:</span>
                    <div class="suggestion-pills">
                        <button type="button" class="suggestion-pill" data-query="PDF Merge">📄 PDF Merge</button>
                        <button type="button" class="suggestion-pill" data-query="Compress Image">🖼️ Compress Image</button>
                        <button type="button" class="suggestion-pill" data-query="EMI">💰 EMI Calculator</button>
                        <button type="button" class="suggestion-pill" data-query="GST">💸 GST Calculator</button>
                        <button type="button" class="suggestion-pill" data-query="Password">🔒 Password Generator</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Dynamic Header Scroll Shadow Listener (RAF-throttled & JSDOM safe)
    let scrollTicking = false;
    const safeRaf = (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function')
        ? window.requestAnimationFrame
        : (cb) => setTimeout(cb, 16);

    const handleScroll = () => {
        if (!scrollTicking) {
            safeRaf(() => {
                if (typeof window !== 'undefined' && window.scrollY > 15) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // References
    const searchInput = header.querySelector('#globalSearch');
    const drawerSearchInput = header.querySelector('#drawerSearchInput');
    const mobileHeaderSearchBtn = header.querySelector('#mobileHeaderSearchBtn');
    const mobileBtn = header.querySelector('#mobileMenuBtn');
    const drawerCloseBtn = header.querySelector('#drawerCloseBtn');
    const navMenu = header.querySelector('#mobileNavDrawer') || header.querySelector('#navMenu');
    const overlay = header.querySelector('#mobileNavOverlay');
    const iosThemeToggle = header.querySelector('#iosThemeToggle');
    const themeLabel = header.querySelector('#themeLabel');
    const desktopThemeBtn = header.querySelector('#desktopThemeBtn');
    const desktopThemeIcon = header.querySelector('#desktopThemeIcon');

    // Mobile Search Overlay References
    const mobileSearchOverlay = header.querySelector('#mobileSearchModal') || header.querySelector('#mobileSearchOverlay');
    const mobileSearchBoxInput = header.querySelector('#modalSearchInput') || header.querySelector('#mobileSearchBoxInput');
    const clearMobileSearchBtn = header.querySelector('#clearMobileSearchBtn');
    const closeMobileSearchBtn = header.querySelector('#modalCloseSearchBtn') || header.querySelector('#closeMobileSearchBtn');

    let isDrawerPushedState = false;
    let isSearchPushedState = false;

    // Suggestion Pills Click Listeners
    header.querySelectorAll('.suggestion-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            const query = pill.getAttribute('data-query');
            syncSearch(query);
            closeSearchOverlay();
            const gridEl = document.querySelector('.tool-grid');
            if (gridEl) gridEl.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Theme Management Logic
    const currentTheme = safeStorage.getItem('theme', 'dark');
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (iosThemeToggle) iosThemeToggle.checked = currentTheme === 'dark';
    if (themeLabel) themeLabel.textContent = currentTheme === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode';
    if (desktopThemeIcon) desktopThemeIcon.textContent = currentTheme === 'dark' ? '🌙' : '☀️';

    const updateTheme = (newTheme) => {
        document.documentElement.setAttribute('data-theme', newTheme);
        safeStorage.setItem('theme', newTheme);
        Analytics.event(AnalyticsEvents.THEME_CHANGE, { to: newTheme });
        if (iosThemeToggle) iosThemeToggle.checked = newTheme === 'dark';
        if (themeLabel) themeLabel.textContent = newTheme === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode';
        if (desktopThemeIcon) desktopThemeIcon.textContent = newTheme === 'dark' ? '🌙' : '☀️';
    };

    if (iosThemeToggle) {
        iosThemeToggle.addEventListener('change', (e) => {
            const newTheme = e.target.checked ? 'dark' : 'light';
            updateTheme(newTheme);
        });
    }

    if (desktopThemeBtn) {
        desktopThemeBtn.addEventListener('click', () => {
            const cur = document.documentElement.getAttribute('data-theme') || 'dark';
            const next = cur === 'dark' ? 'light' : 'dark';
            updateTheme(next);
        });
    }

    // Active Navigation Highlight
    const updateActiveNav = () => {
        const path = window.location.pathname;
        header.querySelectorAll('.desktop-nav-link, .nav-link').forEach(link => {
            const href = link.getAttribute('href') || link.getAttribute('data-route');
            if (href === path || (path === '/' && href === '/')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    };
    updateActiveNav();
    window.addEventListener('popstate', updateActiveNav);

    // Sync Live Search between inputs
    const syncSearch = (val) => {
        if (searchInput) searchInput.value = val;
        if (drawerSearchInput) drawerSearchInput.value = val;
        if (mobileSearchBoxInput) mobileSearchBoxInput.value = val;
        
        if (clearMobileSearchBtn) {
            clearMobileSearchBtn.style.display = val ? 'flex' : 'none';
        }
        
        if (val && val.trim().length >= 2) {
            Analytics.event(AnalyticsEvents.SEARCH, { query: val });
        }

        if (searchInput) {
            searchInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
    };

    if (drawerSearchInput) drawerSearchInput.addEventListener('input', (e) => syncSearch(e.target.value));
    if (mobileSearchBoxInput) mobileSearchBoxInput.addEventListener('input', (e) => syncSearch(e.target.value));
    
    if (clearMobileSearchBtn) {
        clearMobileSearchBtn.addEventListener('click', () => {
            syncSearch('');
            if (mobileSearchBoxInput) mobileSearchBoxInput.focus();
        });
    }

    // Mobile Search Overlay Functions
    const openSearchOverlay = () => {
        if (!mobileSearchOverlay || mobileSearchOverlay.classList.contains('active')) return;
        
        closeMenu();

        mobileSearchOverlay.classList.add('active');
        mobileSearchOverlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        if (!isSearchPushedState) {
            window.history.pushState({ searchOpen: true }, '');
            isSearchPushedState = true;
        }

        setTimeout(() => {
            if (mobileSearchBoxInput) mobileSearchBoxInput.focus();
        }, 100);
    };

    const closeSearchOverlay = (fromPopState = false) => {
        if (!mobileSearchOverlay || !mobileSearchOverlay.classList.contains('active')) return;

        mobileSearchOverlay.classList.remove('active');
        mobileSearchOverlay.setAttribute('aria-hidden', 'true');
        
        if (navMenu && !navMenu.classList.contains('active')) {
            document.body.style.overflow = '';
        }

        if (isSearchPushedState && !fromPopState) {
            isSearchPushedState = false;
            if (window.history.state?.searchOpen) {
                window.history.back();
            }
        }
        if (fromPopState) {
            isSearchPushedState = false;
        }

        setTimeout(() => {
            if (mobileHeaderSearchBtn) mobileHeaderSearchBtn.focus();
        }, 50);
    };

    if (mobileHeaderSearchBtn) mobileHeaderSearchBtn.addEventListener('click', openSearchOverlay);
    if (closeMobileSearchBtn) closeMobileSearchBtn.addEventListener('click', () => closeSearchOverlay());
    if (mobileSearchOverlay) {
        mobileSearchOverlay.addEventListener('click', (e) => {
            if (e.target === mobileSearchOverlay) closeSearchOverlay();
        });
    }

    // Global Keyboard Shortcut (Ctrl + K / Cmd + K)
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (window.innerWidth <= 768) {
                openSearchOverlay();
            } else if (searchInput) {
                searchInput.focus();
            }
        }
    });

    // Drawer Open / Close Functions
    const closeMenu = (fromPopState = false) => {
        if (!navMenu || !navMenu.classList.contains('active')) return;

        if (mobileBtn) {
            mobileBtn.classList.remove('active');
            mobileBtn.setAttribute('aria-expanded', 'false');
            mobileBtn.setAttribute('aria-label', 'Open navigation menu');
        }
        
        navMenu.classList.remove('active');
        navMenu.setAttribute('aria-hidden', 'true');
        
        if (overlay) {
            overlay.classList.remove('active');
            overlay.setAttribute('aria-hidden', 'true');
        }
        
        if (!mobileSearchOverlay || !mobileSearchOverlay.classList.contains('active')) {
            document.body.style.overflow = '';
        }

        if (isDrawerPushedState && !fromPopState) {
            isDrawerPushedState = false;
            if (window.history.state?.menuOpen) {
                window.history.back();
            }
        }
        if (fromPopState) {
            isDrawerPushedState = false;
        }

        if (mobileBtn) mobileBtn.focus();
    };

    const openMenu = () => {
        if (!navMenu || navMenu.classList.contains('active')) return;

        closeSearchOverlay();

        if (mobileBtn) {
            mobileBtn.classList.add('active');
            mobileBtn.setAttribute('aria-expanded', 'true');
            mobileBtn.setAttribute('aria-label', 'Close navigation menu');
        }
        
        navMenu.classList.add('active');
        navMenu.setAttribute('aria-hidden', 'false');
        
        if (overlay) {
            overlay.classList.add('active');
            overlay.setAttribute('aria-hidden', 'false');
        }
        
        document.body.style.overflow = 'hidden';

        if (!isDrawerPushedState) {
            window.history.pushState({ menuOpen: true }, '');
            isDrawerPushedState = true;
        }

        setTimeout(() => {
            if (drawerSearchInput) {
                drawerSearchInput.focus();
            } else if (drawerCloseBtn) {
                drawerCloseBtn.focus();
            }
        }, 100);
    };

    const toggleMenu = () => {
        if (navMenu && navMenu.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    };

    if (mobileBtn) mobileBtn.addEventListener('click', toggleMenu);
    if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', () => closeMenu());
    if (overlay) overlay.addEventListener('click', () => closeMenu());

    header.querySelectorAll('.nav-link, .drawer-nav-item, .drawer-cta-btn').forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    header.querySelectorAll('[data-scroll]').forEach(link => {
        link.addEventListener('click', (e) => {
            const scrollTarget = link.getAttribute('data-scroll');
            if (!scrollTarget) return;
            if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
                e.preventDefault();
                const el = document.querySelector(scrollTarget);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
            } else {
                e.preventDefault();
                import('../router.js').then(m => {
                    m.navigate('/');
                    setTimeout(() => {
                        const el = document.querySelector(scrollTarget);
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 150);
                });
            }
            closeMenu();
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (navMenu && navMenu.classList.contains('active')) {
                closeMenu();
            }
            if (mobileSearchOverlay && mobileSearchOverlay.classList.contains('active')) {
                closeSearchOverlay();
            }
        }

        if (navMenu && navMenu.classList.contains('active') && e.key === 'Tab') {
            const focusableEls = navMenu.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            if (focusableEls.length > 0) {
                const firstFocusable = focusableEls[0];
                const lastFocusable = focusableEls[focusableEls.length - 1];

                if (e.shiftKey) {
                    if (document.activeElement === firstFocusable) {
                        e.preventDefault();
                        lastFocusable.focus();
                    }
                } else {
                    if (document.activeElement === lastFocusable) {
                        e.preventDefault();
                        firstFocusable.focus();
                    }
                }
            }
        }
    });

    window.addEventListener('popstate', () => {
        if (navMenu && navMenu.classList.contains('active')) {
            closeMenu(true);
        }
        if (mobileSearchOverlay && mobileSearchOverlay.classList.contains('active')) {
            closeSearchOverlay(true);
        }
    });

    return header;
};
