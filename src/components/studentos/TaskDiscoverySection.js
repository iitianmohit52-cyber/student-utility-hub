import { navigate } from '../../router.js';
import { Analytics, AnalyticsEvents } from '../../analytics/analytics.js';

export const renderTaskDiscoverySection = (container) => {
    container.innerHTML = `
        <section class="task-discovery-section reveal-on-scroll" id="task-discovery" aria-label="Task-Based Discovery">
            <div class="section-header text-center">
                <span class="section-kicker">INTENT-FIRST EXPLORATION</span>
                <h2 class="section-heading">What are you trying to do?</h2>
                <p class="section-subheading">Jump directly to the right tool or workflow based on your immediate goal.</p>
            </div>

            <div class="task-grid">
                <!-- 1. Study for an exam -->
                <div class="task-card hover-lift" data-action="exam-prep">
                    <div class="task-icon-wrapper">
                        <span class="task-icon">📚</span>
                    </div>
                    <div class="task-content">
                        <h3>Study for an Exam</h3>
                        <p>Calculate days remaining, set daily study hour targets, and launch focus intervals.</p>
                        <span class="task-link-text">Start Exam Prep <span class="task-arrow">→</span></span>
                    </div>
                </div>

                <!-- 2. Plan monthly budget -->
                <div class="task-card hover-lift" data-action="student-budget">
                    <div class="task-icon-wrapper">
                        <span class="task-icon">💰</span>
                    </div>
                    <div class="task-content">
                        <h3>Plan My Monthly Budget</h3>
                        <p>Calculate living expenses, rent affordability, emergency savings, and part-time hours.</p>
                        <span class="task-link-text">Open Budget Planner <span class="task-arrow">→</span></span>
                    </div>
                </div>

                <!-- 3. Finish an assignment -->
                <div class="task-card hover-lift" data-action="assignment-workflow">
                    <div class="task-icon-wrapper">
                        <span class="task-icon">📝</span>
                    </div>
                    <div class="task-content">
                        <h3>Finish an Assignment</h3>
                        <p>Track submission deadlines, generate APA/MLA citations, and check word count.</p>
                        <span class="task-link-text">Manage Assignment <span class="task-arrow">→</span></span>
                    </div>
                </div>

                <!-- 4. Calculate my grades -->
                <div class="task-card hover-lift" data-action="calculate-grades">
                    <div class="task-icon-wrapper">
                        <span class="task-icon">🎯</span>
                    </div>
                    <div class="task-content">
                        <h3>Calculate My Grades</h3>
                        <p>Compute course semester GPA, convert CGPA to percentage, or translate GPA scales.</p>
                        <span class="task-link-text">Calculate Grades <span class="task-arrow">→</span></span>
                    </div>
                </div>

                <!-- 5. Work with a document -->
                <div class="task-card hover-lift" data-action="pdf-tools">
                    <div class="task-icon-wrapper">
                        <span class="task-icon">📄</span>
                    </div>
                    <div class="task-content">
                        <h3>Work with a Document</h3>
                        <p>Compress file sizes, merge multiple PDFs, split pages, watermark, or sign digitally.</p>
                        <span class="task-link-text">Browse PDF Tools <span class="task-arrow">→</span></span>
                    </div>
                </div>

                <!-- 6. Focus for 25 minutes -->
                <div class="task-card hover-lift" data-action="pomodoro">
                    <div class="task-icon-wrapper">
                        <span class="task-icon">⏱️</span>
                    </div>
                    <div class="task-content">
                        <h3>Focus for 25 Minutes</h3>
                        <p>Block distractions and power through your study materials with the Pomodoro timer.</p>
                        <span class="task-link-text">Start 25m Timer <span class="task-arrow">→</span></span>
                    </div>
                </div>

                <!-- 7. International student expenses -->
                <div class="task-card hover-lift" data-action="abroad-expenses">
                    <div class="task-icon-wrapper">
                        <span class="task-icon">🌍</span>
                    </div>
                    <div class="task-content">
                        <h3>Study Abroad Expenses</h3>
                        <p>Estimate international tuition, rent, grocery costs, and part-time visa work limits.</p>
                        <span class="task-link-text">Calculate Abroad Costs <span class="task-arrow">→</span></span>
                    </div>
                </div>
            </div>
        </section>
    `;

    container.querySelectorAll('.task-card').forEach(card => {
        card.addEventListener('click', () => {
            const action = card.getAttribute('data-action');
            Analytics.event(AnalyticsEvents.STUDENTOS_ACTION_CLICKED, { task_action: action });

            switch (action) {
                case 'exam-prep':
                    const studySec = document.getElementById('study-academic');
                    if (studySec) studySec.scrollIntoView({ behavior: 'smooth' });
                    break;
                case 'student-budget':
                    const moneySec = document.getElementById('student-money');
                    if (moneySec) moneySec.scrollIntoView({ behavior: 'smooth' });
                    break;
                case 'assignment-workflow':
                    const planSec = document.getElementById('plan-semester');
                    if (planSec) planSec.scrollIntoView({ behavior: 'smooth' });
                    break;
                case 'calculate-grades':
                    navigate('/tools/gpa-calculator');
                    break;
                case 'pdf-tools':
                    navigate('/pdf-tools');
                    break;
                case 'pomodoro':
                    navigate('/tools/pomodoro-timer');
                    break;
                case 'abroad-expenses':
                    navigate('/international-student-tools');
                    break;
            }
        });
    });
};
