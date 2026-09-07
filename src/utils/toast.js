/**
 * toast.js
 * Accessible, lightweight, zero-dependency toast notification system.
 * Uses aria-live regions and CSS transitions for micro-interactions.
 * Safe in browser, SSR, and JSDOM test environments.
 */

let toastContainer = null;

function ensureToastContainer() {
    if (typeof document === 'undefined') return null;

    if (!toastContainer || !document.body.contains(toastContainer)) {
        toastContainer = document.getElementById('globalToastContainer');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'globalToastContainer';
            toastContainer.className = 'global-toast-container';
            toastContainer.setAttribute('role', 'status');
            toastContainer.setAttribute('aria-live', 'polite');
            toastContainer.setAttribute('aria-atomic', 'true');
            document.body.appendChild(toastContainer);
        }
    }
    return toastContainer;
}

export const toast = {
    show(message, type = 'info', duration = 3000) {
        if (typeof document === 'undefined') return;

        const container = ensureToastContainer();
        if (!container) return;

        const toastItem = document.createElement('div');
        toastItem.className = `toast-item toast-${type} toast-enter`;

        const iconMap = {
            success: '✓',
            error: '⚠️',
            info: 'ℹ️'
        };
        const icon = iconMap[type] || 'ℹ️';

        toastItem.innerHTML = `
            <span class="toast-icon" aria-hidden="true">${icon}</span>
            <span class="toast-message">${escapeHtml(message)}</span>
            <button type="button" class="toast-close-btn" aria-label="Close notification">&times;</button>
        `;

        const removeToast = () => {
            if (toastItem.classList.contains('toast-exit')) return;
            toastItem.classList.remove('toast-enter');
            toastItem.classList.add('toast-exit');
            setTimeout(() => {
                if (toastItem.parentNode) {
                    toastItem.parentNode.removeChild(toastItem);
                }
            }, 250);
        };

        const closeBtn = toastItem.querySelector('.toast-close-btn');
        if (closeBtn) {
            closeBtn.onclick = (e) => {
                e.stopPropagation();
                removeToast();
            };
        }

        container.appendChild(toastItem);

        // Micro-transition into view
        if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
            window.requestAnimationFrame(() => {
                toastItem.classList.remove('toast-enter');
                toastItem.classList.add('toast-visible');
            });
        } else {
            toastItem.classList.remove('toast-enter');
            toastItem.classList.add('toast-visible');
        }

        // Auto dismiss timer
        if (duration > 0) {
            setTimeout(removeToast, duration);
        }

        return toastItem;
    },

    success(message, duration = 3000) {
        return this.show(message, 'success', duration);
    },

    error(message, duration = 4000) {
        return this.show(message, 'error', duration);
    },

    info(message, duration = 3000) {
        return this.show(message, 'info', duration);
    }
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
