/**
 * Centralized Error Boundary
 */
import { Analytics, AnalyticsEvents } from '../analytics/analytics.js';
import { navigate } from '../router.js';

export const initErrorHandling = () => {
    // Catch unhandled runtime errors
    window.addEventListener('error', (event) => {
        console.error('[Global Boundary] Caught error:', {
            message: event.message,
            source: event.filename,
            lineno: event.lineno,
            colno: event.colno
        });
    });

    // Catch unhandled Promise rejections
    window.addEventListener('unhandledrejection', (event) => {
        console.error('[Global Boundary] Unhandled Promise Rejection:', event.reason);
    });
};

/**
 * Safe wrapper for async tool execution
 * @param {Function} fn 
 * @param {HTMLElement} container 
 * @param {String} toolId
 */
export const withErrorBoundary = async (fn, container, toolId = 'unknown') => {
    try {
        await fn();
        Analytics.tool(AnalyticsEvents.TOOL_SUCCESS, toolId);
    } catch (error) {
        console.error('[Tool Boundary] Execution failed:', error);
        Analytics.tool(AnalyticsEvents.TOOL_ERROR, toolId, { message: error.message });
        if (container) {
            container.innerHTML = `
                <div class="error-boundary-box" role="alert" style="padding: 2.5rem 1.5rem; text-align: center; background: var(--surface-color, #131c2e); border: 1px solid var(--danger-color, #ef4444); border-radius: var(--radius-lg, 16px); max-width: 540px; margin: 1.5rem auto;">
                    <div style="font-size: 2.75rem; margin-bottom: 0.75rem;" aria-hidden="true">⚠️</div>
                    <h3 style="font-size: 1.35rem; color: var(--text-primary, #f8fafc); margin: 0 0 0.5rem; font-weight: 700;">Something went wrong with this tool</h3>
                    <p style="color: var(--text-secondary, #94a3b8); font-size: 0.95rem; margin: 0 0 1.5rem; line-height: 1.5;">An unexpected issue occurred while running this utility. Your files and state remain safe.</p>
                    <div style="display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap;">
                        <button type="button" class="btn-primary error-retry-btn" style="padding: 0.65rem 1.5rem; font-size: 0.92rem; border-radius: var(--radius-md, 10px);">🔄 Try Again</button>
                        <button type="button" class="btn-secondary error-back-btn" style="padding: 0.65rem 1.5rem; font-size: 0.92rem; border-radius: var(--radius-md, 10px);">🏠 Back to Tools</button>
                    </div>
                </div>
            `;
            const retryBtn = container.querySelector('.error-retry-btn');
            if (retryBtn) {
                retryBtn.onclick = () => {
                    container.innerHTML = '';
                    withErrorBoundary(fn, container, toolId);
                };
            }
            const backBtn = container.querySelector('.error-back-btn');
            if (backBtn) {
                backBtn.onclick = () => {
                    if (typeof navigate === 'function') {
                        navigate('/');
                    } else {
                        window.location.href = '/';
                    }
                };
            }
        }
    }
};
