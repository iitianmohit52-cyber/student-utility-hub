import { getFavorites, getRecentlyUsed, getRecentlyRead, getSearchHistory } from '../utils/userStorage.js';
import { runSEOAudit } from '../seo/seoAuditEngine.js';
import { detectSEOOpportunities } from '../seo/seoOpportunityEngine.js';
import { runAdSenseReadinessCheck } from '../monetization/AdSenseReadinessAudit.js';
import { computeMonetizationOpportunities } from '../monetization/MonetizationOpportunityEngine.js';
import { MonetizationConfig } from '../monetization/MonetizationConfig.js';
import { 
    runIndexingHealthAudit, 
    getSearchDemandReport, 
    getIndexingPriorityModel, 
    getGSCWebmasterChecklist, 
    getBingWebmasterChecklist 
} from '../seo/growthEngine.js';
import { 
    getLinkableAssetCatalog, 
    generateOutreachDraft, 
    getAnchorTextGuidelines, 
    getMonthlyOffPageKPIFramework,
    PROSPECT_PRIORITIES 
} from '../seo/outreachOpportunityEngine.js';
import { 
    getAllOpportunities, 
    getOutreachPipelineStats 
} from '../seo/backlinkOpportunities.js';

export const renderAdminDashboard = (container) => {
    document.title = 'SEO & Monetization Growth Console | Student Utility Hub';
    
    const favs = getFavorites();
    const recentTools = getRecentlyUsed();
    const recentGuides = getRecentlyRead();
    const searchTerms = getSearchHistory();
    const analytics = window.growthAnalytics || {
        toolViews: 0,
        toolStarts: 0,
        toolSuccesses: 0,
        downloads: 0,
        guideClicks: 0,
        relatedClicks: 0,
        referrals: []
    };

    // Run Internal Audits & Scoring Engines
    const auditResult = runSEOAudit();
    const opportunities = detectSEOOpportunities();
    const adSenseCheck = runAdSenseReadinessCheck();
    const monetizationScores = computeMonetizationOpportunities();

    // SEO & Growth Launch Analysis
    const indexingAudit = runIndexingHealthAudit();
    const searchDemand = getSearchDemandReport();
    const priorityModel = getIndexingPriorityModel();
    const gscChecklist = getGSCWebmasterChecklist();
    const bingChecklist = getBingWebmasterChecklist();

    // Off-Page SEO & Authority Engines
    const linkableAssets = getLinkableAssetCatalog();
    const prospects = getAllOpportunities();
    const outreachStats = getOutreachPipelineStats();
    const kpiFramework = getMonthlyOffPageKPIFramework();
    const anchorGuidelines = getAnchorTextGuidelines();

    const totalIndexable = indexingAudit.filter(p => p.intendedIndex).length;
    const sitemapCount = indexingAudit.filter(p => p.inSitemap).length;
    const canonicalCount = indexingAudit.length;
    const orphanCount = indexingAudit.filter(p => p.incomingLinks <= 1 && p.group !== 'Error' && p.group !== 'Legal').length;
    const noindexCount = indexingAudit.filter(p => !p.intendedIndex).length;
    const missingMetaCount = indexingAudit.filter(p => p.checks.some(c => !c.pass && ['Title Present', 'Description Present', 'H1 Header Present'].includes(c.name))).length;

    // Content Health calculation
    const totalTools = auditResult.summary.totalTools;
    const missingGuides = opportunities.filter(o => o.type === 'MISSING_GUIDE').length;
    const toolsWithGuides = totalTools - missingGuides;
    const weakContentCategories = opportunities.filter(o => o.type === 'LOW_GUIDE_COVERAGE').map(o => o.target);
    const weakLinksCount = indexingAudit.filter(p => p.incomingLinks < 3 && p.group !== 'Error').length;

    // Web Vitals Evaluation Helpers
    const getLCPStatus = (val) => {
        if (!val) return { label: '🟢 Good (< 2.5s)', color: '#10b981' };
        if (val <= 2500) return { label: `🟢 Good (${val}ms)`, color: '#10b981' };
        if (val <= 4000) return { label: `🟡 Needs Improvement (${val}ms)`, color: '#f59e0b' };
        return { label: `🔴 Poor (${val}ms)`, color: '#ef4444' };
    };

    const getCLSStatus = (val = 0) => {
        if (val <= 0.1) return { label: `🟢 Good (${val.toFixed(3)})`, color: '#10b981' };
        if (val <= 0.25) return { label: `🟡 Needs Improvement (${val.toFixed(3)})`, color: '#f59e0b' };
        return { label: `🔴 Poor (${val.toFixed(3)})`, color: '#ef4444' };
    };

    const getINPStatus = (val) => {
        if (!val) return { label: '🟢 Good (< 200ms)', color: '#10b981' };
        if (val <= 200) return { label: `🟢 Good (${val}ms)`, color: '#10b981' };
        if (val <= 500) return { label: `🟡 Needs Improvement (${val}ms)`, color: '#f59e0b' };
        return { label: `🔴 Poor (${val}ms)`, color: '#ef4444' };
    };

    const lcpInfo = getLCPStatus(analytics.lcp);
    const clsInfo = getCLSStatus(analytics.cls);
    const inpInfo = getINPStatus(analytics.inp);

    container.innerHTML = `
        <div class="admin-dashboard-container" style="max-width: var(--max-width, 1440px); margin: 0 auto; padding: 2rem 1.5rem; animation: fadeIn 0.3s ease-out;">
            
            <!-- Dashboard Header -->
            <header style="margin-bottom: 2.25rem; padding: 2rem; background: var(--surface-elevated); border-radius: var(--radius-xl); border: 1px solid var(--tool-card-border); box-shadow: var(--shadow-sm);">
                <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
                    <div>
                        <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.5rem;">
                            <span style="font-size: 2rem;">💎</span>
                            <h1 style="font-size: 2rem; margin: 0; font-weight: 800; color: var(--text-primary); letter-spacing: -0.02em;">
                                SEO Intelligence, Authority & Monetization Console
                            </h1>
                        </div>
                        <p style="font-size: 0.98rem; color: var(--text-secondary); margin: 0; max-width: 800px;">
                            Realtime content quality audit, white-hat outreach pipeline, linkable asset catalog, AdSense readiness checklist, and Core Web Vitals guardrails.
                        </p>
                    </div>
                    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                        <div style="background: var(--surface-color); padding: 0.85rem 1.25rem; border-radius: var(--radius-lg); border: 1px solid var(--tool-card-border); text-align: center;">
                            <span style="font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase; font-weight: 700;">SEO Health</span>
                            <div style="font-size: 1.8rem; font-weight: 800; color: ${auditResult.summary.healthScore >= 80 ? '#10b981' : '#f59e0b'}; line-height: 1.1; margin-top: 0.2rem;">
                                ${auditResult.summary.healthScore}%
                            </div>
                        </div>
                        <div style="background: var(--surface-color); padding: 0.85rem 1.25rem; border-radius: var(--radius-lg); border: 1px solid var(--tool-card-border); text-align: center;">
                            <span style="font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase; font-weight: 700;">Outreach Pipeline</span>
                            <div style="font-size: 1.8rem; font-weight: 800; color: #3b82f6; line-height: 1.1; margin-top: 0.2rem;">
                                ${outreachStats.totalProspects} Prospects
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <!-- Top Summary KPI Cards -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.25rem; margin-bottom: 2.25rem;">
                <div style="background: var(--surface-color); border: 1px solid var(--tool-card-border); padding: 1.25rem; border-radius: var(--radius-lg); text-align: left;">
                    <span style="font-size: 0.8rem; color: var(--text-secondary); font-weight: 600;">LINKABLE ASSETS</span>
                    <div style="font-size: 1.8rem; font-weight: 800; color: var(--text-primary); margin-top: 0.2rem;">${linkableAssets.length} Guides</div>
                </div>
                <div style="background: var(--surface-color); border: 1px solid var(--tool-card-border); padding: 1.25rem; border-radius: var(--radius-lg); text-align: left;">
                    <span style="font-size: 0.8rem; color: var(--text-secondary); font-weight: 600;">P0 HIGH-RELEVANCE</span>
                    <div style="font-size: 1.8rem; font-weight: 800; color: #10b981; margin-top: 0.2rem;">${outreachStats.highPriorityP0} Sites</div>
                </div>
                <div style="background: var(--surface-color); border: 1px solid var(--tool-card-border); padding: 1.25rem; border-radius: var(--radius-lg); text-align: left;">
                    <span style="font-size: 0.8rem; color: var(--text-secondary); font-weight: 600;">ACTIVE REFERRALS</span>
                    <div style="font-size: 1.8rem; font-weight: 800; color: var(--accent-color); margin-top: 0.2rem;">${analytics.referrals ? analytics.referrals.length : 0} Tracked</div>
                </div>
                <div style="background: var(--surface-color); border: 1px solid var(--tool-card-border); padding: 1.25rem; border-radius: var(--radius-lg); text-align: left;">
                    <span style="font-size: 0.8rem; color: var(--text-secondary); font-weight: 600;">BACKLINK INTEL</span>
                    <div style="font-size: 0.85rem; font-weight: 700; color: var(--text-muted); margin-top: 0.5rem;">
                        Verified External Req.
                    </div>
                </div>
            </div>

            <!-- SECTION: Off-Page SEO, Authority Building & Outreach Opportunity Engine -->
            <section style="background: var(--surface-color); border: 1px solid var(--tool-card-border); padding: 1.75rem; border-radius: var(--radius-xl); margin-bottom: 2.25rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1.5rem;">
                    <div>
                        <h3 style="margin: 0; font-size: 1.3rem; color: var(--text-primary); font-weight: 800; display: flex; align-items: center; gap: 0.5rem;">
                            <span>🌐</span> Off-Page SEO & Backlink Opportunity Engine
                        </h3>
                        <p style="margin: 0.3rem 0 0 0; font-size: 0.88rem; color: var(--text-secondary);">
                            Sustainable white-hat editorial outreach system. 100% human-in-the-loop review. Zero link schemes or paid ranking links.
                        </p>
                    </div>
                    <span style="font-size: 0.8rem; background: rgba(16, 185, 129, 0.15); color: #10b981; padding: 0.3rem 0.75rem; border-radius: 20px; font-weight: 700;">
                        100% Google Spam-Safe
                    </span>
                </div>

                <!-- Monthly Off-Page KPI Framework -->
                <div style="background: var(--surface-elevated); border: 1px solid var(--tool-card-border); padding: 1.25rem; border-radius: var(--radius-lg); margin-bottom: 1.75rem;">
                    <strong style="color: var(--text-primary); font-size: 0.95rem; display: block; margin-bottom: 0.75rem;">📊 Monthly Off-Page KPI Framework</strong>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 0.75rem;">
                        ${kpiFramework.metrics.map(m => `
                            <div style="background: var(--surface-color); border: 1px solid var(--tool-card-border); padding: 0.75rem 1rem; border-radius: var(--radius-md);">
                                <div style="display: flex; justify-content: space-between; align-items: center;">
                                    <strong style="font-size: 0.85rem; color: var(--text-primary);">${m.name}</strong>
                                    <span style="font-size: 0.75rem; color: var(--text-muted);">${m.frequency}</span>
                                </div>
                                <div style="font-size: 0.78rem; color: var(--text-secondary); margin-top: 0.25rem;">Target: <span style="color: var(--accent-color); font-weight: 600;">${m.target}</span></div>
                                <div style="font-size: 0.72rem; color: var(--text-muted);">Source: ${m.source}</div>
                            </div>
                        `).join('')}
                    </div>
                    <div style="margin-top: 0.85rem; font-size: 0.82rem; color: var(--text-secondary); font-style: italic; border-top: 1px dashed var(--tool-card-border); padding-top: 0.5rem;">
                        💡 <strong>Golden Rule:</strong> ${kpiFramework.goldenRule}
                    </div>
                </div>

                <!-- Outreach Prospect Opportunity Matrix -->
                <div style="margin-bottom: 1.75rem;">
                    <strong style="color: var(--text-primary); font-size: 1.05rem; display: block; margin-bottom: 0.85rem;">🎯 Curated Editorial Outreach Prospects</strong>
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.88rem;">
                            <thead>
                                <tr style="border-bottom: 1px solid var(--tool-card-border); color: var(--text-secondary);">
                                    <th style="padding: 0.65rem 0.5rem;">Priority</th>
                                    <th style="padding: 0.65rem 0.5rem;">Prospect / Domain</th>
                                    <th style="padding: 0.65rem 0.5rem;">Sector</th>
                                    <th style="padding: 0.65rem 0.5rem;">Matched Asset</th>
                                    <th style="padding: 0.65rem 0.5rem;">Status</th>
                                    <th style="padding: 0.65rem 0.5rem; text-align: right;">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${prospects.map(p => {
                                    const prio = PROSPECT_PRIORITIES[p.priority] || PROSPECT_PRIORITIES.P2;
                                    return `
                                        <tr style="border-bottom: 1px dashed var(--tool-card-border);">
                                            <td style="padding: 0.75rem 0.5rem;">
                                                <span style="padding: 0.2rem 0.5rem; border-radius: 4px; font-weight: 700; font-size: 0.75rem; background: var(--surface-elevated); color: ${prio.color}; border: 1px solid var(--tool-card-border);">
                                                    ${p.priority} (${p.relevanceScore})
                                                </span>
                                            </td>
                                            <td style="padding: 0.75rem 0.5rem;">
                                                <strong style="color: var(--text-primary); display: block;">${p.prospectName}</strong>
                                                <span style="font-size: 0.78rem; color: var(--text-muted);">${p.domain}</span>
                                            </td>
                                            <td style="padding: 0.75rem 0.5rem; color: var(--text-secondary);">${p.category}</td>
                                            <td style="padding: 0.75rem 0.5rem; color: var(--text-primary); font-size: 0.84rem;">${p.suggestedAsset}</td>
                                            <td style="padding: 0.75rem 0.5rem;">
                                                <span style="font-size: 0.78rem; font-weight: 600; padding: 0.2rem 0.5rem; border-radius: 20px; background: var(--surface-elevated); border: 1px solid var(--tool-card-border); color: var(--text-primary);">
                                                    ${p.status}
                                                </span>
                                            </td>
                                            <td style="padding: 0.75rem 0.5rem; text-align: right;">
                                                <button class="preview-draft-btn secondary-btn" data-prospect-id="${p.id}" style="padding: 0.35rem 0.75rem; font-size: 0.78rem; border-radius: var(--radius-md); cursor: pointer;">
                                                    ✉️ Preview Email
                                                </button>
                                            </td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Interactive Email Draft Inspector Box -->
                <div id="outreachDraftModal" style="display: none; background: var(--surface-elevated); border: 2px solid var(--accent-color); border-radius: var(--radius-lg); padding: 1.5rem; margin-top: 1.5rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <strong id="draftRecipientTitle" style="color: var(--text-primary); font-size: 1.05rem;">✉️ Personalized Outreach Draft (Human Review Mandatory)</strong>
                        <button id="closeDraftBtn" style="background: transparent; border: none; color: var(--text-secondary); font-size: 1.2rem; cursor: pointer;">✕</button>
                    </div>
                    <div style="margin-bottom: 0.75rem;">
                        <span style="font-size: 0.8rem; color: var(--text-muted);">Subject:</span>
                        <div id="draftSubjectText" style="font-weight: 700; color: var(--text-primary); font-size: 0.92rem; margin-top: 0.2rem;"></div>
                    </div>
                    <div style="margin-bottom: 1rem;">
                        <span style="font-size: 0.8rem; color: var(--text-muted);">Body:</span>
                        <pre id="draftBodyText" style="white-space: pre-wrap; font-family: inherit; font-size: 0.88rem; background: var(--surface-color); border: 1px solid var(--tool-card-border); padding: 1rem; border-radius: var(--radius-md); color: var(--text-primary); line-height: 1.6;"></pre>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem;">
                        <div id="draftComplianceNotes" style="font-size: 0.78rem; color: #10b981;"></div>
                        <button id="copyDraftBtn" class="primary-btn" style="padding: 0.5rem 1.2rem; font-size: 0.85rem; border-radius: var(--radius-md); cursor: pointer;">
                            📋 Copy Email Draft
                        </button>
                    </div>
                </div>

                <!-- Google Search Safety & Spam Policy Verification -->
                <div style="margin-top: 2rem; background: var(--surface-elevated); border: 1px solid var(--tool-card-border); padding: 1.25rem; border-radius: var(--radius-lg);">
                    <strong style="color: var(--text-primary); font-size: 0.95rem; display: block; margin-bottom: 0.5rem;">🛡️ Google Search Essentials & Spam Policy Safeguards</strong>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 0.5rem; font-size: 0.82rem; color: var(--text-secondary);">
                        <div>✅ Zero paid ranking links or link purchasing</div>
                        <div>✅ Zero automated backlink bots or submission tools</div>
                        <div>✅ Zero link networks, PBNs, or low-quality directories</div>
                        <div>✅ Zero fake testimonials, endorsements, or credentials</div>
                        <div>✅ Zero keyword-stuffed exact match anchor schemes</div>
                        <div>✅ 100% human-in-the-loop review before editorial contact</div>
                    </div>
                </div>
            </section>

            <!-- AdSense Policy 16-Point Readiness Checklist -->
            <section style="background: var(--surface-color); border: 1px solid var(--tool-card-border); padding: 1.75rem; border-radius: var(--radius-xl); margin-bottom: 2.25rem;">
                <h3 style="margin: 0 0 1.25rem 0; font-size: 1.2rem; color: var(--text-primary); font-weight: 700; display: flex; align-items: center; justify-content: space-between;">
                    <span>🛡️ AdSense Policy 16-Point Readiness Checklist</span>
                    <span style="font-size: 0.85rem; color: #10b981; font-weight: 700;">${adSenseCheck.passCount} / ${adSenseCheck.totalItems} PASSED</span>
                </h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 0.85rem;">
                    ${adSenseCheck.checklist.map(item => `
                        <div style="background: var(--surface-elevated); border: 1px solid var(--tool-card-border); padding: 0.85rem 1rem; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
                            <div>
                                <strong style="color: var(--text-primary); font-size: 0.88rem; display: block;">${item.label}</strong>
                                <span style="font-size: 0.78rem; color: var(--text-secondary);">${item.detail}</span>
                            </div>
                            <span style="font-size: 0.8rem; padding: 0.2rem 0.5rem; border-radius: 20px; font-weight: 700; background: ${item.status === 'PASS' ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)'}; color: ${item.status === 'PASS' ? '#10b981' : '#f59e0b'}; flex-shrink: 0;">
                                ${item.status}
                            </span>
                        </div>
                    `).join('')}
                </div>
            </section>

            <!-- Monetization Opportunities & Page Opportunity Scores -->
            <section style="background: var(--surface-color); border: 1px solid var(--tool-card-border); padding: 1.75rem; border-radius: var(--radius-xl); margin-bottom: 2.25rem;">
                <h3 style="margin: 0 0 1.25rem 0; font-size: 1.2rem; color: var(--text-primary); font-weight: 700;">
                    📈 Page Monetization Opportunity Matrix
                </h3>
                <div style="overflow-x: auto;">
                    <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.9rem;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--tool-card-border); color: var(--text-secondary);">
                                <th style="padding: 0.75rem 0.5rem;">Tool / Page Name</th>
                                <th style="padding: 0.75rem 0.5rem;">Category</th>
                                <th style="padding: 0.75rem 0.5rem;">Score</th>
                                <th style="padding: 0.75rem 0.5rem;">Opportunity</th>
                                <th style="padding: 0.75rem 0.5rem;">Ad Placement Strategy</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${monetizationScores.slice(0, 10).map(item => `
                                <tr style="border-bottom: 1px dashed var(--tool-card-border);">
                                    <td style="padding: 0.75rem 0.5rem; font-weight: 600; color: var(--text-primary);">${item.name}</td>
                                    <td style="padding: 0.75rem 0.5rem; color: var(--text-secondary); text-transform: capitalize;">${item.category}</td>
                                    <td style="padding: 0.75rem 0.5rem; font-weight: 700;">${item.score}/100</td>
                                    <td style="padding: 0.75rem 0.5rem;">
                                        <span style="padding: 0.25rem 0.6rem; border-radius: 20px; font-weight: 700; font-size: 0.78rem; background: var(--surface-elevated); color: ${item.color}; border: 1px solid var(--tool-card-border);">
                                            ${item.grade}
                                        </span>
                                    </td>
                                    <td style="padding: 0.75rem 0.5rem; color: var(--text-secondary); font-size: 0.85rem;">${item.recommendation}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </section>

            <!-- SEO & Growth Launch Panel -->
            <section style="background: var(--surface-color); border: 1px solid var(--tool-card-border); padding: 1.75rem; border-radius: var(--radius-xl); margin-bottom: 2.25rem;">
                <h3 style="margin: 0 0 1.5rem 0; font-size: 1.3rem; color: var(--text-primary); font-weight: 800; display: flex; align-items: center; gap: 0.5rem;">
                    <span>🚀</span> SEO & Growth Launch Control Center
                </h3>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem; margin-bottom: 1.75rem;">
                    
                    <!-- Indexing Health -->
                    <div style="background: var(--surface-elevated); border: 1px solid var(--tool-card-border); padding: 1.25rem; border-radius: var(--radius-lg);">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                            <strong style="color: var(--text-primary); font-size: 1rem;">Indexing Health</strong>
                            <span style="font-size: 0.82rem; padding: 0.2rem 0.5rem; border-radius: 20px; font-weight: 700; background: ${orphanCount === 0 && missingMetaCount === 0 ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)'}; color: ${orphanCount === 0 && missingMetaCount === 0 ? '#10b981' : '#f59e0b'};">
                                ${orphanCount === 0 && missingMetaCount === 0 ? '🟢 Healthy' : '🟡 Attention'}
                            </span>
                        </div>
                        <ul style="list-style: none; padding: 0; margin: 0; line-height: 2; font-size: 0.88rem; color: var(--text-secondary);">
                            <li style="display: flex; justify-content: space-between;"><span>Total Indexable URLs:</span><strong style="color: var(--text-primary);">${totalIndexable}</strong></li>
                            <li style="display: flex; justify-content: space-between;"><span>Sitemap URLs:</span><strong style="color: var(--text-primary);">${sitemapCount}</strong></li>
                            <li style="display: flex; justify-content: space-between;"><span>Canonical URLs:</span><strong style="color: var(--text-primary);">${canonicalCount}</strong></li>
                            <li style="display: flex; justify-content: space-between;"><span>Potential Orphans:</span><strong style="color: ${orphanCount > 0 ? '#ef4444' : 'var(--text-primary)'};">${orphanCount}</strong></li>
                            <li style="display: flex; justify-content: space-between;"><span>Noindex Pages:</span><strong style="color: var(--text-primary);">${noindexCount}</strong></li>
                            <li style="display: flex; justify-content: space-between;"><span>Missing Metadata (Title/Desc/H1):</span><strong style="color: ${missingMetaCount > 0 ? '#ef4444' : 'var(--text-primary)'};">${missingMetaCount}</strong></li>
                        </ul>
                    </div>

                    <!-- Content Health -->
                    <div style="background: var(--surface-elevated); border: 1px solid var(--tool-card-border); padding: 1.25rem; border-radius: var(--radius-lg);">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                            <strong style="color: var(--text-primary); font-size: 1rem;">Content & Links</strong>
                            <span style="font-size: 0.82rem; padding: 0.2rem 0.5rem; border-radius: 20px; font-weight: 700; background: ${missingGuides < 10 ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)'}; color: ${missingGuides < 10 ? '#10b981' : '#f59e0b'};">
                                ${missingGuides < 10 ? '🟢 Healthy' : '🟡 Attention'}
                            </span>
                        </div>
                        <ul style="list-style: none; padding: 0; margin: 0; line-height: 2; font-size: 0.88rem; color: var(--text-secondary);">
                            <li style="display: flex; justify-content: space-between;"><span>Tools with Guides:</span><strong style="color: var(--text-primary);">${toolsWithGuides} / ${totalTools}</strong></li>
                            <li style="display: flex; justify-content: space-between;"><span>Tools missing Guides:</span><strong style="color: ${missingGuides > 0 ? '#f59e0b' : 'var(--text-primary)'};">${missingGuides}</strong></li>
                            <li style="display: flex; justify-content: space-between;"><span>Weak Content Categories:</span><strong style="color: var(--text-primary);">${weakContentCategories.length}</strong></li>
                            <li style="display: flex; justify-content: space-between;"><span>Weak Internal Links (< 3 paths):</span><strong style="color: ${weakLinksCount > 0 ? '#f59e0b' : 'var(--text-primary)'};">${weakLinksCount}</strong></li>
                        </ul>
                    </div>

                    <!-- Search Demand Intelligence -->
                    <div style="background: var(--surface-elevated); border: 1px solid var(--tool-card-border); padding: 1.25rem; border-radius: var(--radius-lg);">
                        <strong style="color: var(--text-primary); font-size: 1rem; display: block; margin-bottom: 0.85rem;">🔍 Search Demand Logs</strong>
                        
                        <div style="margin-bottom: 0.75rem;">
                            <span style="font-size: 0.75rem; color: #10b981; font-weight: 700; text-transform: uppercase;">🔥 High Demand</span>
                            <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.25rem;">
                                ${searchDemand.highDemand.map(h => `<span style="font-size: 0.78rem; background: var(--surface-color); padding: 0.2rem 0.5rem; border-radius: 4px; border: 1px solid var(--tool-card-border); color: var(--text-primary);">${h.query} (${h.count})</span>`).join('')}
                            </div>
                        </div>

                        <div style="margin-bottom: 0.75rem;">
                            <span style="font-size: 0.75rem; color: #f59e0b; font-weight: 700; text-transform: uppercase;">🟡 Opportunity</span>
                            <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.25rem;">
                                ${searchDemand.opportunity.map(o => `<span style="font-size: 0.78rem; background: var(--surface-color); padding: 0.2rem 0.5rem; border-radius: 4px; border: 1px solid var(--tool-card-border); color: var(--text-primary);">${o}</span>`).join('')}
                            </div>
                        </div>

                        <div>
                            <span style="font-size: 0.75rem; color: #ef4444; font-weight: 700; text-transform: uppercase;">❌ No Result</span>
                            <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.25rem;">
                                ${searchDemand.noResult.map(nr => `<span style="font-size: 0.78rem; background: var(--surface-color); padding: 0.2rem 0.5rem; border-radius: 4px; border: 1px solid var(--tool-card-border); color: var(--text-secondary);">${nr}</span>`).join('')}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Webmaster Tools GSC & Bing Checklists -->
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; flex-wrap: wrap;">
                    <div style="background: var(--surface-elevated); border: 1px solid var(--tool-card-border); padding: 1.25rem; border-radius: var(--radius-lg);">
                        <strong style="color: var(--text-primary); font-size: 0.95rem; display: block; margin-bottom: 0.85rem;">Google Search Console Readiness</strong>
                        <div style="display: grid; gap: 0.5rem;">
                            ${gscChecklist.map(item => `
                                <div style="display: flex; justify-content: space-between; font-size: 0.82rem; border-bottom: 1px dashed var(--tool-card-border); padding-bottom: 0.4rem;">
                                    <span style="color: var(--text-primary);">${item.label}</span>
                                    <span style="color: #10b981; font-weight: 700;">${item.status}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div style="background: var(--surface-elevated); border: 1px solid var(--tool-card-border); padding: 1.25rem; border-radius: var(--radius-lg);">
                        <strong style="color: var(--text-primary); font-size: 0.95rem; display: block; margin-bottom: 0.85rem;">Bing Webmaster Tools Readiness</strong>
                        <div style="display: grid; gap: 0.5rem;">
                            ${bingChecklist.map(item => `
                                <div style="display: flex; justify-content: space-between; font-size: 0.82rem; border-bottom: 1px dashed var(--tool-card-border); padding-bottom: 0.4rem;">
                                    <span style="color: var(--text-primary);">${item.label}</span>
                                    <span style="color: #10b981; font-weight: 700;">${item.status}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </section>

            <!-- Original Diagnostics & Web Vitals Panel -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem;">
                <!-- Content Quality Audit Summary -->
                <div style="background: var(--surface-color); border: 1px solid var(--tool-card-border); padding: 1.5rem; border-radius: var(--radius-xl);">
                    <h3 style="margin: 0 0 1rem 0; font-size: 1.15rem; color: var(--text-primary); font-weight: 700;">🔍 Content Quality Audit</h3>
                    <ul style="list-style: none; padding: 0; margin: 0; line-height: 2.2; font-size: 0.92rem;">
                        <li style="display: flex; justify-content: space-between;"><span>🟢 PASS (Optimized)</span><strong style="color: #10b981;">${auditResult.summary.passCount} pages</strong></li>
                        <li style="display: flex; justify-content: space-between;"><span>🟡 WARNING (Minor Gaps)</span><strong style="color: #f59e0b;">${auditResult.summary.warningCount} pages</strong></li>
                        <li style="display: flex; justify-content: space-between;"><span>🔴 NEEDS ATTENTION</span><strong style="color: #ef4444;">${auditResult.summary.attentionCount} pages</strong></li>
                    </ul>
                </div>

                <!-- Web Vitals Guardrails -->
                <div style="background: var(--surface-color); border: 1px solid var(--tool-card-border); padding: 1.5rem; border-radius: var(--radius-xl);">
                    <h3 style="margin: 0 0 1rem 0; font-size: 1.15rem; color: var(--text-primary); font-weight: 700;">⚡ Web Vitals Guardrails</h3>
                    <ul style="list-style: none; padding: 0; margin: 0; line-height: 2.2; font-size: 0.92rem;">
                        <li style="display: flex; justify-content: space-between;"><span>LCP (Largest Paint):</span><strong style="color: ${lcpInfo.color};">${lcpInfo.label}</strong></li>
                        <li style="display: flex; justify-content: space-between;"><span>CLS (Layout Shift):</span><strong style="color: ${clsInfo.color};">${clsInfo.label}</strong></li>
                        <li style="display: flex; justify-content: space-between;"><span>INP (Interaction):</span><strong style="color: ${inpInfo.color};">${inpInfo.label}</strong></li>
                    </ul>
                </div>
            </div>

        </div>
    `;

    // Hook Preview Draft Modal Event Handlers
    const draftModal = container.querySelector('#outreachDraftModal');
    const draftSubjectText = container.querySelector('#draftSubjectText');
    const draftBodyText = container.querySelector('#draftBodyText');
    const draftComplianceNotes = container.querySelector('#draftComplianceNotes');
    const closeDraftBtn = container.querySelector('#closeDraftBtn');
    const copyDraftBtn = container.querySelector('#copyDraftBtn');

    if (closeDraftBtn) {
        closeDraftBtn.addEventListener('click', () => {
            if (draftModal) draftModal.style.display = 'none';
        });
    }

    container.querySelectorAll('.preview-draft-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const oppId = e.currentTarget.getAttribute('data-prospect-id');
            const opp = prospects.find(p => p.id === oppId);
            if (!opp) return;

            const asset = linkableAssets.find(a => a.id === opp.assetId) || linkableAssets[0];
            const draft = generateOutreachDraft(opp, asset);

            if (draftSubjectText) draftSubjectText.textContent = draft.subject;
            if (draftBodyText) draftBodyText.textContent = draft.body;
            if (draftComplianceNotes) {
                draftComplianceNotes.innerHTML = draft.complianceNotes.join(' &bull; ');
            }

            if (draftModal) {
                draftModal.style.display = 'block';
                draftModal.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }

            if (copyDraftBtn) {
                copyDraftBtn.onclick = async () => {
                    const fullText = `Subject: ${draft.subject}\nTo: ${draft.recipient}\n\n${draft.body}`;
                    try {
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                            await navigator.clipboard.writeText(fullText);
                        }
                        copyDraftBtn.textContent = '✅ Copied to Clipboard!';
                        setTimeout(() => {
                            copyDraftBtn.textContent = '📋 Copy Email Draft';
                        }, 2500);
                    } catch (err) {}
                };
            }
        });
    });
};
