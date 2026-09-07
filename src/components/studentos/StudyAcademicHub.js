import { tools } from '../../tools/toolRegistry.js';
import { navigate } from '../../router.js';
import { Analytics, AnalyticsEvents } from '../../analytics/analytics.js';
import { addExamCountdown } from '../../utils/userStorage.js';

export const renderStudyAcademicHub = (container) => {
    // Curate the active academic tools from the registry
    const academicToolIds = [
        'gpaCalculator',
        'cgpaCalculator',
        'gpaScaleConverter',
        'pomodoroTimer',
        'timer',
        'citationGenerator',
        'percentageCalculator',
        'scientificCalculator'
    ];

    const academicTools = tools.filter(t => academicToolIds.includes(t.id));

    container.innerHTML = `
        <section class="studentos-hub-section reveal-on-scroll" id="study-academic" aria-label="Study & Academic Hub">
            <div class="hub-header">
                <div class="hub-badge">
                    <span class="hub-badge-dot"></span>
                    <span>STUDENTOS PILLAR 1</span>
                </div>
                <h2 class="hub-title">Study &amp; Academic</h2>
                <p class="hub-subtitle">Tools to help you understand your grades, plan your studies, and prepare for exams.</p>
            </div>

            <!-- Academic Workflow Shortcuts -->
            <div class="academic-action-grid">
                <div class="academic-feature-card hover-lift">
                    <div class="card-icon-bubble">🎓</div>
                    <div class="card-content">
                        <h3>Understand &amp; Convert Grades</h3>
                        <p>Calculate your course semester GPA, convert CGPA to percentage, or translate grades between 4.0, 5.0, and 10.0 scales.</p>
                        <div class="card-pills-row">
                            <button type="button" class="action-pill-btn" data-route="/tools/gpa-calculator">Semester GPA</button>
                            <button type="button" class="action-pill-btn" data-route="/tools/cgpa-calculator">CGPA to %</button>
                            <button type="button" class="action-pill-btn" data-route="/tools/gpa-scale-converter">Scale Converter</button>
                        </div>
                    </div>
                </div>

                <div class="academic-feature-card hover-lift">
                    <div class="card-icon-bubble">⏱️</div>
                    <div class="card-content">
                        <h3>Study Focus &amp; Timing</h3>
                        <p>Structure your study blocks with interval Pomodoro cycles (25m study / 5m break) or track research hours with the dual stopwatch.</p>
                        <div class="card-pills-row">
                            <button type="button" class="action-pill-btn" data-route="/tools/pomodoro-timer">Pomodoro Timer</button>
                            <button type="button" class="action-pill-btn" data-route="/tools/timer">Timer &amp; Stopwatch</button>
                            <button type="button" class="action-pill-btn" data-route="/tools/citation-generator">Citation Maker</button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Interactive Study Time & Exam Preparation Calculator -->
            <div class="study-planner-widget hover-lift">
                <div class="widget-head">
                    <div class="widget-title-area">
                        <span class="widget-badge">🎯 WORKFLOW HELPER</span>
                        <h3 class="widget-heading">Exam Study Time Calculator</h3>
                        <p class="widget-desc">Find out how many hours you need to study each day to finish your syllabus before exam day.</p>
                    </div>
                </div>

                <div class="planner-grid">
                    <div class="planner-inputs">
                        <div class="form-group-sm">
                            <label for="examSubjectInput">Exam / Course Name</label>
                            <input type="text" id="examSubjectInput" placeholder="e.g. Physics / Data Structures" class="planner-input" />
                        </div>
                        <div class="form-row-2">
                            <div class="form-group-sm">
                                <label for="examTargetDate">Exam Date</label>
                                <input type="date" id="examTargetDate" class="planner-input" />
                            </div>
                            <div class="form-group-sm">
                                <label for="totalChaptersInput">Total Topics / Chapters</label>
                                <input type="number" id="totalChaptersInput" value="10" min="1" max="100" class="planner-input" />
                            </div>
                        </div>
                        <div class="form-row-2">
                            <div class="form-group-sm">
                                <label for="hoursPerTopicInput">Hours needed per topic</label>
                                <input type="number" id="hoursPerTopicInput" value="2.5" min="0.5" max="20" step="0.5" class="planner-input" />
                            </div>
                            <div class="form-group-sm">
                                <label for="alreadyCompletedInput">Topics completed so far</label>
                                <input type="number" id="alreadyCompletedInput" value="2" min="0" max="100" class="planner-input" />
                            </div>
                        </div>
                        <div class="planner-btn-row">
                            <button type="button" class="btn-primary-sm" id="calcStudyTimeBtn">Calculate Study Schedule</button>
                            <button type="button" class="btn-secondary-sm" id="pinExamBtn">📌 Save to My Countdowns</button>
                        </div>
                    </div>

                    <div class="planner-results" id="studyResultsBox">
                        <div class="result-placeholder">
                            <span class="result-icon">⏱️</span>
                            <p>Enter your exam date and topics to generate your tailored daily study hours schedule.</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Full Academic Tools Grid -->
            <div class="academic-tools-subgrid">
                <div class="subgrid-header">
                    <h3>All Academic &amp; Calculation Tools</h3>
                    <span>${academicTools.length} active utilities</span>
                </div>
                <div class="tool-grid" id="academicToolsGrid">
                    ${academicTools.map(t => `
                        <div class="tool-card hover-lift" data-slug="${t.slug}">
                            <div class="tool-card-top">
                                <span class="tool-icon">${t.icon}</span>
                                <span class="tool-cat-badge">ACADEMIC</span>
                            </div>
                            <h4 class="tool-card-title">${t.name}</h4>
                            <p class="tool-card-desc">${t.description}</p>
                            <button type="button" class="tool-button" data-slug="${t.slug}" aria-label="Open ${t.name}">
                                <span>Open Tool</span>
                                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                            </button>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    `;

    // Tool click handlers
    container.querySelectorAll('[data-route]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const route = btn.getAttribute('data-route');
            if (route) {
                Analytics.event(AnalyticsEvents.STUDENTOS_ACTION_CLICKED, { target_route: route });
                navigate(route);
            }
        });
    });

    container.querySelectorAll('.tool-button, .tool-card').forEach(el => {
        el.addEventListener('click', (e) => {
            const slug = el.getAttribute('data-slug');
            if (slug) {
                Analytics.event(AnalyticsEvents.TOOL_VIEW, { tool_slug: slug });
                navigate(`/tools/${slug}`);
            }
        });
    });

    // Interactive Study Time Planner Calculation Logic
    const calcBtn = container.querySelector('#calcStudyTimeBtn');
    const pinBtn = container.querySelector('#pinExamBtn');
    const resultsBox = container.querySelector('#studyResultsBox');

    // Default target date to 14 days in future
    const dateInput = container.querySelector('#examTargetDate');
    if (dateInput) {
        const defaultDate = new Date();
        defaultDate.setDate(defaultDate.getDate() + 14);
        dateInput.value = defaultDate.toISOString().split('T')[0];
    }

    const calculateSchedule = () => {
        const subject = container.querySelector('#examSubjectInput').value.trim() || 'Your Exam';
        const targetDateVal = container.querySelector('#examTargetDate').value;
        const totalChapters = parseFloat(container.querySelector('#totalChaptersInput').value) || 0;
        const hoursPerTopic = parseFloat(container.querySelector('#hoursPerTopicInput').value) || 0;
        const completed = parseFloat(container.querySelector('#alreadyCompletedInput').value) || 0;

        if (!targetDateVal) {
            alert('Please select your exam date.');
            return null;
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const examDate = new Date(targetDateVal);
        examDate.setHours(0, 0, 0, 0);

        const diffTime = examDate.getTime() - today.getTime();
        const daysRemaining = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

        const remainingChapters = Math.max(0, totalChapters - completed);
        const totalHoursNeeded = remainingChapters * hoursPerTopic;
        const dailyHours = (totalHoursNeeded / daysRemaining).toFixed(1);
        const pomodoroSessions = Math.ceil((dailyHours * 60) / 30); // 25m work + 5m break

        return {
            subject,
            examDate: targetDateVal,
            daysRemaining,
            remainingChapters,
            totalHoursNeeded: totalHoursNeeded.toFixed(1),
            dailyHours,
            pomodoroSessions
        };
    };

    if (calcBtn && resultsBox) {
        calcBtn.onclick = () => {
            const res = calculateSchedule();
            if (!res) return;

            Analytics.event(AnalyticsEvents.STUDENTOS_WORKFLOW_STARTED, { workflow: 'study_time_calculator' });

            resultsBox.innerHTML = `
                <div class="result-summary-card">
                    <div class="result-top">
                        <span class="result-subject-tag">${escapeHtml(res.subject)}</span>
                        <span class="result-countdown-badge">🎯 ${res.daysRemaining} days remaining</span>
                    </div>

                    <div class="result-big-number">
                        <strong>${res.dailyHours}</strong>
                        <span>hours / day recommended</span>
                    </div>

                    <div class="result-breakdown-list">
                        <div class="breakdown-row">
                            <span>Topics to cover:</span>
                            <strong>${res.remainingChapters} topics</strong>
                        </div>
                        <div class="breakdown-row">
                            <span>Total study hours needed:</span>
                            <strong>${res.totalHoursNeeded} hrs</strong>
                        </div>
                        <div class="breakdown-row">
                            <span>Daily Pomodoros:</span>
                            <strong>~${res.pomodoroSessions} sessions (25m each)</strong>
                        </div>
                    </div>

                    <div class="result-actions-row">
                        <button type="button" class="btn-primary-xs" id="launchPomodoroBtn">
                            🍅 Start Pomodoro Session →
                        </button>
                    </div>
                </div>
            `;

            const launchPomo = resultsBox.querySelector('#launchPomodoroBtn');
            if (launchPomo) {
                launchPomo.onclick = () => {
                    navigate('/tools/pomodoro-timer');
                };
            }
        };
    }

    if (pinBtn) {
        pinBtn.onclick = () => {
            const subject = container.querySelector('#examSubjectInput').value.trim() || 'My Upcoming Exam';
            const targetDateVal = container.querySelector('#examTargetDate').value;
            if (!targetDateVal) {
                alert('Please select your exam date first.');
                return;
            }
            addExamCountdown(subject, targetDateVal);
            Analytics.event(AnalyticsEvents.STUDENTOS_ACTION_CLICKED, { action: 'pinned_exam_to_dashboard' });
            alert(`✅ Saved "${subject}" to My StudentOS Countdowns!`);
            
            // Re-render dashboard if mounted
            const dashEl = document.getElementById('my-studentos');
            if (dashEl) {
                import('./StudentOSDashboard.js').then(m => m.renderStudentOSDashboard(dashEl));
            }
        };
    }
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
