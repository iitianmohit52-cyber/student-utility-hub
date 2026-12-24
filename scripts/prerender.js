/**
 * scripts/prerender.js
 * Fast, deterministic Static HTML Pre-renderer for Student Utility Hub.
 *
 * Runs right after `vite build` and generates real standalone HTML files
 * inside `dist/<route>/index.html` for EVERY route so Googlebot & AdSense
 * (Mediapartners-Google) immediately receive full, unique, semantic HTML
 * content WITHOUT needing to execute heavy SPA JavaScript.
 *
 * Client-side JS still hydrates seamlessly on DOMContentLoaded so every
 * interactive tool works identically for human users.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { tools, categories } from '../src/tools/toolRegistry.js';
import { articles } from '../src/tools/articleRegistry.js';
import { getToolSEOContent } from '../src/data/toolSEOContent.js';
import { LegalConfig } from '../src/config/legalConfig.js';
import { SITE_URL } from '../src/config.js';
import {
    isToolIndexable,
    isGuideIndexable,
    isCategoryIndexable
} from '../src/config/siteFocus.js';
import { getUniversityFormulaGuides } from '../src/data/universityCgpaData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run `vite build` before scripts/prerender.js');
}

const baseTemplate = fs.readFileSync(templatePath, 'utf8');

function escapeHtml(str = '') {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function writeRouteHTML(routePath, { title, description, robots = 'index, follow', canonicalPath, mainHTML, jsonLdObjects = [] }) {
    const cleanCanonicalPath = canonicalPath === '/' ? '' : canonicalPath.replace(/\/+$/, '');
    const canonicalUrl = `${SITE_URL}${cleanCanonicalPath}`;

    let html = baseTemplate;

    // 1. Replace <title>
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);

    // 2. Replace meta description
    html = html.replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="description" content="${escapeHtml(description)}">`
    );

    // 3. Replace robots meta
    if (/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i.test(html)) {
        html = html.replace(
            /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
            `<meta name="robots" content="${robots}">`
        );
    } else {
        html = html.replace('</head>', `    <meta name="robots" content="${robots}">\n</head>`);
    }

    // 4. Replace canonical
    html = html.replace(
        /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
        `<link rel="canonical" href="${canonicalUrl}">`
    );

    // 5. Update Open Graph tags if present
    html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${escapeHtml(title)}">`);
    html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${escapeHtml(description)}">`);
    html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${canonicalUrl}">`);

    // 6. Update / inject page-specific JSON-LD schemas (avoid touching unrelated base markup)
    if (jsonLdObjects.length > 0) {
        const schemaTags = jsonLdObjects
            .map(obj => `<script type="application/ld+json" data-prerender="true">${JSON.stringify(obj)}</script>`)
            .join('\n    ');
        html = html.replace('</head>', `    ${schemaTags}\n</head>`);
    }

    // 7. Replace contents inside <main id="router-view"> ... </main>
    const mainStartRegex = /<main\s+id="router-view"[^>]*>/i;
    const startMatch = mainStartRegex.exec(html);
    if (startMatch) {
        const contentStart = startMatch.index + startMatch[0].length;
        const closingIdx = html.indexOf('</main>', contentStart);
        if (closingIdx !== -1) {
            html = html.slice(0, contentStart) + `\n${mainHTML}\n` + html.slice(closingIdx);
        }
    }

    // 8. Write to disk
    const outFile = routePath === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, routePath.replace(/^\/+/, ''), 'index.html');

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html, 'utf8');
}

function buildAuthorBox() {
    return `
    <section style="margin-top:2.5rem; padding:1.25rem; background:var(--surface-elevated); border:1px solid var(--tool-card-border); border-radius:var(--radius-md);">
        <h3 style="margin:0 0 0.4rem 0; font-size:1.05rem;">About the Creator — ${escapeHtml(LegalConfig.creatorName)}</h3>
        <p style="margin:0; font-size:0.92rem; color:var(--text-secondary); line-height:1.6;">
            Student Utility Hub is independently developed and maintained by <strong>${escapeHtml(LegalConfig.creatorName)}</strong>. All core document, image, and academic tools run locally inside your browser with zero file uploads. Learn more on <a href="/about">About Us</a> or reach out via <a href="/contact">Contact</a>.
        </p>
    </section>`;
}

let generated = 0;

// 1. Prerender Tool Pages
const indexableTools = tools.filter(t => isToolIndexable(t));
for (const tool of tools) {
    const indexable = isToolIndexable(tool);
    const seo = getToolSEOContent(tool.id);
    const catName = tool.category.charAt(0).toUpperCase() + tool.category.slice(1);
    const catPath = tool.category === 'calculator' ? '/calculators' : `/${tool.category}-tools`;
    const relatedGuide = articles.find(a => a.toolId === tool.id && isGuideIndexable(a));
    const relatedTools = indexableTools.filter(t => t.category === tool.category && t.id !== tool.id).slice(0, 6);
    const canonicalPath = `/tools/${tool.slug}`;

    const stepsHTML = seo?.howToSteps?.length
        ? `<section style="margin:1.75rem 0;"><h2>How to Use ${escapeHtml(tool.name)}</h2><ol>${seo.howToSteps.map(s => `<li>${s}</li>`).join('')}</ol></section>`
        : '';

    const useCasesHTML = seo?.useCases?.length
        ? `<section style="margin:1.75rem 0;"><h2>Practical Student Use Cases</h2><ul>${seo.useCases.map(u => `<li><strong>${escapeHtml(u.title)}:</strong> ${escapeHtml(u.description)}</li>`).join('')}</ul></section>`
        : '';

    const faqs = seo?.faqs || [];
    const faqHTML = faqs.length
        ? `<section style="margin:1.75rem 0;"><h2>Frequently Asked Questions</h2>${faqs.map(f => `<details style="margin-bottom:0.75rem;"><summary><strong>${escapeHtml(f.q)}</strong></summary><p>${escapeHtml(f.a)}</p></details>`).join('')}</section>`
        : '';

    const intro = seo?.intro
        ? `<p style="font-size:1.05rem; line-height:1.75; color:var(--text-secondary);">${escapeHtml(seo.intro)}</p>`
        : `<p style="font-size:1.05rem; line-height:1.75; color:var(--text-secondary);">${escapeHtml(tool.description)} Runs locally in your web browser without uploading files to external servers.</p>`;

    const mainHTML = `
        <article class="landing-page-container tool-page-shell" style="max-width:960px; margin:0 auto; padding:2rem 1rem;">
            <nav aria-label="Breadcrumb" style="font-size:0.9rem; margin-bottom:1.25rem;">
                <a href="/">Home</a> &gt; <a href="${catPath}">${escapeHtml(catName)} Tools</a> &gt; <span>${escapeHtml(tool.name)}</span>
            </nav>
            <header style="margin-bottom:1.75rem;">
                <h1 style="font-size:2.1rem; margin:0 0 0.5rem 0;">${escapeHtml(tool.name)}</h1>
                <p style="font-size:1.05rem; color:var(--text-secondary); margin:0;">${escapeHtml(tool.description)}</p>
                <p style="font-size:0.85rem; color:var(--text-muted); margin-top:0.6rem;">Maintained by <a href="/about">${escapeHtml(LegalConfig.creatorName)}</a> · 100% Free &amp; Client-Side Processing</p>
            </header>
            <div id="liveToolContainer" class="tool-workspace-card" style="padding:1.25rem; margin-bottom:2rem;">
                <p>Loading interactive ${escapeHtml(tool.name)} workspace...</p>
            </div>
            ${relatedGuide ? `<p><strong>Step-by-Step Guide:</strong> <a href="/guides/${relatedGuide.slug}">${escapeHtml(relatedGuide.title)}</a></p>` : ''}
            <section style="margin:1.75rem 0;"><h2>About ${escapeHtml(tool.name)}</h2>${intro}</section>
            ${stepsHTML}
            ${useCasesHTML}
            ${seo?.proTip ? `<p><strong>Pro Tip:</strong> ${escapeHtml(seo.proTip)}</p>` : ''}
            ${seo?.commonMistake ? `<p><strong>Common Mistake to Avoid:</strong> ${escapeHtml(seo.commonMistake)}</p>` : ''}
            ${faqHTML}
            ${relatedTools.length ? `<section style="margin:2rem 0;"><h2>Related Student Tools</h2><ul>${relatedTools.map(rt => `<li><a href="/tools/${rt.slug}">${escapeHtml(rt.name)}</a> — ${escapeHtml(rt.description)}</li>`).join('')}</ul></section>` : ''}
            ${buildAuthorBox()}
        </article>`;

    const jsonLdObjects = [
        {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: tool.name,
            description: tool.seoDescription || tool.description,
            url: `${SITE_URL}${canonicalPath}`,
            applicationCategory: 'EducationalApplication',
            operatingSystem: 'Any (Web Browser)',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
            author: { '@type': 'Person', name: LegalConfig.creatorName, url: LegalConfig.portfolioUrl }
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
                { '@type': 'ListItem', position: 2, name: `${catName} Tools`, item: `${SITE_URL}${catPath}` },
                { '@type': 'ListItem', position: 3, name: tool.name, item: `${SITE_URL}${canonicalPath}` }
            ]
        }
    ];
    if (faqs.length) {
        jsonLdObjects.push({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(f => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a }
            }))
        });
    }

    writeRouteHTML(canonicalPath, {
        title: tool.seoTitle || `${tool.name} - Free Online Tool | Student Utility Hub`,
        description: tool.seoDescription || tool.description,
        robots: indexable ? 'index, follow' : 'noindex, follow',
        canonicalPath,
        mainHTML,
        jsonLdObjects
    });
    generated++;
}

// 2. Prerender Guides & University CGPA Pages
for (const article of articles) {
    const indexable = isGuideIndexable(article);
    const canonicalPath = `/guides/${article.slug}`;
    const relatedTool = tools.find(t => t.id === article.toolId);
    const relatedGuides = articles
        .filter(a => a.slug !== article.slug && isGuideIndexable(a) && a.category === article.category)
        .slice(0, 4);

    const stepsHTML = article.content.steps.map(s => `<li>${s}</li>`).join('');
    const examplesHTML = article.content.examples.map(ex => `<div style="margin-bottom:0.75rem;">${ex}</div>`).join('');
    const tipsHTML = article.content.tips.map(t => `<li>${t}</li>`).join('');
    const warningsHTML = article.content.warnings.map(w => `<li>${w}</li>`).join('');
    const faqsHTML = article.content.faqs.map(f => `<details style="margin-bottom:0.75rem;"><summary><strong>${escapeHtml(f.q)}</strong></summary><p>${escapeHtml(f.a)}</p></details>`).join('');

    const mainHTML = `
        <article class="article-page-container" style="max-width:920px; margin:0 auto; padding:2rem 1rem;">
            <nav aria-label="Breadcrumb" style="font-size:0.9rem; margin-bottom:1.25rem;">
                <a href="/">Home</a> &gt; <a href="/blog">Guides &amp; Blog</a> &gt; <span>${escapeHtml(article.title)}</span>
            </nav>
            <header style="margin-bottom:2rem; border-bottom:1px solid var(--tool-card-border); padding-bottom:1.5rem;">
                <h1 style="font-size:2.1rem; margin:0 0 0.75rem 0;">${escapeHtml(article.title)}</h1>
                <p style="font-size:0.9rem; color:var(--text-secondary); margin:0;">
                    Written by <a href="/about"><strong>${escapeHtml(LegalConfig.creatorName)}</strong></a> · Updated ${escapeHtml(article.lastUpdated)} · ${escapeHtml(article.readTime)}
                </p>
            </header>
            <p style="font-size:1.08rem; line-height:1.75; color:var(--text-secondary);">${escapeHtml(article.content.intro)}</p>
            ${article.extraHTML ? `<section style="margin:2rem 0;">${article.extraHTML}</section>` : ''}
            <section style="margin:2rem 0;"><h2>Step-by-Step Instructions</h2><ol style="line-height:1.8;">${stepsHTML}</ol></section>
            <section style="margin:2rem 0;"><h2>Common Mistakes to Avoid</h2><ul style="line-height:1.7;">${warningsHTML}</ul></section>
            <section style="margin:2rem 0;"><h2>Pro Tips</h2><ul style="line-height:1.7;">${tipsHTML}</ul></section>
            <section style="margin:2rem 0;"><h2>Worked Examples &amp; Scenarios</h2>${examplesHTML}</section>
            ${relatedTool ? `<section style="margin:2rem 0; padding:1.25rem; background:var(--surface-elevated); border:1px solid var(--accent-color); border-radius:var(--radius-md);"><h2>Try the Free ${escapeHtml(relatedTool.name)}</h2><p>${escapeHtml(relatedTool.description)}</p><a href="/tools/${relatedTool.slug}">Open ${escapeHtml(relatedTool.name)} →</a></section>` : ''}
            <section style="margin:2rem 0;"><h2>Frequently Asked Questions</h2>${faqsHTML}</section>
            ${article.references?.length ? `<section style="margin:2rem 0;"><h3>References</h3><ul>${article.references.map(r => `<li>${escapeHtml(r)}</li>`).join('')}</ul></section>` : ''}
            ${relatedGuides.length ? `<section style="margin:2rem 0;"><h2>Related Student Guides</h2><ul>${relatedGuides.map(g => `<li><a href="/guides/${g.slug}">${escapeHtml(g.title)}</a></li>`).join('')}</ul></section>` : ''}
            ${buildAuthorBox()}
        </article>`;

    const jsonLdObjects = [
        {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: article.summary,
            url: `${SITE_URL}${canonicalPath}`,
            dateModified: '2026-12-24',
            author: { '@type': 'Person', name: LegalConfig.creatorName, url: LegalConfig.portfolioUrl },
            publisher: { '@type': 'Organization', name: LegalConfig.siteName, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` } }
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: article.content.faqs.map(f => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a }
            }))
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
                { '@type': 'ListItem', position: 2, name: 'Guides & Blog', item: `${SITE_URL}/blog` },
                { '@type': 'ListItem', position: 3, name: article.title, item: `${SITE_URL}${canonicalPath}` }
            ]
        }
    ];

    writeRouteHTML(canonicalPath, {
        title: `${article.title} | Student Utility Hub`,
        description: article.summary,
        robots: indexable ? 'index, follow' : 'noindex, follow',
        canonicalPath,
        mainHTML,
        jsonLdObjects
    });
    generated++;
}

// 3. Prerender Category Hubs
for (const cat of categories.filter(c => c.id !== 'all')) {
    const indexable = isCategoryIndexable(cat.id);
    const catPath = cat.id === 'calculator' ? '/calculators' : `/${cat.id}-tools`;
    const catTools = (indexable ? indexableTools : tools).filter(t => t.category === cat.id);
    const catGuides = articles.filter(a => a.category === cat.id && isGuideIndexable(a));

    const mainHTML = `
        <section style="max-width:1000px; margin:0 auto; padding:2rem 1rem;">
            <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <span>${escapeHtml(cat.name)}</span></nav>
            <h1>${escapeHtml(cat.name)} — Free Browser-Based Student Utilities</h1>
            <p style="color:var(--text-secondary); line-height:1.7;">Explore free, privacy-first ${escapeHtml(cat.name.toLowerCase())} built for students by ${escapeHtml(LegalConfig.creatorName)}. Every utility runs locally inside your browser sandbox with zero file uploads.</p>
            <h2>Available Tools</h2>
            <ul>${catTools.map(t => `<li><a href="/tools/${t.slug}"><strong>${escapeHtml(t.name)}</strong></a> — ${escapeHtml(t.description)}</li>`).join('')}</ul>
            ${catGuides.length ? `<h2>Guides &amp; Formulas</h2><ul>${catGuides.map(g => `<li><a href="/guides/${g.slug}">${escapeHtml(g.title)}</a> — ${escapeHtml(g.summary)}</li>`).join('')}</ul>` : ''}
            ${buildAuthorBox()}
        </section>`;

    writeRouteHTML(catPath, {
        title: `${cat.name} - Free Online Student Tools | Student Utility Hub`,
        description: `Free browser-based ${cat.name.toLowerCase()} for students. Fast, private, zero uploads, created by ${LegalConfig.creatorName}.`,
        robots: indexable ? 'index, follow' : 'noindex, follow',
        canonicalPath: catPath,
        mainHTML
    });
    generated++;
}

// 4. Prerender Blog / Guides Hub
const indexableGuides = articles.filter(a => isGuideIndexable(a));
writeRouteHTML('/blog', {
    title: 'Student Guides, Formulas & Tutorials | Student Utility Hub',
    description: 'Practical guides on Indian university CGPA-to-percentage formulas, PDF exam document prep, study methods, and academic grading scales.',
    canonicalPath: '/blog',
    mainHTML: `
        <section style="max-width:1000px; margin:0 auto; padding:2rem 1rem;">
            <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <span>Guides &amp; Blog</span></nav>
            <h1>Student Guides, University Formulas &amp; Tutorials</h1>
            <p style="color:var(--text-secondary); line-height:1.7;">Step-by-step student guides written and maintained by <strong>${escapeHtml(LegalConfig.creatorName)}</strong> covering official Indian university CGPA formulas, PDF preparation, exam form image compression, and study productivity.</p>
            <h2>All Student Guides</h2>
            <ul>${indexableGuides.map(g => `<li><a href="/guides/${g.slug}"><strong>${escapeHtml(g.title)}</strong></a><br><span style="color:var(--text-secondary); font-size:0.92rem;">${escapeHtml(g.summary)}</span></li>`).join('')}</ul>
            ${buildAuthorBox()}
        </section>`
});
generated++;

// 5. Prerender Trust & Legal Pages
const legalPages = [
    {
        path: '/about',
        title: `About Us — ${LegalConfig.siteName}`,
        description: `Learn about Student Utility Hub, creator ${LegalConfig.creatorName}, our student-first mission, and our client-side privacy architecture.`,
        html: `
            <h1>About Student Utility Hub</h1>
            <p><strong>${escapeHtml(LegalConfig.siteName)}</strong> is an independent web platform created and maintained by <strong>${escapeHtml(LegalConfig.creatorName)}</strong> to give Indian and global students free, fast, privacy-first online utilities for academic calculations, exam form document prep, and daily study productivity.</p>
            <h2>Why I Built Student Utility Hub</h2>
            <p>Students frequently need simple tools—converting CGPA to percentage using the right university ordinance, merging assignment PDFs, compressing passport photos to exact KB limits, or tracking study sessions—without forced sign-ups, watermarks, or uploading personal marksheets to unknown servers. Every core tool here runs directly in your browser memory.</p>
            <h2>Editorial &amp; Formula Standards</h2>
            <p>University CGPA conversion formulas (SGBAU Amravati, VTU, KTU, AKTU, Mumbai University, SPPU Pune, Anna University, and CBSE) are compiled from published university circulars and verified carefully. Because universities occasionally revise regulations across admission years, every guide reminds students to verify against their official marksheet.</p>
            <h2>Contact the Creator</h2>
            <p>Creator: <strong>${escapeHtml(LegalConfig.creatorName)}</strong><br>Email: <a href="mailto:${escapeHtml(LegalConfig.contactEmail)}">${escapeHtml(LegalConfig.contactEmail)}</a><br>Portfolio: <a href="${escapeHtml(LegalConfig.portfolioUrl)}" rel="noopener noreferrer">${escapeHtml(LegalConfig.portfolioUrl)}</a></p>`
    },
    {
        path: '/contact',
        title: `Contact Us — ${LegalConfig.siteName}`,
        description: `Contact ${LegalConfig.creatorName} for feedback, university formula corrections, bug reports, or new student tool requests.`,
        html: `
            <h1>Contact Student Utility Hub</h1>
            <p>Have a university CGPA formula update, bug report, or feature request? Reach out directly to <strong>${escapeHtml(LegalConfig.creatorName)}</strong>.</p>
            <p><strong>Email:</strong> <a href="mailto:${escapeHtml(LegalConfig.contactEmail)}">${escapeHtml(LegalConfig.contactEmail)}</a></p>
            <p>We typically review feedback and formula correction requests within 2–3 business days.</p>`
    },
    {
        path: '/privacy-policy',
        title: `Privacy Policy — ${LegalConfig.siteName}`,
        description: 'Privacy Policy for Student Utility Hub explaining local browser-side processing, cookies, analytics, and advertising disclosures.',
        html: `
            <h1>Privacy Policy</h1>
            <p>Last updated: ${escapeHtml(LegalConfig.lastUpdated)}</p>
            <p>At <strong>${escapeHtml(LegalConfig.siteName)}</strong> (${escapeHtml(SITE_URL)}), core PDF, image, and calculator utilities process files locally inside your browser sandbox. Your uploaded documents and academic inputs are not stored on our servers.</p>
            <p>We may use privacy-respecting analytics (such as Google Analytics) and third-party advertising networks (such as Google AdSense) that may use cookies to serve relevant ads and measure traffic. You can manage or disable cookies through your browser settings or Google Ads Settings.</p>
            <p>Questions about privacy? Email <a href="mailto:${escapeHtml(LegalConfig.contactEmail)}">${escapeHtml(LegalConfig.contactEmail)}</a>.</p>`
    },
    {
        path: '/terms-of-service',
        title: `Terms of Service — ${LegalConfig.siteName}`,
        description: 'Terms of Service governing use of Student Utility Hub online tools and educational guides.',
        html: `
            <h1>Terms of Service</h1>
            <p>Last updated: ${escapeHtml(LegalConfig.lastUpdated)}</p>
            <p>By using <strong>${escapeHtml(LegalConfig.siteName)}</strong>, you agree to use the provided browser-based tools and guides for lawful personal, educational, and informational purposes. Tools are provided "as is" without warranties of any kind. Always verify critical academic percentages and exam form requirements against official institutional documents.</p>
            <p>Contact: <a href="mailto:${escapeHtml(LegalConfig.contactEmail)}">${escapeHtml(LegalConfig.contactEmail)}</a>.</p>`
    },
    {
        path: '/disclaimer',
        title: `Disclaimer — ${LegalConfig.siteName}`,
        description: 'Educational and accuracy disclaimer for Student Utility Hub calculators and university formula guides.',
        html: `
            <h1>Disclaimer</h1>
            <p>Last updated: ${escapeHtml(LegalConfig.lastUpdated)}</p>
            <p>All calculators, converters, and academic conversion guides on <strong>${escapeHtml(LegalConfig.siteName)}</strong> are provided for educational and informational convenience only. While formulas are compiled from official university guidelines, regulations can vary by admission year and faculty. Always confirm official percentages with your university's examination office or the reverse side of your printed grade card.</p>`
    },
    {
        path: '/international-student-tools',
        title: 'International Student Tools — GPA & Study Utilities | Student Utility Hub',
        description: 'Free utilities for international students converting 10.0 CGPA, US 4.0 GPA, UK Honours, and ECTS grading scales plus document prep tools.',
        html: `
            <h1>International Student Tools</h1>
            <p>Plan applications abroad with our free grading scale converters, academic document utilities, and citation tools — all running privately in your browser.</p>
            <ul>
                <li><a href="/tools/gpa-scale-converter">GPA Scale Converter (4.0, 10.0, UK &amp; ECTS)</a></li>
                <li><a href="/tools/cgpa-calculator">CGPA to Percentage Calculator (Indian Universities)</a></li>
                <li><a href="/tools/citation-generator">Citation Generator (APA / MLA)</a></li>
                <li><a href="/tools/pdf-merge">PDF Merger for Application Dossiers</a></li>
                <li><a href="/guides/gpa-scale-conversion-guide">International GPA &amp; Grading Scale Conversion Guide</a></li>
            </ul>`
    }
];

for (const lp of legalPages) {
    writeRouteHTML(lp.path, {
        title: lp.title,
        description: lp.description,
        canonicalPath: lp.path,
        mainHTML: `<article style="max-width:900px; margin:0 auto; padding:2rem 1rem; line-height:1.75;"><nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <span>${escapeHtml(lp.title.split('—')[0].trim())}</span></nav>${lp.html}</article>`
    });
    generated++;
}

// 6. Enrich Homepage dist/index.html with clean student-first links & university hub links
const uniGuides = getUniversityFormulaGuides();
const homeMainHTML = `
    <section class="hero-section" style="max-width:1080px; margin:0 auto; padding:2.5rem 1rem;">
        <h1>Student Utility Hub — Free Tools &amp; Guides Built for Students</h1>
        <p style="font-size:1.1rem; color:var(--text-secondary); line-height:1.7;">
            Convert CGPA to percentage using verified Indian university formulas, prepare exam-form photos and PDFs privately in your browser, calculate GPA, track study sessions with Pomodoro, and explore practical step-by-step student guides — 100% free with zero uploads.
        </p>
        <h2>Most Popular Student Tools</h2>
        <ul style="line-height:1.9;">
            ${indexableTools.slice(0, 14).map(t => `<li><a href="/tools/${t.slug}"><strong>${escapeHtml(t.name)}</strong></a> — ${escapeHtml(t.description)}</li>`).join('')}
        </ul>
        <h2>Official Indian University CGPA to Percentage Formulas</h2>
        <ul style="line-height:1.9;">
            ${uniGuides.map(u => `<li><a href="/guides/${u.slug}"><strong>${escapeHtml(u.shortName)}</strong></a> — <code>${escapeHtml(u.formulaText)}</code></li>`).join('')}
        </ul>
        <h2>Browse by Student Category</h2>
        <ul style="line-height:1.9;">
            <li><a href="/pdf-tools">PDF Tools for Assignments &amp; Forms</a></li>
            <li><a href="/image-tools">Image Tools for Exam Photo &amp; Signature Prep</a></li>
            <li><a href="/calculators">Academic &amp; Student Calculators</a></li>
            <li><a href="/student-tools">Study &amp; Productivity Tools</a></li>
            <li><a href="/text-tools">Writing &amp; Text Utilities</a></li>
            <li><a href="/blog">All Student Guides &amp; Formula Tutorials</a></li>
        </ul>
        ${buildAuthorBox()}
    </section>`;

writeRouteHTML('/', {
    title: 'Student Utility Hub — Free Student Tools, CGPA Formulas & PDF Utilities',
    description: 'Free privacy-first browser tools for Indian students: verified university CGPA-to-percentage calculators, PDF merger/compressor, exam photo resizer, GPA converter, and Pomodoro timer.',
    canonicalPath: '/',
    mainHTML: homeMainHTML
});
generated++;

console.log(`✅ Prerendered ${generated} standalone static HTML pages into dist/`);
console.log(`   - Indexable core tools: ${indexableTools.length} (${tools.length - indexableTools.length} non-core tools marked noindex, follow)`);
console.log(`   - Indexable guides: ${indexableGuides.length} (including ${uniGuides.length} Indian University CGPA formula guides)`);
