import { navigate } from '../../router.js';
import { Analytics, AnalyticsEvents } from '../../analytics/analytics.js';
import { getAssignments, saveAssignments } from '../../utils/userStorage.js';

export const renderProductivityPlanningHub = (container) => {
    let assignments = getAssignments();

    container.innerHTML = `
        <section class="studentos-hub-section reveal-on-scroll" id="plan-semester" aria-label="Productivity and Semester Planning">
            <div class="hub-header">
                <div class="hub-badge">
                    <span class="hub-badge-dot"></span>
                    <span>STUDENTOS PILLAR 3</span>
                </div>
                <h2 class="hub-title">Plan Your Semester</h2>
                <p class="hub-subtitle">What should I work on next? Actionable student workflows and assignment tracking.</p>
            </div>

            <!-- Workflow Guidance Cards ("What should I work on next?") -->
            <div class="workflow-cards-grid">
                <!-- Workflow 1: Exam Prep -->
                <div class="workflow-card hover-lift">
                    <div class="workflow-badge">WORKFLOW 01</div>
                    <div class="workflow-icon">🎯</div>
                    <h3 class="workflow-title">Exam Coming Up?</h3>
                    <p class="workflow-desc">Structured 3-step sequence to get ahead of revision stress.</p>
                    <ol class="workflow-steps-list">
                        <li><strong>Step 1:</strong> Calculate days left in Exam Countdown</li>
                        <li><strong>Step 2:</strong> Generate daily topic hours in Study Calculator</li>
                        <li><strong>Step 3:</strong> Execute in 25-minute Pomodoro focus blocks</li>
                    </ol>
                    <div class="workflow-action-buttons">
                        <button type="button" class="btn-workflow-primary" id="wfStudyTimeBtn">Open Study Planner</button>
                        <button type="button" class="btn-workflow-secondary" id="wfPomodoroBtn">Start Pomodoro →</button>
                    </div>
                </div>

                <!-- Workflow 2: Assignment Due -->
                <div class="workflow-card hover-lift">
                    <div class="workflow-badge">WORKFLOW 02</div>
                    <div class="workflow-icon">📝</div>
                    <h3 class="workflow-title">Assignment Due Soon?</h3>
                    <p class="workflow-desc">Turn big projects into manageable daily milestones.</p>
                    <ol class="workflow-steps-list">
                        <li><strong>Step 1:</strong> Log submission date in Assignment Tracker</li>
                        <li><strong>Step 2:</strong> Format sources with Citation Generator</li>
                        <li><strong>Step 3:</strong> Validate word count and reading time</li>
                    </ol>
                    <div class="workflow-action-buttons">
                        <button type="button" class="btn-workflow-primary" id="wfScrollToTrackerBtn">Add Assignment</button>
                        <button type="button" class="btn-workflow-secondary" id="wfCitationBtn">Format Citations →</button>
                    </div>
                </div>

                <!-- Workflow 3: Research & Writing -->
                <div class="workflow-card hover-lift">
                    <div class="workflow-badge">WORKFLOW 03</div>
                    <div class="workflow-icon">✍️</div>
                    <h3 class="workflow-title">Academic Writing Sprint</h3>
                    <p class="workflow-desc">Everything needed for essays, lab reports, and term papers.</p>
                    <ol class="workflow-steps-list">
                        <li><strong>Step 1:</strong> Live preview markdown and notes</li>
                        <li><strong>Step 2:</strong> Check text diffs and clean line breaks</li>
                        <li><strong>Step 3:</strong> Convert final document to clean PDF</li>
                    </ol>
                    <div class="workflow-action-buttons">
                        <button type="button" class="btn-workflow-primary" id="wfWordCountBtn">Word Counter</button>
                        <button type="button" class="btn-workflow-secondary" id="wfPdfConvertBtn">Document to PDF →</button>
                    </div>
                </div>
            </div>

            <!-- Real Local-First Assignment Tracker Widget -->
            <div class="assignment-tracker-widget hover-lift" id="assignment-tracker-anchor">
                <div class="widget-head">
                    <div class="widget-title-area">
                        <span class="widget-badge">📋 LOCAL-FIRST PLANNER</span>
                        <h3 class="widget-heading">Assignment &amp; Task Tracker</h3>
                        <p class="widget-desc">Keep track of your coursework, lab reports, and projects. Saved 100% locally on this device.</p>
                    </div>
                    <button type="button" class="btn-primary-sm" id="toggleAddAssignmentBtn">+ Add Assignment</button>
                </div>

                <!-- Add Assignment Form (Toggleable) -->
                <div id="addAssignmentForm" class="assignment-form-card" style="display: none;">
                    <h4 class="form-title">New Course Assignment</h4>
                    <div class="form-grid-3">
                        <div class="form-group">
                            <label for="assignTitle">Assignment / Task Title</label>
                            <input type="text" id="assignTitle" placeholder="e.g. History Term Paper Draft" class="planner-input" />
                        </div>
                        <div class="form-group">
                            <label for="assignCourse">Course / Subject</label>
                            <input type="text" id="assignCourse" placeholder="e.g. HIST 201" class="planner-input" />
                        </div>
                        <div class="form-group">
                            <label for="assignDueDate">Due Date</label>
                            <input type="date" id="assignDueDate" class="planner-input" />
                        </div>
                    </div>
                    <div class="form-btn-actions">
                        <button type="button" class="btn-primary-sm" id="saveAssignmentBtn">Save Assignment</button>
                        <button type="button" class="btn-secondary-sm" id="cancelAssignmentBtn">Cancel</button>
                    </div>
                </div>

                <!-- Assignment List -->
                <div class="assignments-container" id="assignmentsListContainer">
                    ${renderAssignmentsHtml(assignments)}
                </div>
            </div>
        </section>
    `;

    // Hook up workflow shortcut buttons
    const wfStudyBtn = container.querySelector('#wfStudyTimeBtn');
    if (wfStudyBtn) {
        wfStudyBtn.onclick = () => {
            const studySec = document.getElementById('study-academic');
            if (studySec) studySec.scrollIntoView({ behavior: 'smooth' });
        };
    }

    const wfPomoBtn = container.querySelector('#wfPomodoroBtn');
    if (wfPomoBtn) {
        wfPomoBtn.onclick = () => {
            Analytics.event(AnalyticsEvents.STUDENTOS_WORKFLOW_STARTED, { workflow: 'pomodoro_focus' });
            navigate('/tools/pomodoro-timer');
        };
    }

    const wfScrollTracker = container.querySelector('#wfScrollToTrackerBtn');
    if (wfScrollTracker) {
        wfScrollTracker.onclick = () => {
            const form = container.querySelector('#addAssignmentForm');
            if (form) {
                form.style.display = 'block';
                form.scrollIntoView({ behavior: 'smooth', block: 'center' });
                const titleInput = container.querySelector('#assignTitle');
                if (titleInput) titleInput.focus();
            }
        };
    }

    const wfCitation = container.querySelector('#wfCitationBtn');
    if (wfCitation) {
        wfCitation.onclick = () => {
            navigate('/tools/citation-generator');
        };
    }

    const wfWordCount = container.querySelector('#wfWordCountBtn');
    if (wfWordCount) {
        wfWordCount.onclick = () => {
            navigate('/tools/word-counter');
        };
    }

    const wfPdfConvert = container.querySelector('#wfPdfConvertBtn');
    if (wfPdfConvert) {
        wfPdfConvert.onclick = () => {
            navigate('/pdf-tools');
        };
    }

    // Assignment Tracker Form Handlers
    const toggleBtn = container.querySelector('#toggleAddAssignmentBtn');
    const formEl = container.querySelector('#addAssignmentForm');
    const cancelBtn = container.querySelector('#cancelAssignmentBtn');
    const saveBtn = container.querySelector('#saveAssignmentBtn');
    const titleInput = container.querySelector('#assignTitle');
    const courseInput = container.querySelector('#assignCourse');
    const dateInput = container.querySelector('#assignDueDate');

    // Default due date to 7 days in future
    if (dateInput) {
        const defaultDue = new Date();
        defaultDue.setDate(defaultDue.getDate() + 7);
        dateInput.value = defaultDue.toISOString().split('T')[0];
    }

    if (toggleBtn && formEl) {
        toggleBtn.onclick = () => {
            const isShown = formEl.style.display !== 'none';
            formEl.style.display = isShown ? 'none' : 'block';
            toggleBtn.textContent = isShown ? '+ Add Assignment' : '✕ Close Form';
            if (!isShown && titleInput) titleInput.focus();
        };
    }

    if (cancelBtn && formEl && toggleBtn) {
        cancelBtn.onclick = () => {
            formEl.style.display = 'none';
            toggleBtn.textContent = '+ Add Assignment';
        };
    }

    if (saveBtn && titleInput && dateInput) {
        saveBtn.onclick = () => {
            const title = titleInput.value.trim();
            const course = courseInput.value.trim() || 'General Course';
            const dueDate = dateInput.value;

            if (!title || !dueDate) {
                alert('Please enter the assignment title and select a due date.');
                return;
            }

            const current = getAssignments();
            const newAssign = {
                id: 'task_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
                title,
                course,
                dueDate,
                completed: false,
                createdAt: Date.now()
            };

            current.unshift(newAssign);
            saveAssignments(current);
            assignments = current;

            Analytics.event(AnalyticsEvents.STUDENTOS_ACTION_CLICKED, { action: 'added_assignment' });

            // Reset inputs & hide form
            titleInput.value = '';
            courseInput.value = '';
            formEl.style.display = 'none';
            toggleBtn.textContent = '+ Add Assignment';

            refreshAssignmentsView(container, assignments);
        };
    }

    attachAssignmentListeners(container, assignments);
};

function renderAssignmentsHtml(assignments) {
    if (!assignments || assignments.length === 0) {
        return `
            <div class="assignments-empty-card">
                <span class="empty-icon">📝</span>
                <p>No assignments tracked yet. Click <strong>+ Add Assignment</strong> to add your upcoming deadlines.</p>
            </div>
        `;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return `
        <div class="assignment-items-list">
            ${assignments.map(item => {
                const due = new Date(item.dueDate);
                due.setHours(0, 0, 0, 0);
                const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
                const isOverdue = diffDays < 0 && !item.completed;
                const isToday = diffDays === 0 && !item.completed;

                let tagClass = 'due-normal';
                let tagLabel = `${diffDays} days left`;
                if (item.completed) {
                    tagClass = 'due-completed';
                    tagLabel = 'Completed';
                } else if (isOverdue) {
                    tagClass = 'due-overdue';
                    tagLabel = `Overdue by ${Math.abs(diffDays)}d`;
                } else if (isToday) {
                    tagClass = 'due-urgent';
                    tagLabel = 'Due Today!';
                } else if (diffDays <= 2) {
                    tagClass = 'due-urgent';
                    tagLabel = `${diffDays}d left`;
                }

                return `
                    <div class="assignment-row ${item.completed ? 'is-completed' : ''}" data-id="${item.id}">
                        <div class="row-checkbox-col">
                            <input type="checkbox" class="assign-check" data-id="${item.id}" ${item.completed ? 'checked' : ''} aria-label="Mark ${escapeHtml(item.title)} as done" />
                        </div>
                        <div class="row-info-col">
                            <strong class="assign-title-text">${escapeHtml(item.title)}</strong>
                            <div class="assign-meta-row">
                                <span class="meta-course-pill">${escapeHtml(item.course)}</span>
                                <span class="meta-date">📅 ${due.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                            </div>
                        </div>
                        <div class="row-badge-col">
                            <span class="due-pill ${tagClass}">${tagLabel}</span>
                            <button type="button" class="del-assign-btn" data-id="${item.id}" title="Delete assignment" aria-label="Delete ${escapeHtml(item.title)}">🗑️</button>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

function refreshAssignmentsView(container, assignments) {
    const listContainer = container.querySelector('#assignmentsListContainer');
    if (listContainer) {
        listContainer.innerHTML = renderAssignmentsHtml(assignments);
        attachAssignmentListeners(container, assignments);
    }

    // Also update Dashboard snapshot if on page
    const dashEl = document.getElementById('my-studentos');
    if (dashEl) {
        import('./StudentOSDashboard.js').then(m => m.renderStudentOSDashboard(dashEl));
    }
}

function attachAssignmentListeners(container, assignments) {
    // Checkbox toggle
    container.querySelectorAll('.assign-check').forEach(chk => {
        chk.addEventListener('change', () => {
            const id = chk.getAttribute('data-id');
            const target = assignments.find(a => a.id === id);
            if (target) {
                target.completed = chk.checked;
                saveAssignments(assignments);
                refreshAssignmentsView(container, assignments);
            }
        });
    });

    // Delete button
    container.querySelectorAll('.del-assign-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            assignments = assignments.filter(a => a.id !== id);
            saveAssignments(assignments);
            refreshAssignmentsView(container, assignments);
        });
    });
}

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
