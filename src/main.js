import './styles/variables.css';
import './styles/main.css';

import { tools, categories, toKebabCase } from './tools/toolRegistry.js';
import { renderHeader } from './components/Header.js';
import { renderFooter } from './components/Footer.js';
import { Analytics, AnalyticsEvents } from './analytics/analytics.js';
import { updateSEO } from './seo.js';
import { initRouter, navigate } from './router.js';
import { renderHomePage } from './components/HomePage.js';
import { articles } from './tools/articleRegistry.js';
import { initWebVitals } from './utils/webVitals.js';
import { initErrorHandling } from './utils/errorHandler.js';

// Initialize Web Vitals observer
initWebVitals();

// Update SEO dynamically based on central config
updateSEO(window.location.pathname);

// Initialize Global Security Error Boundaries
initErrorHandling();

// Initialize Analytics
Analytics.init();

// PWA Service Worker Registration
let newWorker;
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(reg => {
            reg.addEventListener('updatefound', () => {
                newWorker = reg.installing;
                newWorker.addEventListener('statechange', () => {
                    if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                        Analytics.event(AnalyticsEvents.PWA_UPDATE_AVAILABLE);
                        showUpdateBanner();
                    }
                });
            });
        }).catch((error) => {
            console.error('ServiceWorker registration failed:', error);
        });
        
        let refreshing;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
            if (refreshing) return;
            window.location.reload();
            refreshing = true;
        });
    });
}

function showUpdateBanner() {
    if (document.querySelector('.update-banner')) return;
    const banner = document.createElement('div');
    banner.className = 'pwa-banner update-banner';
    banner.innerHTML = `
        <div class="banner-content">
            <strong>New version available</strong>
            <span>Update to get the latest features.</span>
        </div>
        <div class="banner-actions">
            <button id="pwa-refresh-btn" class="btn-primary">Refresh</button>
            <button id="pwa-dismiss-update" class="btn-secondary">Skip</button>
        </div>
    `;
    document.body.appendChild(banner);

    document.getElementById('pwa-refresh-btn').addEventListener('click', () => {
        if (newWorker) {
            newWorker.postMessage({ type: 'SKIP_WAITING' });
        }
    });

    document.getElementById('pwa-dismiss-update').addEventListener('click', () => {
        banner.remove();
    });
}
const getCategoryByPath = (path) => {
    const clean = path.toLowerCase().replace(/^\/+/, '').replace(/\/+$/, '');
    if (clean === 'calculators' || clean === 'calculator') {
        return categories.find(c => c.id === 'calculator');
    }
    if (clean === 'dev-tools' || clean === 'developer-tools' || clean === 'developer') {
        return categories.find(c => c.id === 'developer');
    }
    const suffixIndex = clean.indexOf('-tools');
    if (suffixIndex !== -1) {
        const catId = clean.substring(0, suffixIndex);
        return categories.find(c => c.id === catId);
    }
    return categories.find(c => c.id === clean);
};

const getCategoryCanonicalPath = (category) => {
    if (category.id === 'calculator') {
        return '/calculators';
    }
    return `/${category.id}-tools`;
};

const initBackToTop = () => {
    if (typeof document === 'undefined') return;
    if (document.getElementById('backToTopBtn')) return;

    const btn = document.createElement('button');
    btn.id = 'backToTopBtn';
    btn.className = 'back-to-top-btn';
    btn.setAttribute('type', 'button');
    btn.setAttribute('aria-label', 'Scroll back to top');
    btn.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>`;
    
    document.body.appendChild(btn);

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            const raf = (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function')
                ? window.requestAnimationFrame
                : (cb) => setTimeout(cb, 16);
            raf(() => {
                if (typeof window !== 'undefined' && window.scrollY > 350) {
                    btn.classList.add('is-visible');
                } else {
                    btn.classList.remove('is-visible');
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
};

document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app');
    let isInitialNavigation = true;
    
    // Check if pre-rendered shell exists
    let header = app ? app.querySelector('.app-header') : null;
    let mainContent = app ? app.querySelector('#router-view') : null;
    let footer = app ? app.querySelector('.app-footer') : null;

    if (!header || !mainContent) {
        if (app) app.innerHTML = '';
        header = renderHeader();
        if (app) app.appendChild(header);

        mainContent = document.createElement('main');
        mainContent.id = 'router-view';
        if (app) app.appendChild(mainContent);

        footer = renderFooter();
        if (app) app.appendChild(footer);
    } else {
        // Mount interactive Header
        const activeHeader = renderHeader();
        header.replaceWith(activeHeader);

        // Mount footer if not already present
        if (!footer) {
            footer = renderFooter();
            app.appendChild(footer);
        }
    }

    // Initialize Floating Back-to-Top Button
    initBackToTop();

    // Global Command Palette Shortcut (Ctrl + K / Cmd + K)
    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            const heroInput = document.getElementById('heroSearchInput');
            const globalInput = document.getElementById('globalSearch');
            const mobileBtn = document.getElementById('mobileHeaderSearchBtn');

            if (heroInput && window.location.pathname === '/') {
                heroInput.focus();
                heroInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else if (globalInput && window.innerWidth > 768) {
                globalInput.focus();
            } else if (mobileBtn) {
                mobileBtn.click();
            }
        }
    });

    // 4. Initialize History Router
    initRouter(async (rawPath) => {
        // Track analytics page view on route transition
        Analytics.pageView(rawPath);

        // Remove pre-rendered SEO content silo to prevent duplicate H1 tags and content
        const seoSilo = document.getElementById('seo-content-silo');
        if (seoSilo) {
            seoSilo.remove();
        }

        // Normalize path: trim whitespace and strip trailing slash (except homepage)
        let path = rawPath.trim();
        if (path.length > 1 && path.endsWith('/')) {
            path = path.slice(0, -1);
        }

        // Silent browser URL rewrite if it has trailing slashes
        if (rawPath !== path) {
            window.history.replaceState({}, '', path);
        }

        // Update SEO dynamically (Canonical, OG URL, JSON-LD) using normalized path
        updateSEO(path);

        // Smooth fast page enter transition ONLY on client-side route transitions, never on initial load
        if (!isInitialNavigation) {
            mainContent.classList.remove('page-transition-enter');
            if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
                window.requestAnimationFrame(() => {
                    mainContent.classList.add('page-transition-enter');
                });
            } else {
                mainContent.classList.add('page-transition-enter');
            }
        }
        isInitialNavigation = false;
        
        if (path === '/' || path === '/index.html') {
            document.title = 'Student Utility Hub — Free Student Tools, CGPA Formulas & PDF Utilities';
            const metaDesc = document.querySelector('meta[name="description"]');
            if (metaDesc) {
                metaDesc.setAttribute('content', 'Free privacy-first browser tools for Indian students: verified university CGPA-to-percentage calculators, PDF merger & compressor, exam photo resizer, GPA converter, and Pomodoro study timer.');
            }
            renderHomePage(mainContent);
        } else if (path === '/international-student-tools') {
            const { renderInternationalStudentTools } = await import('./components/studentos/InternationalStudentTools.js');
            renderInternationalStudentTools(mainContent);
        } else if (path.startsWith('/tools/')) {
            const slug = path.split('/tools/')[1];
            const cleanSlug = slug.toLowerCase().replace(/\/+$/, '');
            const tool = tools.find(t => {
                const tSlug = (t.slug || '').toLowerCase();
                const tId = (t.id || '').toLowerCase();
                return tSlug === cleanSlug || 
                       tId === cleanSlug ||
                       toKebabCase(tSlug) === toKebabCase(cleanSlug) ||
                       toKebabCase(tId) === toKebabCase(cleanSlug);
            });
            if (tool) {
                const canonicalPath = `/tools/${tool.slug}`;
                if (path !== canonicalPath) {
                    window.history.replaceState({}, '', canonicalPath);
                }
                const { renderToolPage } = await import('./components/LandingPage.js');
                renderToolPage(mainContent, tool);
            } else {
                render404(mainContent);
            }
        } else if (path === '/blog') {
            const { renderContentHubPage } = await import('./components/ContentHubPage.js');
            renderContentHubPage(mainContent);
        } else if (path === '/analytics-dashboard') {
            const { renderAdminDashboard } = await import('./components/AdminDashboard.js');
            renderAdminDashboard(mainContent);
        } else if (path.startsWith('/guides/')) {
            const slug = path.split('/guides/')[1];
            const cleanSlug = slug.toLowerCase().replace(/\/+$/, '');
            const article = articles.find(a => 
                (a.slug || '').toLowerCase() === cleanSlug || 
                (a.id || '').toLowerCase() === cleanSlug
            );
            if (article) {
                const canonicalPath = `/guides/${article.slug}`;
                if (path !== canonicalPath) {
                    window.history.replaceState({}, '', canonicalPath);
                }
                const { renderArticlePage } = await import('./components/ArticlePage.js');
                renderArticlePage(mainContent, article);
            } else {
                render404(mainContent);
            }
        } else if (path === '/privacy-policy') {
            const { renderPrivacyPolicy } = await import('./components/legal/PrivacyPolicy.js');
            renderPrivacyPolicy(mainContent);
        } else if (path === '/terms-of-service') {
            const { renderTermsOfService } = await import('./components/legal/TermsOfService.js');
            renderTermsOfService(mainContent);
        } else if (path === '/disclaimer') {
            const { renderDisclaimer } = await import('./components/legal/Disclaimer.js');
            renderDisclaimer(mainContent);
        } else if (path === '/contact') {
            const { renderContact } = await import('./components/legal/Contact.js');
            renderContact(mainContent);
        } else if (path === '/about') {
            const { renderAbout } = await import('./components/legal/About.js');
            renderAbout(mainContent);
        } else {
            const category = getCategoryByPath(path);
            if (category) {
                const canonicalPath = getCategoryCanonicalPath(category);
                if (path !== canonicalPath) {
                    window.history.replaceState({}, '', canonicalPath);
                }
                const { renderCategoryPage } = await import('./components/CategoryPage.js');
                renderCategoryPage(mainContent, category);
            } else {
                render404(mainContent);
            }
        }
    });
});

// Render 404 Page View
const render404 = (container) => {
    document.title = 'Page Not Found - Student Utility Hub';

    // Set noindex meta tag for search engines to prevent soft-404 indexing
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex, follow');

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
        metaDesc.setAttribute('content', 'The page or tool you are looking for does not exist.');
    }

    container.innerHTML = `
        <div style="max-width: 800px; margin: 0 auto; padding: 5rem 1.5rem; text-align: center; animation: fadeIn 0.4s ease-out;">
            <div style="font-size: 5rem; margin-bottom: 1.5rem;">🛰️</div>
            <h1 style="font-size: clamp(2rem, 5vw, 3rem); font-weight: 800; margin-bottom: 1rem; color: var(--text-primary); line-height: 1.2;">Page Not Found</h1>
            <p style="font-size: 1.15rem; color: var(--text-secondary); margin-bottom: 2.5rem; line-height: 1.6;">
                The tool or category you are looking for does not exist or has been moved. 
                Don't worry, you can search our 75+ free tools below or head back to the homepage.
            </p>
            
            <div style="max-width: 500px; margin: 0 auto 3rem auto; position: relative;">
                <input type="text" id="notFoundSearch" placeholder="Search for PDF, Image, Converters..." style="width: 100%; padding: 1.25rem 1.5rem 1.25rem 3rem; border-radius: var(--radius-lg); border: 1px solid var(--tool-card-border); background: var(--surface-color); color: var(--text-primary); font-size: 1.05rem; box-shadow: var(--shadow-sm);" />
                <span style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); font-size: 1.2rem;">🔍</span>
            </div>

            <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                <a href="/" class="primary-btn" style="text-decoration:none; display:inline-flex; align-items:center; gap:0.5rem; padding:1rem 2rem; border-radius: var(--radius-md);">
                    🏠 Back to Home
                </a>
                <a href="/tools/pdf-merge" class="secondary-btn" style="text-decoration:none; display:inline-flex; align-items:center; gap:0.5rem; padding:1rem 2rem; border-radius: var(--radius-md); border: 1px solid var(--tool-card-border);">
                    📄 Try PDF Merger
                </a>
            </div>
        </div>
    `;

    setTimeout(() => {
        const searchInput = document.getElementById('notFoundSearch');
        if (searchInput) {
            searchInput.focus();
            searchInput.addEventListener('input', (e) => {
                const val = e.target.value;
                const globalSearch = document.getElementById('globalSearch');
                if (globalSearch && val.trim().length > 0) {
                    globalSearch.value = val;
                    // Trigger global search UI or navigate home to search
                    navigate('/');
                    setTimeout(() => {
                        const newGlobal = document.getElementById('globalSearch');
                        if (newGlobal) {
                            newGlobal.value = val;
                            newGlobal.dispatchEvent(new Event('input', { bubbles: true }));
                            newGlobal.focus();
                        }
                    }, 100);
                }
            });
        }
    }, 100);
};
