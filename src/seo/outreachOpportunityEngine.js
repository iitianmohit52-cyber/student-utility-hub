/**
 * outreachOpportunityEngine.js
 * White-Hat Off-Page SEO, Authority Building & Outreach Opportunity Engine
 * 
 * Classifies high-relevance editorial prospect websites, matches genuine linkable assets,
 * and generates personalized, non-demanding, human-in-the-loop outreach drafts.
 * Strictly adheres to Google Search Spam Policies.
 */

import { tools } from '../tools/toolRegistry.js';
import { articles } from '../tools/articleRegistry.js';
import { SITE_URL } from '../config.js';

// Outreach Categories
export const OUTREACH_CATEGORIES = {
    EDUCATION: 'EDUCATION',
    DEVELOPER: 'DEVELOPER',
    PRODUCTIVITY: 'PRODUCTIVITY',
    DOCUMENT_PDF: 'DOCUMENT/PDF',
    CREATOR_IMAGE: 'CREATOR/IMAGE'
};

// Priority Tiers (Relevance > Arbitrary DA)
export const PROSPECT_PRIORITIES = {
    P0: { label: 'P0: High Relevance & Strong Audience Match', weight: 90, color: '#10b981' },
    P1: { label: 'P1: Relevant & Useful Resource Match', weight: 70, color: '#3b82f6' },
    P2: { label: 'P2: Moderately Relevant', weight: 50, color: '#f59e0b' },
    P3: { label: 'P3: Weak Relevance', weight: 20, color: '#64748b' }
};

// Core Linkable Asset Catalog (Single source of truth)
export const getLinkableAssetCatalog = () => {
    return [
        {
            id: 'cgpa-converter',
            name: 'CGPA to Percentage Calculator & CBSE Formula Guide',
            url: `${SITE_URL}/guides/how-to-convert-cgpa-to-percentage-guide`,
            toolUrl: `${SITE_URL}/tools/cgpa-to-percentage-calculator`,
            category: OUTREACH_CATEGORIES.EDUCATION,
            audience: 'College students, university admission counseling portals, academic study blogs',
            whyReference: 'Provides standard CBSE/AICTE 9.5x multipliers, formula tables, and a free client-side calculator without registration or ads.',
            outreachAngle: 'Your article explains academic grading systems. We published a comprehensive CBSE/AICTE 9.5x formula guide and calculator that readers can use to compute their percentage instantly.'
        },
        {
            id: 'gpa-scale-guide',
            name: 'International GPA Scale Conversion Handbook (4.0, 10.0, ECTS, UK Honours)',
            url: `${SITE_URL}/guides/gpa-scale-conversion-guide`,
            toolUrl: `${SITE_URL}/tools/gpa-scale-converter`,
            category: OUTREACH_CATEGORIES.EDUCATION,
            audience: 'Study abroad advisors, international student blogs, university scholarship forums',
            whyReference: 'Standardized mapping between US 4.0, Indian 10.0, UK Honours, and European ECTS grading models.',
            outreachAngle: 'Your study-abroad guide discusses international transcript evaluations. Our multi-country GPA conversion reference table could serve as a helpful practical breakdown for applicants.'
        },
        {
            id: 'citation-styles-guide',
            name: 'Academic Citation Style Manual (APA 7th, MLA 9th, Chicago 17th)',
            url: `${SITE_URL}/guides/academic-citation-styles-guide`,
            toolUrl: `${SITE_URL}/tools/citation-generator`,
            category: OUTREACH_CATEGORIES.EDUCATION,
            audience: 'University writing centers, student research portals, academic library guides',
            whyReference: 'Clear comparison of in-text parenthetical citations, hanging indents, and bibliographic structures with a free citation generator.',
            outreachAngle: 'Your academic writing tutorial covers bibliography formatting. We built a free, privacy-first citation reference and generator that could benefit your student readers.'
        },
        {
            id: 'pomodoro-technique',
            name: 'Pomodoro 25/5 Study Method Guide & Focus Timer',
            url: `${SITE_URL}/guides/how-to-use-pomodoro-technique-guide`,
            toolUrl: `${SITE_URL}/tools/pomodoro-timer`,
            category: OUTREACH_CATEGORIES.PRODUCTIVITY,
            audience: 'Student productivity blogs, study-skills websites, ADHD focus resources',
            whyReference: 'Explains cognitive recovery intervals, 25/5 schedules, and includes a zero-distraction Web Audio interval timer.',
            outreachAngle: 'Your study planning article discusses focus intervals. We built a clean browser-based Pomodoro timer that could be a useful interactive companion for readers.'
        },
        {
            id: 'gst-formula-guide',
            name: 'GST Mathematical Formulas & Invoice Calculation Guide',
            url: `${SITE_URL}/guides/gst-formula-calculation-guide`,
            toolUrl: `${SITE_URL}/tools/gst-calculator`,
            category: OUTREACH_CATEGORIES.PRODUCTIVITY,
            audience: 'Small business blogs, freelance finance guides, accounting education sites',
            whyReference: 'Step-by-step mathematical breakdown for extracting inclusive GST vs adding exclusive GST with CBIC slab schedules.',
            outreachAngle: 'Your invoicing guide covers tax calculations. Our formula breakdown provides exact mathematical formulas for extracting inclusive and exclusive GST rates.'
        },
        {
            id: 'emi-amortization-guide',
            name: 'Loan EMI Formula, Amortization & Repayment Guide',
            url: `${SITE_URL}/guides/emi-loan-repayment-guide`,
            toolUrl: `${SITE_URL}/tools/emi-loan-calculator`,
            category: OUTREACH_CATEGORIES.PRODUCTIVITY,
            audience: 'Personal finance blogs, student loan advisory sites, fintech resources',
            whyReference: 'Explains reducing-balance compounding formulas, amortization schedules, and prepayment tenure reduction strategies.',
            outreachAngle: 'Your loan planning article explains interest rates. We built a free, client-side EMI calculator and amortization guide that readers can use to model repayment schedules.'
        },
        {
            id: 'sip-returns-guide',
            name: 'Mutual Fund SIP Returns & Compounding Wealth Guide',
            url: `${SITE_URL}/guides/how-to-calculate-sip-returns-guide`,
            toolUrl: `${SITE_URL}/tools/sip-calculator`,
            category: OUTREACH_CATEGORIES.PRODUCTIVITY,
            audience: 'Young investor blogs, college financial literacy guides, personal finance communities',
            whyReference: 'Formulas for periodic annuity compounding, step-up SIP strategies, and long-term inflation adjustments.',
            outreachAngle: 'Your investing tutorial discusses compounding growth. Our SIP compounding guide and calculator illustrate the exponential growth curve with worked examples.'
        },
        {
            id: 'developer-encoding-reference',
            name: 'Developer Encoding Reference: Base64, URL RFC 3986 & UTF-8',
            url: `${SITE_URL}/guides/developer-encoding-reference-guide`,
            toolUrl: `${SITE_URL}/tools/url-encoder-decoder`,
            category: OUTREACH_CATEGORIES.DEVELOPER,
            audience: 'Developer tutorials, REST API blogs, software engineering documentation',
            whyReference: 'Comprehensive guide covering percent-encoding RFC 3986, Base64 radix-64 grouping, and multi-byte UTF-8 character structures.',
            outreachAngle: 'Your API development tutorial covers query parameter sanitization. We put together an encoding reference and browser tool that could be a handy bookmark for developers.'
        },
        {
            id: 'regex-handbook',
            name: 'Regular Expressions (Regex) Syntax & Pattern Matching Guide',
            url: `${SITE_URL}/guides/regex-syntax-practical-guide`,
            toolUrl: `${SITE_URL}/tools/regex-tester`,
            category: OUTREACH_CATEGORIES.DEVELOPER,
            audience: 'Coding bootcamps, JavaScript/Python developer blogs, regex reference pages',
            whyReference: 'Practical lookahead/lookbehind cheat sheet, quantifier behavior explanations, and validated email/date patterns.',
            outreachAngle: 'Your coding article covers string validation. Our regex reference guide and live browser evaluator could be a great supplemental resource for learners.'
        },
        {
            id: 'jwt-debugging-guide',
            name: 'JWT Authentication & Token Inspection Guide',
            url: `${SITE_URL}/guides/jwt-token-inspection-guide`,
            toolUrl: `${SITE_URL}/tools/jwt-token-decoder`,
            category: OUTREACH_CATEGORIES.DEVELOPER,
            audience: 'Cybersecurity blogs, web dev tutorials, OAuth/API security documentation',
            whyReference: 'RFC 7519 breakdown of token claims, Base64URL decoding, and expiration timestamps with 100% private browser decoding.',
            outreachAngle: 'Your OAuth tutorial explains token verification. We created a client-side JWT inspection tool and guide that lets developers decode payloads without exposing tokens to external servers.'
        },
        {
            id: 'pdf-compression-guide',
            name: 'PDF Compression & Client-Side FlateDecode Guide',
            url: `${SITE_URL}/guides/how-to-compress-pdf-guide`,
            toolUrl: `${SITE_URL}/tools/pdf-compressor`,
            category: OUTREACH_CATEGORIES.DOCUMENT_PDF,
            audience: 'University document submission portals, remote work blogs, digital office tutorials',
            whyReference: 'Detailed explanation of PDF cross-reference stream optimization and client-side WebAssembly compression.',
            outreachAngle: 'Your article covers preparing documents for online application portals. Our free PDF compressor processes files 100% locally with zero cloud upload.'
        },
        {
            id: 'image-format-comparison',
            name: 'JPG vs PNG vs WebP vs SVG: Technical Format Comparison Guide',
            url: `${SITE_URL}/guides/image-format-comparison-guide`,
            toolUrl: `${SITE_URL}/tools/image-converter`,
            category: OUTREACH_CATEGORIES.CREATOR_IMAGE,
            audience: 'Web design blogs, photography resources, digital creators, frontend performance guides',
            whyReference: 'Technical evaluation of alpha channels, lossy quantization, vector scalability, and browser loading performance.',
            outreachAngle: 'Your web performance guide recommends WebP images. We published a detailed format comparison guide and browser-based converter that readers may find useful.'
        }
    ];
};

/**
 * Generates a human, personalized, non-demanding outreach email draft.
 * STRICT POLICY: Requires human review. No automated sending. Zero link demands.
 */
export const generateOutreachDraft = (prospect, asset) => {
    const contactName = prospect.contactName || 'there';
    const siteOrPage = prospect.targetPageTitle || prospect.websiteName || 'your site';
    
    return {
        subject: `Quick resource suggestion for ${siteOrPage}`,
        recipient: prospect.contactEmail || `contact@${prospect.domain}`,
        body: `Hi ${contactName},

I was reading your article on ${siteOrPage} and found your breakdown very helpful${prospect.pageObservation ? `, especially your point on ${prospect.pageObservation}` : ''}.

We recently built a free, browser-based resource that might complement your piece:
${asset.name}
${asset.url}

It runs 100% client-side with zero file uploads or account requirements. If you think it would add value for your readers as an optional reference or practical tool, feel free to share it.

Either way, thanks for publishing great content!

Best regards,
Editorial Team
Student Utility Hub
${SITE_URL}`,
        complianceNotes: [
            '✅ 100% Non-demanding (No "please give us a dofollow link")',
            '✅ Value-first suggestion tailored to recipient topic',
            '✅ Human review mandatory before sending',
            '✅ Clean, direct HTTPS canonical URL referenced'
        ]
    };
};

/**
 * Natural Anchor Text Guidelines
 */
export const getAnchorTextGuidelines = () => [
    { type: 'Descriptive / Topical', examples: ['CGPA to percentage calculator', 'free PDF compressor', 'image format comparison guide', 'URL encoder tool'], recommendation: 'Encouraged: Natural, informative to users.' },
    { type: 'Contextual / Editorial', examples: ['this calculator', 'this conversion guide', 'the online tool', 'use this resource'], recommendation: 'Encouraged: Naturally varies anchor distribution.' },
    { type: 'Brand Mentions', examples: ['Student Utility Hub', 'Student Utility Hub\'s GPA converter', 'StudentUtilityHub.in'], recommendation: 'Encouraged: Builds genuine brand recognition.' },
    { type: 'Spammy / Unnatural', examples: ['best free online cgpa calculator 2026 buy', 'exact match repetitions 100x'], recommendation: 'STRICTLY FORBIDDEN: Violates Google Search spam policies.' }
];

/**
 * Monthly Off-Page SEO KPI Framework
 */
export const getMonthlyOffPageKPIFramework = () => ({
    metrics: [
        { name: 'Referring Domains (Verified)', target: 'Sustainable Growth', frequency: 'Monthly', source: 'Search Console / External Backlink Dataset' },
        { name: 'Earned Editorial Mentions', target: 'Genuine Unprompted Mentions', frequency: 'Monthly', source: 'Search & Brand Alerts' },
        { name: 'Referral Sessions & Users', target: 'Qualified Traffic Growth', frequency: 'Realtime / Monthly', source: 'Analytics In-Memory Attribution' },
        { name: 'Brand Search Impressions', target: 'Increased Brand Discovery', frequency: 'Monthly', source: 'Search Console' },
        { name: 'Outreach Review & Contact Rate', target: '10-20 High-Relevance Prospects', frequency: 'Monthly', source: 'Internal Database' },
        { name: 'Outreach Response Rate', target: '15-25% Positive Engagement', frequency: 'Monthly', source: 'Outreach Pipeline' }
    ],
    goldenRule: 'Prioritize Relevance, Usefulness, and Editorial Value over Link Count. A single relevant educational mention is infinitely more valuable than hundreds of low-quality links.'
});
