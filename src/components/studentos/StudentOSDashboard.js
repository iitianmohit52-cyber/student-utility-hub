import { tools } from '../../tools/toolRegistry.js';
import { 
    getFavorites, 
    toggleFavorite, 
    getRecentlyUsed, 
    getExamCountdowns, 
    addExamCountdown, 
    removeExamCountdown,
    getAssignments,
    getBudgetSnapshot
} from '../../utils/userStorage.js';
import { navigate } from '../../router.js';
import { Analytics, AnalyticsEvents } from '../../analytics/analytics.js';

export const renderStudentOSDashboard = (container) => {
    const favIds = getFavorites();
    const recentIds = getRecentlyUsed();
    const countdowns = getExamCountdowns();
    const assignments = getAssignments();
    const budget = getBudgetSnapshot();

    const favTools = tools.filter(t => favIds.includes(t.id));
    const recentTools = tools.filter(t => recentIds.includes(t.id)).slice(0, 8);
    const pendingAssignments = assignments.filter(a => !a.completed);

    const hasData = favTools.length > 0 || recentTools.length > 0 || countdowns.length > 0 || assignments.length > 0 || budget !== null;

    container.innerHTML = `
        <section class="studentos-dashboard-section reveal-on-scroll" id="my-studentos" aria-label="My StudentOS Personal Hub">
            <div class="studentos-dashboard-card">
                <div class="dashboard-header-row">
                    <div class="dashboard-title-group">
                        <div class="dashboard-badge">
                            <span class="badge-pulse"></span>
                            <span>LOCAL-FIRST WORKSPACE</span>
                        </div>
                        <h2 class="dashboard-heading">My StudentOS</h2>
                        <p class="dashboard-subheading">Your private academic command center. 100% stored in your browser.</p>
                    </div>
                    <div class="dashboard-status-tag" title="Data never leaves your local device">
                        <span class="status-icon">🛡️</span> Private &amp; Client-Side
                    </div>
                </div>

                ${!hasData ? `
                    <!-- Empty State: Inviting, Helpful Discovery -->
                    <div class="dashboard-empty-state">
                        <div class="empty-state-icon">🎓</div>
                        <h3 class="empty-state-title">Welcome to StudentOS!</h3>
                        <p class="empty-state-desc">
                            Your personal dashboard will automatically keep track of your favorited tools, recent utilities, 
                            upcoming exam dates, and semester plans as you use them. No sign-up required.
                        </p>
                        <div class="empty-state-actions">
                            <button type="button" class="btn-dashboard-action" id="emptyAddExamBtn">
                                <span>🎯</span> Set an Exam Countdown
                            </button>
                            <button type="button" class="btn-dashboard-action" id="emptyCalcGradeBtn">
                                <span>📚</span> Calculate My Grades
                            </button>
                            <button type="button" class="btn-dashboard-action" id="emptyBudgetBtn">
                                <span>💰</span> Plan Student Budget
                            </button>
                        </div>
                    </div>
                ` : `
                    <!-- Populated Dashboard Grid -->
                    <div class="dashboard-grid">
                        <!-- 1. Favorites & Recents -->
                        <div class="dashboard-widget widget-tools">
                            <div class="widget-header">
                                <span class="widget-icon">⭐</span>
                                <h3 class="widget-title">Quick Access Tools</h3>
                            </div>
                            <div class="widget-body">
                                ${favTools.length > 0 ? `
                                    <div class="widget-subgroup">
                                        <span class="widget-group-label">FAVORITED</span>
                                        <div class="tool-chips-row">
                                            ${favTools.map(t => `
                                                <div class="tool-chip" data-slug="${t.slug}">
                                                    <span class="chip-icon">${t.icon}</span>
                                                    <span class="chip-name">${t.name}</span>
                                                    <button type="button" class="chip-remove" data-id="${t.id}" title="Remove from favorites" aria-label="Remove ${t.name} from favorites">✕</button>
                                                </div>
                                            `).join('')}
                                        </div>
                                    </div>
                                ` : ''}

                                ${recentTools.length > 0 ? `
                                    <div class="widget-subgroup">
                                        <span class="widget-group-label">RECENTLY USED</span>
                                        <div class="tool-chips-row">
                                            ${recentTools.map(t => `
                                                <button type="button" class="tool-chip recent-chip" data-slug="${t.slug}" aria-label="Open ${t.name}">
                                                    <span class="chip-icon">${t.icon}</span>
                                                    <span class="chip-name">${t.name}</span>
                                                </button>
                                            `).join('')}
                                        </div>
                                    </div>
                                ` : ''}
                            </div>
                        </div>

                        <!-- 2. Upcoming Exams Countdown Widget -->
                        <div class="dashboard-widget widget-exams">
                            <div class="widget-header">
                                <span class="widget-icon">🎯</span>
                                <h3 class="widget-title">Exam Countdowns</h3>
                                <button type="button" class="widget-add-btn" id="dashAddExamToggle" aria-label="Add new exam countdown">+ Add</button>
                            </div>
                            <div class="widget-body">
                                <div id="dashAddExamForm" class="dash-inline-form" style="display: none;">
                                    <input type="text" id="dashExamName" placeholder="e.g. Finals / Math Midterm" class="dash-input" />
                                    <input type="date" id="dashExamDate" class="dash-input" />
                                    <div class="dash-form-btns">
                                        <button type="button" class="btn-dash-save" id="dashSaveExamBtn">Save</button>
                                        <button type="button" class="btn-dash-cancel" id="dashCancelExamBtn">Cancel</button>
                                    </div>
                                </div>

                                <div class="exam-countdowns-list" id="dashExamList">
                                    ${countdowns.length === 0 ? `
                                        <p class="widget-empty-note">No exams added yet. Click <strong>+ Add</strong> to start a countdown!</p>
                                    ` : countdowns.map(exam => {
                                        const now = new Date();
                                        const target = new Date(exam.date);
                                        const diffMs = target - now;
                                        const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
                                        const isPast = days < 0;
                                        const badgeClass = isPast ? 'tag-past' : (days <= 3 ? 'tag-urgent' : 'tag-upcoming');
                                        const label = isPast ? 'Exam Passed' : (days === 0 ? 'Today!' : `${days} days left`);

                                        return `
                                            <div class="exam-countdown-item" data-id="${exam.id}">
                                                <div class="exam-info">
                                                    <strong class="exam-name">${escapeHtml(exam.name)}</strong>
                                                    <span class="exam-date">${new Date(exam.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                                </div>
                                                <div class="exam-badge-wrap">
                                                    <span class="exam-days-badge ${badgeClass}">${label}</span>
                                                    <button type="button" class="exam-del-btn" data-id="${exam.id}" title="Delete countdown" aria-label="Delete countdown for ${escapeHtml(exam.name)}">🗑️</button>
                                                </div>
                                            </div>
                                        `;
                                    }).join('')}
                                </div>
                            </div>
                        </div>

                        <!-- 3. Semester & Budget Summary -->
                        <div class="dashboard-widget widget-summary">
                            <div class="widget-header">
                                <span class="widget-icon">📊</span>
                                <h3 class="widget-title">Semester Snapshot</h3>
                            </div>
                            <div class="widget-body">
                                <div class="snapshot-metrics">
                                    <div class="snapshot-metric-card">
                                        <span class="metric-label">Pending Assignments</span>
                                        <strong class="metric-val">${pendingAssignments.length}</strong>
                                        <a href="#plan-semester" class="metric-link">Manage tasks →</a>
                                    </div>
                                    <div class="snapshot-metric-card">
                                        <span class="metric-label">Monthly Budget Est.</span>
                                        <strong class="metric-val">${budget ? '$' + Number(budget.totalExpenses || 0).toLocaleString() : 'Not Set'}</strong>
                                        <a href="#student-money" class="metric-link">${budget ? 'Review budget →' : 'Calculate budget →'}</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `}
            </div>
        </section>
    `;

    // Hook up empty state actions
    const emptyAddExamBtn = container.querySelector('#emptyAddExamBtn');
    if (emptyAddExamBtn) {
        emptyAddExamBtn.onclick = () => {
            const planSection = document.getElementById('plan-semester');
            if (planSection) {
                planSection.scrollIntoView({ behavior: 'smooth' });
                const addBtn = planSection.querySelector('#addExamToggleBtn');
                if (addBtn) addBtn.click();
            }
        };
    }

    const emptyCalcGradeBtn = container.querySelector('#emptyCalcGradeBtn');
    if (emptyCalcGradeBtn) {
        emptyCalcGradeBtn.onclick = () => {
            navigate('/tools/gpa-calculator');
        };
    }

    const emptyBudgetBtn = container.querySelector('#emptyBudgetBtn');
    if (emptyBudgetBtn) {
        emptyBudgetBtn.onclick = () => {
            const moneySec = document.getElementById('student-money');
            if (moneySec) moneySec.scrollIntoView({ behavior: 'smooth' });
        };
    }

    // Chip click handlers
    container.querySelectorAll('.tool-chip').forEach(chip => {
        chip.addEventListener('click', (e) => {
            if (e.target.classList.contains('chip-remove')) return;
            const slug = chip.getAttribute('data-slug');
            if (slug) {
                Analytics.event(AnalyticsEvents.RECENT_TOOL_OPENED, { slug });
                navigate(`/tools/${slug}`);
            }
        });
    });

    // Remove favorite from chip
    container.querySelectorAll('.chip-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = btn.getAttribute('data-id');
            if (id) {
                toggleFavorite(id);
                renderStudentOSDashboard(container);
            }
        });
    });

    // Exam countdown inline form
    const toggleFormBtn = container.querySelector('#dashAddExamToggle');
    const formEl = container.querySelector('#dashAddExamForm');
    const saveBtn = container.querySelector('#dashSaveExamBtn');
    const cancelBtn = container.querySelector('#dashCancelExamBtn');
    const nameInput = container.querySelector('#dashExamName');
    const dateInput = container.querySelector('#dashExamDate');

    if (toggleFormBtn && formEl) {
        toggleFormBtn.onclick = () => {
            formEl.style.display = formEl.style.display === 'none' ? 'block' : 'none';
            if (nameInput) nameInput.focus();
        };
    }

    if (cancelBtn && formEl) {
        cancelBtn.onclick = () => {
            formEl.style.display = 'none';
        };
    }

    if (saveBtn && nameInput && dateInput) {
        saveBtn.onclick = () => {
            const name = nameInput.value.trim();
            const date = dateInput.value;
            if (!name || !date) {
                alert('Please enter an exam title and select a date.');
                return;
            }
            addExamCountdown(name, date);
            Analytics.event(AnalyticsEvents.STUDENTOS_ACTION_CLICKED, { action: 'add_exam_countdown' });
            renderStudentOSDashboard(container);
        };
    }

    // Delete countdown
    container.querySelectorAll('.exam-del-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            if (id) {
                removeExamCountdown(id);
                renderStudentOSDashboard(container);
            }
        });
    });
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
