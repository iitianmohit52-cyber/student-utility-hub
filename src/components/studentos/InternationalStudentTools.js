import { navigate } from '../../router.js';
import { Analytics, AnalyticsEvents } from '../../analytics/analytics.js';
import { initScrollReveal } from '../../utils/scrollReveal.js';

export const renderInternationalStudentTools = (container) => {
    // Set dynamic page SEO
    document.title = 'International Student Tools – Living Cost, Budget & Work Hours | Student Utility Hub';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
        metaDesc.setAttribute('content', 'Plan the real cost of studying and living abroad. Free interactive calculators for student rent, groceries, part-time work limits, emergency funds, and tuition.');
    }

    container.innerHTML = `
        <div class="intl-page-wrapper">
            <!-- Breadcrumbs -->
            <nav class="tool-breadcrumbs" aria-label="Breadcrumb" style="margin-bottom: 2rem;">
                <a href="/"><span>🏠</span> Home</a>
                <span class="breadcrumb-separator">&gt;</span>
                <span style="color: var(--text-primary); font-weight: 600;">International Student Tools</span>
            </nav>

            <!-- Hero Section -->
            <header class="intl-page-hero">
                <div class="hub-badge">
                    <span class="hub-badge-dot"></span>
                    <span>STUDENT ABROAD WORKBENCH</span>
                </div>
                <h1 class="intl-page-title">International Student Tools</h1>
                <p class="intl-page-subtitle">Plan the real cost of studying and living abroad. Understand monthly living expenses, legal student work earnings, and emergency reserves.</p>
            </header>

            <!-- 1. Interactive Study Abroad Living Cost & Part-Time Earnings Calculator -->
            <section class="intl-calculator-card hover-lift" aria-label="Study Abroad Cost Calculator">
                <div class="card-top-bar">
                    <div class="badge-row">
                        <span class="intl-badge">🌍 COST OF LIVING ESTIMATOR</span>
                        <span class="intl-cur-tag">Multi-Currency Supported</span>
                    </div>
                    <h2>Monthly Abroad Budget &amp; Part-Time Funding Calculator</h2>
                    <p>Enter your expected costs in your study destination currency to evaluate your monthly living expenses and required savings.</p>
                </div>

                <div class="intl-calc-grid">
                    <!-- Left: Expense Inputs -->
                    <div class="intl-inputs-col">
                        <div class="form-row-2">
                            <div class="form-group">
                                <label for="currencySymbolSelect">Destination Currency</label>
                                <select id="currencySymbolSelect" class="intl-select">
                                    <option value="$" selected>USD / CAD / AUD ($)</option>
                                    <option value="£">GBP - United Kingdom (£)</option>
                                    <option value="€">EUR - Europe (€)</option>
                                    <option value="₹">INR - India (₹)</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="intlRentInput">Monthly Accommodation</label>
                                <input type="number" id="intlRentInput" value="700" min="0" step="50" class="intl-input" />
                            </div>
                        </div>

                        <div class="form-row-2">
                            <div class="form-group">
                                <label for="intlFoodInput">Groceries &amp; Food</label>
                                <input type="number" id="intlFoodInput" value="300" min="0" step="25" class="intl-input" />
                            </div>
                            <div class="form-group">
                                <label for="intlTransitInput">Public Transit Pass</label>
                                <input type="number" id="intlTransitInput" value="80" min="0" step="10" class="intl-input" />
                            </div>
                        </div>

                        <div class="form-row-2">
                            <div class="form-group">
                                <label for="intlPhoneInput">Phone, SIM &amp; Internet</label>
                                <input type="number" id="intlPhoneInput" value="50" min="0" step="5" class="intl-input" />
                            </div>
                            <div class="form-group">
                                <label for="intlHealthInput">Student Health Insurance</label>
                                <input type="number" id="intlHealthInput" value="60" min="0" step="10" class="intl-input" />
                            </div>
                        </div>

                        <div class="form-row-2">
                            <div class="form-group">
                                <label for="intlMiscInput">Personal &amp; Study Supplies</label>
                                <input type="number" id="intlMiscInput" value="120" min="0" step="10" class="intl-input" />
                            </div>
                            <div class="form-group">
                                <label for="intlHourlyWageInput">Expected Part-Time Wage / hr</label>
                                <input type="number" id="intlHourlyWageInput" value="16" min="0" step="1" class="intl-input" />
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="intlWorkHoursInput">Visa Part-Time Hours Limit / week</label>
                            <input type="number" id="intlWorkHoursInput" value="20" min="0" max="40" step="1" class="intl-input" />
                            <small class="field-hint">Most student visas (F-1 on-campus, UK Student Visa, Canada, Australia) permit up to 20 hours/week during term time.</small>
                        </div>

                        <button type="button" class="btn-primary-sm" id="calcIntlBtn" style="margin-top: 1rem; width: 100%;">
                            Recalculate Abroad Plan
                        </button>
                    </div>

                    <!-- Right: Results & Analysis -->
                    <div class="intl-results-col" id="intlResultsPanel">
                        <div class="intl-summary-box">
                            <span class="summary-label">ESTIMATED MONTHLY LIVING COST</span>
                            <strong class="summary-main-val" id="intlTotalExpenseDisplay">$1,310</strong>
                            <small class="summary-sub" id="intlAnnualLivingDisplay">~$15,720 / academic year (12 months)</small>
                        </div>

                        <div class="intl-earnings-box">
                            <div class="earnings-header">
                                <span class="earn-icon">💼</span>
                                <div>
                                    <strong>Part-Time Work Potential</strong>
                                    <span id="intlGrossEarningsText">At 20 hrs/week @ $16/hr: ~$1,280 / month gross</span>
                                </div>
                            </div>
                            <div class="intl-coverage-meter">
                                <div class="coverage-labels">
                                    <span>Self-Funding Living Coverage</span>
                                    <strong id="intlCoveragePercent">97.7%</strong>
                                </div>
                                <div class="budget-progress-track">
                                    <div class="budget-progress-fill" id="intlCoverageBar" style="width: 97.7%; background: var(--accent-color);"></div>
                                </div>
                                <small id="intlCoverageAdvice">Part-time earnings cover nearly all your day-to-day living expenses.</small>
                            </div>
                        </div>

                        <div class="intl-emergency-box">
                            <span class="emer-icon">🛡️</span>
                            <div>
                                <strong>Recommended Emergency Reserve (3 Months)</strong>
                                <span class="emer-amount" id="intlEmergencyAmount">$3,930</span>
                                <small>Keep this amount accessible in an emergency buffer before departure.</small>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 2. Connected Financial Tools for Study Abroad -->
            <section class="intl-connected-tools-section" style="margin-top: 4rem;">
                <div class="subgrid-header">
                    <h3>Connected Financial Utilities for International Students</h3>
                    <p style="color: var(--text-secondary); margin-top: 0.25rem;">Real, client-side financial tools to plan loans, savings, and salaries.</p>
                </div>

                <div class="tool-grid" style="margin-top: 1.5rem;">
                    <div class="tool-card hover-lift" data-slug="emi-calculator">
                        <div class="tool-card-top">
                            <span class="tool-icon">💰</span>
                            <span class="tool-cat-badge">LOAN PLANNING</span>
                        </div>
                        <h4 class="tool-card-title">Education Loan EMI Calculator</h4>
                        <p class="tool-card-desc">Calculate monthly repayment installments, total interest, and amortized schedules for student loans.</p>
                        <button type="button" class="tool-button" data-slug="emi-calculator">Open Calculator →</button>
                    </div>

                    <div class="tool-card hover-lift" data-slug="salary-calculator">
                        <div class="tool-card-top">
                            <span class="tool-icon">💵</span>
                            <span class="tool-cat-badge">INCOME CONVERTER</span>
                        </div>
                        <h4 class="tool-card-title">Hourly Wage &amp; Salary Calculator</h4>
                        <p class="tool-card-desc">Convert hourly student wages to weekly, monthly, and annual earnings with custom working hours.</p>
                        <button type="button" class="tool-button" data-slug="salary-calculator">Open Calculator →</button>
                    </div>

                    <div class="tool-card hover-lift" data-slug="sip-calculator">
                        <div class="tool-card-top">
                            <span class="tool-icon">📈</span>
                            <span class="tool-cat-badge">SAVINGS TARGET</span>
                        </div>
                        <h4 class="tool-card-title">Pre-Departure Savings Calculator</h4>
                        <p class="tool-card-desc">Estimate monthly investment compounding returns needed to fund your tuition and living buffer.</p>
                        <button type="button" class="tool-button" data-slug="sip-calculator">Open Calculator →</button>
                    </div>

                    <div class="tool-card hover-lift" data-slug="currency-converter-placeholder">
                        <div class="tool-card-top">
                            <span class="tool-icon">📊</span>
                            <span class="tool-cat-badge">PERCENTAGES</span>
                        </div>
                        <h4 class="tool-card-title">Percentage Calculator</h4>
                        <p class="tool-card-desc">Calculate currency exchange fee percentages, budget increases, and inflation adjustments.</p>
                        <button type="button" class="tool-button" data-slug="percentage-calculator">Open Calculator →</button>
                    </div>
                </div>
            </section>

            <!-- 3. Practical Guidance & FAQs for International Students -->
            <section class="intl-guide-faq-section" style="margin-top: 4rem;">
                <div class="section-header">
                    <div>
                        <span class="section-kicker">FINANCIAL LITERACY</span>
                        <h2 class="section-heading">Everyday Living Abroad Advice</h2>
                        <p class="section-subheading">Practical guidelines to avoid hidden costs when studying in another country.</p>
                    </div>
                </div>

                <div class="intl-advice-grid">
                    <div class="advice-card">
                        <h4>🏠 Accommodation Deposits</h4>
                        <p>Most landlords abroad require 1 to 2 months rent as a refundable security deposit plus the first month upfront. Factor this initial cash requirement into your pre-departure funds.</p>
                    </div>
                    <div class="advice-card">
                        <h4>🚌 Student Transit Discounts</h4>
                        <p>Almost all university cities offer heavily subsidized public transit cards (e.g. U-Pass in North America, 18+ Student Oyster in London, Semesterticket in Germany). Inquire with your student union immediately upon arrival.</p>
                    </div>
                    <div class="advice-card">
                        <h4>⚖️ Working Hours Compliance</h4>
                        <p>Never exceed your student visa work limit (usually 20 hours/week during active semesters). Violating working hour caps can void your visa status and work authorization.</p>
                    </div>
                    <div class="advice-card">
                        <h4>🏥 Health Coverage Gaps</h4>
                        <p>Always verify whether your mandatory university health insurance includes dental, vision, and prescription medicines, and keep emergency funds ready for co-pays or deductibles.</p>
                    </div>
                </div>
            </section>
        </div>
    `;

    // Tool click handlers
    container.querySelectorAll('.tool-card').forEach(card => {
        card.addEventListener('click', () => {
            const slug = card.getAttribute('data-slug');
            if (slug && slug !== 'currency-converter-placeholder') {
                Analytics.event(AnalyticsEvents.TOOL_VIEW, { tool_slug: slug });
                navigate(`/tools/${slug}`);
            } else if (slug === 'currency-converter-placeholder') {
                navigate('/tools/percentage-calculator');
            }
        });
    });

    // Interactive International Living Cost Calculator Engine
    const updateIntlCalculations = () => {
        const cur = container.querySelector('#currencySymbolSelect')?.value || '$';
        const rent = parseFloat(container.querySelector('#intlRentInput')?.value) || 0;
        const food = parseFloat(container.querySelector('#intlFoodInput')?.value) || 0;
        const transit = parseFloat(container.querySelector('#intlTransitInput')?.value) || 0;
        const phone = parseFloat(container.querySelector('#intlPhoneInput')?.value) || 0;
        const health = parseFloat(container.querySelector('#intlHealthInput')?.value) || 0;
        const misc = parseFloat(container.querySelector('#intlMiscInput')?.value) || 0;

        const hourlyWage = parseFloat(container.querySelector('#intlHourlyWageInput')?.value) || 0;
        const weeklyHours = parseFloat(container.querySelector('#intlWorkHoursInput')?.value) || 0;

        const totalMonthlyExpenses = rent + food + transit + phone + health + misc;
        const annualLiving = totalMonthlyExpenses * 12;
        const monthlyGrossEarnings = hourlyWage * weeklyHours * 4;
        const coveragePercent = totalMonthlyExpenses > 0 
            ? Math.min(200, ((monthlyGrossEarnings / totalMonthlyExpenses) * 100)).toFixed(1)
            : 0;
        const emergencyBuffer = totalMonthlyExpenses * 3;

        const totalDisp = container.querySelector('#intlTotalExpenseDisplay');
        const annualDisp = container.querySelector('#intlAnnualLivingDisplay');
        const earningsText = container.querySelector('#intlGrossEarningsText');
        const coverageText = container.querySelector('#intlCoveragePercent');
        const coverageBar = container.querySelector('#intlCoverageBar');
        const coverageAdvice = container.querySelector('#intlCoverageAdvice');
        const emerDisp = container.querySelector('#intlEmergencyAmount');

        if (totalDisp) totalDisp.textContent = `${cur}${totalMonthlyExpenses.toLocaleString()}`;
        if (annualDisp) annualDisp.textContent = `~${cur}${annualLiving.toLocaleString()} / academic year (12 months)`;
        if (earningsText) earningsText.textContent = `At ${weeklyHours} hrs/wk @ ${cur}${hourlyWage}/hr: ~${cur}${monthlyGrossEarnings.toLocaleString()} / month gross`;
        if (coverageText) coverageText.textContent = `${coveragePercent}%`;
        if (emerDisp) emerDisp.textContent = `${cur}${emergencyBuffer.toLocaleString()}`;

        if (coverageBar && coverageAdvice) {
            coverageBar.style.width = `${Math.min(100, Math.max(0, coveragePercent))}%`;
            if (coveragePercent >= 100) {
                coverageBar.style.background = 'var(--success-color, #10b981)';
                coverageAdvice.textContent = '✅ Great: Allowable part-time earnings can cover 100% of your estimated monthly living costs.';
            } else if (coveragePercent >= 70) {
                coverageBar.style.background = 'var(--accent-color, #3b82f6)';
                coverageAdvice.textContent = `Part-time earnings cover ${coveragePercent}% of living costs; you will need family support or savings of ~${cur}${(totalMonthlyExpenses - monthlyGrossEarnings).toLocaleString()}/mo.`;
            } else {
                coverageBar.style.background = 'var(--warning-color, #f59e0b)';
                coverageAdvice.textContent = `Part-time hours cover only ${coveragePercent}% of living expenses. Plan for supplementary funding or accommodation sharing.`;
            }
        }
    };

    const calcBtn = container.querySelector('#calcIntlBtn');
    if (calcBtn) {
        calcBtn.onclick = () => {
            Analytics.event(AnalyticsEvents.STUDENTOS_WORKFLOW_STARTED, { workflow: 'international_cost_calculator' });
            updateIntlCalculations();
        };
    }

    container.querySelectorAll('.intl-input, #currencySymbolSelect').forEach(el => {
        el.addEventListener('input', () => updateIntlCalculations());
    });

    updateIntlCalculations();
    initScrollReveal(container);
};
