/**
 * ShareSection.js
 * Unobtrusive Social & Citation Share Component
 * Uses Web Share API when supported with seamless 1-click clipboard copy fallback.
 */

import { Analytics, AnalyticsEvents } from '../../analytics/analytics.js';

export const renderShareSection = (options = {}) => {
    const {
        title = document.title,
        text = 'Check out this free tool and guide on Student Utility Hub:',
        url = window.location.href,
        variant = 'standard' // 'standard' | 'compact'
    } = options;

    const wrapper = document.createElement('div');
    wrapper.className = `share-section-container share-variant-${variant}`;
    wrapper.style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 1rem;
        background: var(--surface-elevated);
        border: 1px solid var(--tool-card-border);
        border-radius: var(--radius-lg);
        padding: ${variant === 'compact' ? '0.75rem 1rem' : '1.25rem 1.5rem'};
        margin: 1.5rem 0;
    `;

    const infoBlock = `
        <div style="display: flex; align-items: center; gap: 0.75rem;">
            <span style="font-size: 1.4rem;">🔗</span>
            <div>
                <strong style="color: var(--text-primary); font-size: 0.95rem; display: block;">Found this resource useful?</strong>
                <span style="color: var(--text-secondary); font-size: 0.82rem;">Share with classmates, colleagues, or link it in study guides.</span>
            </div>
        </div>
    `;

    const actionsBlock = `
        <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
            <button id="nativeShareBtn" class="secondary-btn" style="padding: 0.5rem 0.9rem; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 0.4rem; cursor: pointer; border-radius: var(--radius-md);">
                <span>📤</span> Share
            </button>
            <button id="copyLinkBtn" class="primary-btn" style="padding: 0.5rem 0.9rem; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 0.4rem; cursor: pointer; border-radius: var(--radius-md);">
                <span id="copyIcon">📋</span> <span id="copyText">Copy Link</span>
            </button>
        </div>
    `;

    wrapper.innerHTML = `${infoBlock}${actionsBlock}`;

    // Event Handlers
    const nativeBtn = wrapper.querySelector('#nativeShareBtn');
    const copyBtn = wrapper.querySelector('#copyLinkBtn');
    const copyText = wrapper.querySelector('#copyText');
    const copyIcon = wrapper.querySelector('#copyIcon');

    // Hide native share button if Web Share API is not supported on the browser
    if (typeof navigator === 'undefined' || !navigator.share) {
        nativeBtn.style.display = 'none';
    } else {
        nativeBtn.addEventListener('click', async () => {
            try {
                await navigator.share({
                    title: title,
                    text: text,
                    url: url
                });
                Analytics.event(AnalyticsEvents.SHARE, { method: 'web_share_api', url });
            } catch (err) {
                // User dismissed or aborted share dialog - no action needed
            }
        });
    }

    copyBtn.addEventListener('click', async () => {
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(url);
            } else {
                // Fallback for older legacy browsers
                const textArea = document.createElement('textarea');
                textArea.value = url;
                textArea.style.position = 'fixed';
                textArea.style.opacity = '0';
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
            }

            copyText.textContent = 'Copied!';
            copyIcon.textContent = '✅';
            copyBtn.style.background = 'var(--success-color, #10b981)';

            Analytics.event(AnalyticsEvents.SHARE, { method: 'copy_clipboard', url });

            setTimeout(() => {
                copyText.textContent = 'Copy Link';
                copyIcon.textContent = '📋';
                copyBtn.style.background = '';
            }, 2500);
        } catch (err) {
            console.error('Failed to copy link:', err);
        }
    });

    return wrapper;
};
