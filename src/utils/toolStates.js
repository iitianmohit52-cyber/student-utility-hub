/**
 * toolStates.js
 * Standardized status indicators and honest metric displays for interactive tools.
 */

export const ToolProcessingStates = {
    IDLE: 'idle',
    INPUT_SELECTED: 'input_selected',
    PROCESSING: 'processing',
    SUCCESS: 'success',
    ERROR: 'error'
};

export const createStatusIndicator = (container) => {
    let statusEl = container.querySelector('.tool-status-indicator');
    if (!statusEl) {
        statusEl = document.createElement('div');
        statusEl.className = 'tool-status-indicator';
        statusEl.setAttribute('role', 'status');
        statusEl.setAttribute('aria-live', 'polite');
        container.prepend(statusEl);
    }

    return {
        setIdle() {
            statusEl.style.display = 'none';
            statusEl.className = 'tool-status-indicator status-idle';
            statusEl.innerHTML = '';
        },
        setInputSelected(filename = '', sizeText = '') {
            statusEl.style.display = 'flex';
            statusEl.className = 'tool-status-indicator status-selected';
            statusEl.innerHTML = `
                <span class="status-icon">📁</span>
                <span class="status-text">${escapeHtml(filename)} ${sizeText ? `(${sizeText})` : ''}</span>
            `;
        },
        setProcessing(message = 'Processing...') {
            statusEl.style.display = 'flex';
            statusEl.className = 'tool-status-indicator status-processing';
            statusEl.innerHTML = `
                <span class="processing-spinner" aria-hidden="true"></span>
                <span class="status-text">${escapeHtml(message)}</span>
            `;
        },
        setSuccess(message = 'Complete', stats = null) {
            statusEl.style.display = 'flex';
            statusEl.className = 'tool-status-indicator status-success';
            let statsHtml = '';
            if (stats && stats.originalSize && stats.resultSize) {
                const savedPercent = stats.savedPercent !== undefined ? ` (Saved ${stats.savedPercent}%)` : '';
                statsHtml = `<div class="status-metrics" style="font-size: 0.82rem; color: var(--text-secondary); margin-top: 0.2rem;"><small>Original: ${stats.originalSize} &rarr; Result: ${stats.resultSize}${savedPercent}</small></div>`;
            }
            statusEl.innerHTML = `
                <span class="status-icon" style="color: var(--success-color); font-weight: bold;">✓</span>
                <div>
                    <span class="status-text" style="font-weight: 600; color: var(--text-primary);">${escapeHtml(message)}</span>
                    ${statsHtml}
                </div>
            `;
        },
        setError(message = 'Operation failed') {
            statusEl.style.display = 'flex';
            statusEl.className = 'tool-status-indicator status-error';
            statusEl.innerHTML = `
                <span class="status-icon" style="color: var(--danger-color);">⚠️</span>
                <span class="status-text" style="color: var(--danger-color); font-weight: 500;">${escapeHtml(message)}</span>
            `;
        }
    };
};

function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, (m) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[m]));
}
