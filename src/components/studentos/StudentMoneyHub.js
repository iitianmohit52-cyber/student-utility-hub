import { tools } from '../../tools/toolRegistry.js';
import { navigate } from '../../router.js';
import { Analytics, AnalyticsEvents } from '../../analytics/analytics.js';
import { saveBudgetSnapshot } from '../../utils/userStorage.js';

export const renderStudentMoneyHub = (container) => {
    const moneyToolIds = [
        'emiCalculator',
        'sipCalculator',
        'salaryCalculator',
        'compoundInterest',
        'discountCalculator',
        'fuelCostCalculator'
    ];

    const moneyTools = tools.filter(t => moneyToolIds.includes(t.id));

    container.innerHTML = `
        <section class="studentos-hub-section reveal-on-scroll" id="student-money" aria-label="Student Money Hub">
            <div class="hub-header">
                <div class="hub-badge">
                    <span class="hub-badge-dot"></span>
                    <span>STUDENTOS PILLAR 2</span>
                </div>
                <h2 class="hub-title">Student Money</h2>
                <p class="hub-subtitle">Understand your costs, plan your monthly budget, and work toward your savings goals.</p>
            </div>

            <!-- Interactive Student Budget & Expense Calculator -->
            <div class="budget-calculator-widget hover-lift">
                <div class="widget-head">
                    <div class="widget-title-area">
                        <span class="widget-badge">💰 INTERACTIVE BUDGET PLANNER</span>
                        <h3 class="widget-heading">Monthly Student Budget &amp; Rent Affordability</h3>
                        <p class="widget-desc">Calculate your real living costs, assess rent affordability, and plan emergency savings.</p>
                    </div>
                </div>

                <div class="budget-widget-layout">
                    <!-- Left Inputs -->
                    <div class="budget-inputs-form">
                        <div class="budget-input-group">
                            <label for="monthlyIncomeInput">Monthly Income / Allowance / Support ($)</label>
                            <input type="number" id="monthlyIncomeInput" value="1200" min="0" step="50" class="budget-input" />
                        </div>

                        <div class="budget-category-grid">
                            <div class="form-group-xs">
                                <label for="rentCostInput">🏠 Housing / Rent</label>
                                <input type="number" id="rentCostInput" value="450" min="0" step="25" class="budget-input" />
                            </div>
                            <div class="form-group-xs">
                                <label for="foodCostInput">🛒 Groceries &amp; Food</label>
                                <input type="number" id="foodCostInput" value="250" min="0" step="25" class="budget-input" />
                            </div>
                            <div class="form-group-xs">
                                <label for="transitCostInput">🚌 Transport / Commute</label>
                                <input type="number" id="transitCostInput" value="60" min="0" step="10" class="budget-input" />
                            </div>
                            <div class="form-group-xs">
                                <label for="phoneCostInput">📱 Phone &amp; Internet</label>
                                <input type="number" id="phoneCostInput" value="40" min="0" step="5" class="budget-input" />
                            </div>
                            <div class="form-group-xs">
                                <label for="suppliesCostInput">📚 Books &amp; Supplies</label>
                                <input type="number" id="suppliesCostInput" value="50" min="0" step="10" class="budget-input" />
                            </div>
                            <div class="form-group-xs">
                                <label for="personalCostInput">🎉 Personal &amp; Misc</label>
                                <input type="number" id="personalCostInput" value="100" min="0" step="10" class="budget-input" />
                            </div>
                        </div>

                        <div class="budget-btn-row">
                            <button type="button" class="btn-primary-sm" id="calcBudgetBtn">Recalculate Budget</button>
                            <button type="button" class="btn-secondary-sm" id="saveBudgetSnapBtn">💾 Save to My StudentOS</button>
                        </div>
                    </div>

                    <!-- Right Results Analysis -->
                    <div class="budget-results-panel" id="budgetAnalysisBox">
                        <div class="budget-result-card">
                            <div class="budget-metric-top">
                                <span class="metric-title">TOTAL MONTHLY EXPENSES</span>
                                <strong class="metric-huge" id="totalExpenseDisplay">$950</strong>
                            </div>

                            <div class="budget-status-indicator" id="budgetStatusIndicator">
                                <span class="status-dot green"></span>
                                <span class="status-text" id="netSavingsDisplay">+$250 remaining for savings</span>
                            </div>

                            <div class="budget-bars-wrap">
                                <div class="budget-bar-label">
                                    <span>Rent-to-Income Ratio</span>
                                    <strong id="rentRatioText">37.5%</strong>
                                </div>
                                <div class="budget-progress-track">
                                    <div class="budget-progress-fill" id="rentProgressBar" style="width: 37.5%;"></div>
                                </div>
                                <small class="budget-hint" id="rentRatioHint">
                                    Standard guideline: keep rent under 30% of total income when possible.
                                </small>
                            </div>

                            <div class="budget-parttime-info">
                                <span class="parttime-icon">⏱️</span>
                                <div>
                                    <strong>Part-Time Work Coverage</strong>
                                    <span id="partTimeHoursText">At $15/hr, you need ~16 hrs/week to cover these expenses.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Financial Utilities Subgrid -->
            <div class="money-tools-section">
                <div class="subgrid-header">
                    <h3>Financial &amp; Investment Calculators</h3>
                    <span>${moneyTools.length} real calculators</span>
                </div>
                <div class="tool-grid" id="moneyToolsGrid">
                    ${moneyTools.map(t => `
                        <div class="tool-card hover-lift" data-slug="${t.slug}">
                            <div class="tool-card-top">
                                <span class="tool-icon">${t.icon}</span>
                                <span class="tool-cat-badge">FINANCE</span>
                            </div>
                            <h4 class="tool-card-title">${t.name}</h4>
                            <p class="tool-card-desc">${t.description}</p>
                            <button type="button" class="tool-button" data-slug="${t.slug}" aria-label="Open ${t.name}">
                                <span>Open Calculator</span>
                                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                            </button>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- International Student Subsection Preview -->
            <div class="intl-preview-banner hover-lift">
                <div class="intl-banner-content">
                    <div class="intl-badge">🌍 INTERNATIONAL STUDENTS</div>
                    <h3>Planning to Study Abroad?</h3>
                    <p>Calculate realistic living costs across tuition, visa limits, international rent, groceries, and currency conversion.</p>
                </div>
                <a href="/international-student-tools" class="intl-banner-btn" id="openAbroadToolsBtn">
                    <span>Explore Abroad Tools →</span>
                </a>
            </div>
        </section>
    `;

    // Tool click handlers
    container.querySelectorAll('.tool-button, .tool-card').forEach(el => {
        el.addEventListener('click', (e) => {
            const slug = el.getAttribute('data-slug');
            if (slug) {
                Analytics.event(AnalyticsEvents.TOOL_VIEW, { tool_slug: slug });
                navigate(`/tools/${slug}`);
            }
        });
    });

    const openAbroadBtn = container.querySelector('#openAbroadToolsBtn');
    if (openAbroadBtn) {
        openAbroadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            Analytics.event(AnalyticsEvents.STUDENTOS_ACTION_CLICKED, { action: 'open_international_student_tools' });
            navigate('/international-student-tools');
        });
    }

    // Interactive Budget Calculation Engine
    const calcBtn = container.querySelector('#calcBudgetBtn');
    const saveBtn = container.querySelector('#saveBudgetSnapBtn');

    const updateBudgetCalculations = () => {
        const income = parseFloat(container.querySelector('#monthlyIncomeInput')?.value) || 0;
        const rent = parseFloat(container.querySelector('#rentCostInput')?.value) || 0;
        const food = parseFloat(container.querySelector('#foodCostInput')?.value) || 0;
        const transit = parseFloat(container.querySelector('#transitCostInput')?.value) || 0;
        const phone = parseFloat(container.querySelector('#phoneCostInput')?.value) || 0;
        const supplies = parseFloat(container.querySelector('#suppliesCostInput')?.value) || 0;
        const personal = parseFloat(container.querySelector('#personalCostInput')?.value) || 0;

        const totalExpenses = rent + food + transit + phone + supplies + personal;
        const netSavings = income - totalExpenses;
        const rentRatio = income > 0 ? ((rent / income) * 100).toFixed(1) : 0;
        const partTimeHoursWeekly = Math.ceil(totalExpenses / (15 * 4)); // based on standard $15/hr student wage

        const totalExpenseEl = container.querySelector('#totalExpenseDisplay');
        const netSavingsEl = container.querySelector('#netSavingsDisplay');
        const statusIndEl = container.querySelector('#budgetStatusIndicator');
        const rentRatioText = container.querySelector('#rentRatioText');
        const rentProgressBar = container.querySelector('#rentProgressBar');
        const rentRatioHint = container.querySelector('#rentRatioHint');
        const partTimeText = container.querySelector('#partTimeHoursText');

        if (totalExpenseEl) totalExpenseEl.textContent = `$${totalExpenses.toLocaleString()}`;

        if (netSavingsEl && statusIndEl) {
            if (netSavings >= 0) {
                netSavingsEl.textContent = `+$${netSavings.toLocaleString()} remaining for savings`;
                statusIndEl.className = 'budget-status-indicator status-positive';
            } else {
                netSavingsEl.textContent = `-$${Math.abs(netSavings).toLocaleString()} deficit (reduce expenses or increase hours)`;
                statusIndEl.className = 'budget-status-indicator status-negative';
            }
        }

        if (rentRatioText && rentProgressBar && rentRatioHint) {
            rentRatioText.textContent = `${rentRatio}%`;
            rentProgressBar.style.width = `${Math.min(100, Math.max(0, rentRatio))}%`;

            if (rentRatio <= 30) {
                rentProgressBar.style.background = 'var(--success-color, #10b981)';
                rentRatioHint.textContent = '✅ Great: Rent is under 30% of your income.';
            } else if (rentRatio <= 50) {
                rentProgressBar.style.background = 'var(--warning-color, #f59e0b)';
                rentRatioHint.textContent = '⚠️ Moderate: Rent is between 30%–50% of your income. Watch discretionary spending.';
            } else {
                rentProgressBar.style.background = 'var(--danger-color, #ef4444)';
                rentRatioHint.textContent = '🚨 High: Rent exceeds 50% of your income. Look into roommates or lower accommodation costs.';
            }
        }

        if (partTimeText) {
            partTimeText.textContent = `At $15/hr, you need ~${partTimeHoursWeekly} hrs/week to cover these monthly expenses.`;
        }

        return {
            income,
            totalExpenses,
            netSavings,
            rent,
            rentRatio,
            updatedAt: Date.now()
        };
    };

    if (calcBtn) {
        calcBtn.onclick = () => {
            Analytics.event(AnalyticsEvents.STUDENTOS_WORKFLOW_STARTED, { workflow: 'student_budget_calculator' });
            updateBudgetCalculations();
        };
    }

    // Auto-update on inputs
    container.querySelectorAll('.budget-input').forEach(input => {
        input.addEventListener('input', () => {
            updateBudgetCalculations();
        });
    });

    if (saveBtn) {
        saveBtn.onclick = () => {
            const data = updateBudgetCalculations();
            saveBudgetSnapshot(data);
            Analytics.event(AnalyticsEvents.STUDENTOS_ACTION_CLICKED, { action: 'saved_budget_snapshot' });
            alert(`✅ Saved budget snapshot ($${data.totalExpenses} / mo) to My StudentOS!`);

            // Re-render dashboard if mounted
            const dashEl = document.getElementById('my-studentos');
            if (dashEl) {
                import('./StudentOSDashboard.js').then(m => m.renderStudentOSDashboard(dashEl));
            }
        };
    }

    // Run initial calculation
    updateBudgetCalculations();
};
