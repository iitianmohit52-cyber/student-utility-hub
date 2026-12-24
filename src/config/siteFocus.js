/**
 * src/config/siteFocus.js
 * Central AdSense & SEO Focus Configuration for Student Utility Hub.
 *
 * Keeps the public, indexed surface area tightly focused on high-value
 * student, exam-prep, document/PDF, image-prep, and academic utilities.
 * Non-core legacy tools remain functional on direct URLs to prevent 404s,
 * but are marked `noindex, follow` and excluded from sitemaps so Google
 * evaluates Student Utility Hub as a focused, high-quality student brand.
 */

export const CORE_STUDENT_TOOL_IDS = new Set([
    // PDF & Document Tools for Assignments & Exam Forms
    'pdfMerge',
    'pdfSplit',
    'pdfCompress',
    'imageToPdf',
    'pdfToImage',
    'pdfRemovePages',
    'pdfPageRotator',
    'pdfSign',
    'pdfWatermark',
    'screenshotToPdf',

    // Image Tools for Exam Form Photo & Signature Prep
    'imageCompressor',
    'imageResizer',
    'imageCropper',
    'imageConverter',
    'imageRotateFlip',

    // Academic & Core Student Calculators
    'cgpaCalculator',
    'gpaCalculator',
    'gpaScaleConverter',
    'percentageCalculator',
    'ageCalculator',
    'scientificCalculator',
    'unitConverter',
    'timeDurationCalculator',

    // Study, Writing & Productivity
    'pomodoroTimer',
    'timer',
    'citationGenerator',
    'wordCounter',
    'caseConverter',
    'textToSpeech',
    'speechToText',
    'qrCodeGenerator',
    'passwordGenerator'
]);

export const CORE_STUDENT_CATEGORY_IDS = new Set([
    'pdf',
    'image',
    'calculator',
    'student',
    'text'
]);

/**
 * Non-core finance/developer article slugs kept accessible on direct link
 * but excluded from sitemap & marked noindex to protect topical authority.
 */
export const NOINDEX_GUIDE_SLUGS = new Set([
    'gst-formula-calculation-guide',
    'emi-loan-repayment-guide',
    'how-to-calculate-sip-returns-guide',
    'how-to-format-validate-json-guide',
    'understanding-cryptographic-hashes-guide',
    'jwt-token-inspection-guide',
    'developer-encoding-reference-guide',
    'regex-syntax-practical-guide'
]);

export function isToolIndexable(toolOrId) {
    const id = typeof toolOrId === 'string' ? toolOrId : toolOrId?.id;
    return Boolean(id && CORE_STUDENT_TOOL_IDS.has(id));
}

export function isGuideIndexable(articleOrSlug) {
    const slug = typeof articleOrSlug === 'string' ? articleOrSlug : articleOrSlug?.slug;
    if (!slug) return false;
    return !NOINDEX_GUIDE_SLUGS.has(slug);
}

export function isCategoryIndexable(catId) {
    return Boolean(catId && CORE_STUDENT_CATEGORY_IDS.has(catId));
}
