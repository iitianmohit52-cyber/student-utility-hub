import { createElement } from '../utils/dom.js';
import { tools } from '../tools/toolRegistry.js';
import { articles } from '../tools/articleRegistry.js';
import { renderHero } from './Hero.js';
import { renderStudentOSDashboard } from './studentos/StudentOSDashboard.js';
import { renderStudyAcademicHub } from './studentos/StudyAcademicHub.js';
import { renderStudentMoneyHub } from './studentos/StudentMoneyHub.js';
import { renderProductivityPlanningHub } from './studentos/ProductivityPlanningHub.js';
import { renderEverydayUtilitiesHub } from './studentos/EverydayUtilitiesHub.js';
import { renderTaskDiscoverySection } from './studentos/TaskDiscoverySection.js';
import { navigate } from '../router.js';
import { Analytics, AnalyticsEvents } from '../analytics/analytics.js';
import { initScrollReveal } from '../utils/scrollReveal.js';

export const renderHomePage = (container) => {
    container.innerHTML = `
        <div class="homepage-wrapper">
            <!-- AdSense Top Banner Slot -->
            <div class="ad-placeholder top-ad" style="margin-top: 1rem;"></div>

            <!-- 1. Hero Section (StudentOS Vision, Intent Search & Quick Actions) -->
            <div id="hero-section"></div>

            <!-- 2. My StudentOS Dashboard (Local-First Private Retention Hub) -->
            <div id="my-studentos-section"></div>

            <!-- 3. Study & Academic Hub (GPA, CGPA, Exam Countdown, Study Time) -->
            <div id="study-academic-section"></div>

            <!-- 4. Student Money Hub (Budget, Expenses, Rent Affordability, Loans, Abroad) -->
            <div id="student-money-section"></div>

            <!-- 5. Plan Your Semester (Productivity & Local-First Assignment Tracker) -->
            <div id="plan-semester-section"></div>

            <!-- AdSense Middle Inline Slot -->
            <div class="ad-placeholder inline-ad" style="margin: 3rem 0;"></div>

            <!-- 6. Everyday Student Utilities (Full 77-Tool Tabbed Discovery Suite) -->
            <div id="everyday-utilities-section"></div>

            <!-- 7. Task-Based Discovery ("What are you trying to do?") -->
            <div id="task-discovery-section"></div>

            <!-- 8. Practical Guides & Knowledge Hub Section -->
            <section class="guides-section reveal-on-scroll" aria-label="Guides and Learning">
                <div class="section-header">
                    <div>
                        <span class="section-kicker">PRACTICAL TUTORIALS</span>
                        <h2 class="section-heading">Learn How to Get More Done</h2>
                        <p class="section-subheading">Formulas, grading scales, study frameworks, and step-by-step guides.</p>
                    </div>
                    <a href="/blog" class="showcase-view-all-btn" id="exploreAllGuidesBtn">
                        <span>Explore all guides</span>
                        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </a>
                </div>
                
                <div class="guides-grid" id="homepageGuidesGrid"></div>
            </section>

            <!-- 9. Why StudentOS / Trust & Privacy Architecture -->
            <section class="privacy-highlight-section reveal-on-scroll" aria-label="Built for Students. Designed with Privacy in Mind.">
                <div class="privacy-container">
                    <div class="privacy-content">
                        <span class="section-kicker">TRANSPARENT &amp; LOCAL-FIRST</span>
                        <h2 class="section-heading">Built for Students. Designed with Privacy in Mind.</h2>
                        <p class="privacy-description">
                            StudentOS was engineered so you can study, calculate grades, organize assignments, and budget 
                            without handing over personal data. Many of our conversion, calculation, and document tools execute 
                            directly in your browser memory via WebAssembly and Canvas APIs.
                        </p>
                        <p class="privacy-subtext">
                            For tools that run purely client-side, your files and notes never leave your computer. 
                            Your exam countdowns, favorited tools, and assignment checklists are stored exclusively in your browser's 
                            local storage — zero server tracking, zero mandatory account sign-up.
                        </p>
                        
                        <div class="privacy-badges">
                            <div class="privacy-badge-item">
                                <span class="badge-icon">🔒</span>
                                <div>
                                    <strong>Browser-Side Processing</strong>
                                    <span>Client-side utilities run in browser memory with zero server uploads</span>
                                </div>
                            </div>
                            <div class="privacy-badge-item">
                                <span class="badge-icon">🚫</span>
                                <div>
                                    <strong>Zero Account Barrier</strong>
                                    <span>No sign-up, credit card, or paywall for any utility</span>
                                </div>
                            </div>
                            <div class="privacy-badge-item">
                                <span class="badge-icon">💾</span>
                                <div>
                                    <strong>Local-First Student Data</strong>
                                    <span>Your assignment tracker and budget remain on your device</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="privacy-graphic">
                        <div class="privacy-card-visual">
                            <div class="visual-header">
                                <span class="visual-dot red"></span>
                                <span class="visual-dot yellow"></span>
                                <span class="visual-dot green"></span>
                                <span class="visual-title">Local Student Sandbox</span>
                            </div>
                            <div class="visual-body">
                                <div class="visual-flow">
                                    <div class="flow-node">📁 Your Task / File</div>
                                    <div class="flow-arrow">→</div>
                                    <div class="flow-node highlight">⚙️ StudentOS Engine</div>
                                    <div class="flow-arrow">→</div>
                                    <div class="flow-node">💾 Instant Result</div>
                                </div>
                                <div class="visual-footer">
                                    <span>🛡️ Zero file retention on client-side tools</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 10. Frequently Asked Questions (FAQ) Section -->
            <section class="faq-section reveal-on-scroll" aria-label="Frequently Asked Questions">
                <div class="section-header text-center">
                    <span class="section-kicker">CLEAR ANSWERS</span>
                    <h2 class="section-heading">Frequently Asked Questions</h2>
                    <p class="section-subheading">Everything you need to know about StudentOS and its tool ecosystem.</p>
                </div>
                
                <div class="faq-accordion" id="faqAccordion">
                    <div class="faq-item">
                        <button type="button" class="faq-question" aria-expanded="false">
                            <span>What is StudentOS?</span>
                            <span class="faq-icon-svg" aria-hidden="true">
                                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><polyline points="6 9 12 15 18 9"></polyline></svg>
                            </span>
                        </button>
                        <div class="faq-answer" hidden>
                            <p>StudentOS is the student-first digital utility platform created by Student Utility Hub. It brings together academic grade calculators, exam countdowns, assignment planners, monthly budget tools, and everyday document/image/developer utilities so students don't have to jump between dozens of different websites.</p>
                        </div>
                    </div>
                    
                    <div class="faq-item">
                        <button type="button" class="faq-question" aria-expanded="false">
                            <span>Are all utilities on StudentOS completely free?</span>
                            <span class="faq-icon-svg" aria-hidden="true">
                                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><polyline points="6 9 12 15 18 9"></polyline></svg>
                            </span>
                        </button>
                        <div class="faq-answer" hidden>
                            <p>Yes. All tools on StudentOS are 100% free to use. There are no subscriptions, free trial timers, paywalls, or usage caps.</p>
                        </div>
                    </div>
                    
                    <div class="faq-item">
                        <button type="button" class="faq-question" aria-expanded="false">
                            <span>Do I need to create an account to save my exam dates or assignments?</span>
                            <span class="faq-icon-svg" aria-hidden="true">
                                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><polyline points="6 9 12 15 18 9"></polyline></svg>
                            </span>
                        </button>
                        <div class="faq-answer" hidden>
                            <p>No. StudentOS follows a strict local-first privacy model. Your exam countdowns, assignment checklists, favorite tools, and budget snapshots are stored in your web browser's local storage. Your data never leaves your device and requires zero sign-up.</p>
                        </div>
                    </div>
                    
                    <div class="faq-item">
                        <button type="button" class="faq-question" aria-expanded="false">
                            <span>How does browser-side processing work for documents and files?</span>
                            <span class="faq-icon-svg" aria-hidden="true">
                                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><polyline points="6 9 12 15 18 9"></polyline></svg>
                            </span>
                        </button>
                        <div class="faq-answer" hidden>
                            <p>Many of our file utilities (PDF merging, splitting, image compression, formatting) execute directly on your local device using standard WebAssembly, HTML5 Canvas, and Web Cryptography APIs, keeping your data confidential without unnecessary server uploads.</p>
                        </div>
                    </div>
                    
                    <div class="faq-item">
                        <button type="button" class="faq-question" aria-expanded="false">
                            <span>Can I use StudentOS on mobile phones and tablets?</span>
                            <span class="faq-icon-svg" aria-hidden="true">
                                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><polyline points="6 9 12 15 18 9"></polyline></svg>
                            </span>
                        </button>
                        <div class="faq-answer" hidden>
                            <p>Yes. StudentOS is mobile-first and fully responsive across all screen sizes (320px to 1440px+), with touch-friendly controls, quick action launchers, and low latency.</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 11. Final Call-to-Action Section -->
            <section class="final-cta-section reveal-on-scroll" aria-label="Explore all tools CTA">
                <div class="final-cta-box">
                    <div class="final-cta-ambient" aria-hidden="true"></div>
                    <span class="final-cta-badge">EVERYTHING A STUDENT NEEDS</span>
                    <h2 class="final-cta-title">Find the Tool You Need</h2>
                    <p class="final-cta-text">
                        Explore our comprehensive collection of 77+ free online utilities designed for speed, privacy, and simplicity.
                    </p>
                    <div class="final-cta-buttons">
                        <button type="button" class="primary-btn final-primary-btn" id="finalExploreBtn">
                            <span>Explore All Utilities →</span>
                        </button>
                        <button type="button" class="secondary-btn final-secondary-btn" id="finalSearchBtn">
                            <span>🔍 Search Workflows</span>
                        </button>
                    </div>
                </div>
            </section>
        </div>
    `;

    // 1. Mount Hero Component
    const heroContainer = container.querySelector('#hero-section');
    if (heroContainer) {
        renderHero(heroContainer);
    }

    // 2. Mount My StudentOS Dashboard
    const dashContainer = container.querySelector('#my-studentos-section');
    if (dashContainer) {
        renderStudentOSDashboard(dashContainer);
    }

    // 3. Mount Study & Academic Hub
    const studyContainer = container.querySelector('#study-academic-section');
    if (studyContainer) {
        renderStudyAcademicHub(studyContainer);
    }

    // 4. Mount Student Money Hub
    const moneyContainer = container.querySelector('#student-money-section');
    if (moneyContainer) {
        renderStudentMoneyHub(moneyContainer);
    }

    // 5. Mount Plan Your Semester (Productivity) Hub
    const planContainer = container.querySelector('#plan-semester-section');
    if (planContainer) {
        renderProductivityPlanningHub(planContainer);
    }

    // 6. Mount Everyday Utilities Hub
    const utilContainer = container.querySelector('#everyday-utilities-section');
    if (utilContainer) {
        renderEverydayUtilitiesHub(utilContainer);
    }

    // 7. Mount Task-Based Discovery
    const taskContainer = container.querySelector('#task-discovery-section');
    if (taskContainer) {
        renderTaskDiscoverySection(taskContainer);
    }

    // 8. Mount Featured Guides Progressively
    const guidesGrid = container.querySelector('#homepageGuidesGrid');
    if (guidesGrid && articles && articles.length > 0) {
        const featuredArticles = articles.slice(0, 4);
        featuredArticles.forEach((art) => {
            const guideCard = document.createElement('article');
            guideCard.className = 'guide-card hover-lift';
            guideCard.innerHTML = `
                <div class="guide-card-header">
                    <span class="guide-badge">📚 GUIDE</span>
                    <span class="guide-read-time">⏱️ ${art.readTime || '4 min read'}</span>
                </div>
                <div class="guide-card-body">
                    <h3 class="guide-title">${escapeHtml(art.title)}</h3>
                    <p class="guide-summary">${escapeHtml(art.summary)}</p>
                </div>
                <div class="guide-card-footer">
                    <a href="/guides/${art.slug}" class="guide-link-btn" data-slug="${art.slug}" aria-label="Read guide: ${escapeHtml(art.title)}">
                        <span>Read Guide</span>
                        <svg class="guide-arrow" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </a>
                </div>
            `;

            const linkBtn = guideCard.querySelector('.guide-link-btn');
            if (linkBtn) {
                linkBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    navigate(`/guides/${art.slug}`);
                });
            }

            guidesGrid.appendChild(guideCard);
        });
    }

    const exploreAllGuides = container.querySelector('#exploreAllGuidesBtn');
    if (exploreAllGuides) {
        exploreAllGuides.onclick = (e) => {
            e.preventDefault();
            navigate('/blog');
        };
    }

    // 9. Interactive FAQ Accordion
    const faqItems = container.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        const answerEl = item.querySelector('.faq-answer');

        if (questionBtn && answerEl) {
            questionBtn.addEventListener('click', () => {
                const isExpanded = questionBtn.getAttribute('aria-expanded') === 'true';
                questionBtn.setAttribute('aria-expanded', !isExpanded);
                answerEl.hidden = isExpanded;
                item.classList.toggle('open', !isExpanded);
            });
        }
    });

    // 10. Final CTA Handlers
    const finalExplore = container.querySelector('#finalExploreBtn');
    if (finalExplore) {
        finalExplore.addEventListener('click', () => {
            const target = document.getElementById('everyday-utilities');
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    }

    const finalSearch = container.querySelector('#finalSearchBtn');
    if (finalSearch) {
        finalSearch.addEventListener('click', () => {
            const heroSearch = document.getElementById('heroSearchInput');
            if (heroSearch) {
                heroSearch.focus();
                heroSearch.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }

    // Initialize Scroll Reveal for all newly mounted elements
    initScrollReveal(container);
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
