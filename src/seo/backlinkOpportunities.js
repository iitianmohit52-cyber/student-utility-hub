/**
 * backlinkOpportunities.js
 * Backlink Opportunity Database & Management System
 * 
 * Tracks qualified editorial prospects across Education, Developer, Productivity,
 * Document/PDF, and Creator domains. All records require human review before contact.
 */

import { OUTREACH_CATEGORIES } from './outreachOpportunityEngine.js';

export const PROSPECT_STATUSES = [
    'Prospect',
    'Researching',
    'Ready',
    'Contacted',
    'Follow-up',
    'Mentioned',
    'Rejected',
    'Not Relevant'
];

export const backlinkOpportunityDatabase = [
    // --- EDUCATION ---
    {
        id: 'opp-edu-01',
        prospectName: 'College Study Resources & Grading Guide',
        domain: 'collegestudyguide.org',
        category: OUTREACH_CATEGORIES.EDUCATION,
        relevanceScore: 95,
        priority: 'P0',
        audienceMatch: 'College students seeking CGPA to percentage conversion formulas for campus recruitment.',
        assetId: 'cgpa-converter',
        suggestedAsset: 'CGPA to Percentage Calculator & CBSE Formula Guide',
        targetPageTitle: 'How to Calculate Your College CGPA and Convert to Percentage',
        targetPageAngle: 'Their article outlines the standard 9.5x formula but lacks a working browser tool. Our guide and instant calculator directly solve reader computation needs.',
        contactName: 'Editorial Team',
        contactEmail: 'editor@collegestudyguide.org',
        status: 'Ready',
        dateAdded: '2026-08-15',
        lastContacted: null,
        response: null,
        resultingURL: null,
        notes: 'High topical relevance. Article receives regular student search traffic.'
    },
    {
        id: 'opp-edu-02',
        prospectName: 'Global Study Abroad Portal',
        domain: 'studyabroadadvisors.com',
        category: OUTREACH_CATEGORIES.EDUCATION,
        relevanceScore: 92,
        priority: 'P0',
        audienceMatch: 'International applicants needing GPA conversions across 4.0, 10.0, and ECTS scales.',
        assetId: 'gpa-scale-guide',
        suggestedAsset: 'International GPA Scale Conversion Handbook',
        targetPageTitle: 'Understanding US vs European Grading Scales for University Admissions',
        targetPageAngle: 'Their article compares academic transcripts. Our conversion table and calculator provide immediate practical value for international applicants.',
        contactName: 'Admissions Advisory Desk',
        contactEmail: 'resources@studyabroadadvisors.com',
        status: 'Prospect',
        dateAdded: '2026-08-18',
        lastContacted: null,
        response: null,
        resultingURL: null,
        notes: 'Clean editorial resource section for student guides.'
    },
    {
        id: 'opp-edu-03',
        prospectName: 'Academic Research & Writing Hub',
        domain: 'scholarlywritinghub.edu-tips.org',
        category: OUTREACH_CATEGORIES.EDUCATION,
        relevanceScore: 88,
        priority: 'P1',
        audienceMatch: 'Undergraduate and graduate students writing research papers with APA/MLA bibliographies.',
        assetId: 'citation-styles-guide',
        suggestedAsset: 'Academic Citation Style Manual (APA 7th, MLA 9th, Chicago 17th)',
        targetPageTitle: 'A Student Guide to APA 7th and MLA 9th Formatting',
        targetPageAngle: 'Their post explains in-text citations. Our reference manual and free generator provide interactive citation generation without popups.',
        contactName: 'Writing Lab Coordinator',
        contactEmail: 'writinglab@scholarlywritinghub.edu-tips.org',
        status: 'Researching',
        dateAdded: '2026-08-20',
        lastContacted: null,
        response: null,
        resultingURL: null,
        notes: 'Target page lists recommended free academic utilities.'
    },

    // --- DEVELOPER ---
    {
        id: 'opp-dev-01',
        prospectName: 'Modern Web Engineering Blog',
        domain: 'fullstackpatterns.dev',
        category: OUTREACH_CATEGORIES.DEVELOPER,
        relevanceScore: 94,
        priority: 'P0',
        audienceMatch: 'Frontend & backend engineers building REST APIs, managing encoding & authentication.',
        assetId: 'developer-encoding-reference',
        suggestedAsset: 'Developer Encoding Reference: Base64, URL RFC 3986 & UTF-8',
        targetPageTitle: 'Safe URL Query Parameter Handling in Modern Web Frameworks',
        targetPageAngle: 'Their tutorial discusses percent-encoding pitfalls in URL queries. Our reference guide and instant browser encoder provide a zero-latency reference.',
        contactName: 'Alex (Tech Editor)',
        contactEmail: 'alex@fullstackpatterns.dev',
        status: 'Ready',
        dateAdded: '2026-08-16',
        lastContacted: null,
        response: null,
        resultingURL: null,
        notes: 'High-quality developer readership. Focuses on privacy-first client-side tools.'
    },
    {
        id: 'opp-dev-02',
        prospectName: 'Regex & Code Utilities Digest',
        domain: 'regexpatterns.dev',
        category: OUTREACH_CATEGORIES.DEVELOPER,
        relevanceScore: 90,
        priority: 'P0',
        audienceMatch: 'Software developers crafting and debugging regular expressions.',
        assetId: 'regex-handbook',
        suggestedAsset: 'Regular Expressions (Regex) Syntax & Pattern Matching Guide',
        targetPageTitle: 'Comprehensive Regular Expression Cheat Sheet for JavaScript & Python',
        targetPageAngle: 'Their cheat sheet lists basic tokens. Our interactive regex evaluator and lookahead/lookbehind explanations serve as an optional companion.',
        contactName: 'Maintainer',
        contactEmail: 'hello@regexpatterns.dev',
        status: 'Prospect',
        dateAdded: '2026-08-22',
        lastContacted: null,
        response: null,
        resultingURL: null,
        notes: 'Curates community tools with zero ads and client-side processing.'
    },
    {
        id: 'opp-dev-03',
        prospectName: 'Cloud Security & Auth Guide',
        domain: 'webauthsecurity.io',
        category: OUTREACH_CATEGORIES.DEVELOPER,
        relevanceScore: 86,
        priority: 'P1',
        audienceMatch: 'Security practitioners and full-stack developers debugging JWT claims.',
        assetId: 'jwt-debugging-guide',
        suggestedAsset: 'JWT Authentication & Token Inspection Guide',
        targetPageTitle: 'How JSON Web Tokens Work: Structure, Claims & Verification',
        targetPageAngle: 'Their article cautions against sharing private tokens with remote web servers. Our 100% client-side JWT decoder aligns perfectly with their privacy guidelines.',
        contactName: 'Security Editorial Panel',
        contactEmail: 'contact@webauthsecurity.io',
        status: 'Researching',
        dateAdded: '2026-08-24',
        lastContacted: null,
        response: null,
        resultingURL: null,
        notes: 'Emphasizes privacy and non-tracking tools.'
    },

    // --- PRODUCTIVITY ---
    {
        id: 'opp-prod-01',
        prospectName: 'Student Study Habits & Focus Blog',
        domain: 'studyhabitsdaily.com',
        category: OUTREACH_CATEGORIES.PRODUCTIVITY,
        relevanceScore: 93,
        priority: 'P0',
        audienceMatch: 'Students and remote workers seeking focus routines and interval timers.',
        assetId: 'pomodoro-technique',
        suggestedAsset: 'Pomodoro 25/5 Study Method Guide & Focus Timer',
        targetPageTitle: 'How to Stay Focused for 8 Hours with Interval Studying',
        targetPageAngle: 'Their article explains the 25/5 technique. Our clean, audio-enabled browser Pomodoro timer gives readers an instant way to test the method.',
        contactName: 'Sarah Jenkins',
        contactEmail: 'sarah@studyhabitsdaily.com',
        status: 'Ready',
        dateAdded: '2026-08-17',
        lastContacted: null,
        response: null,
        resultingURL: null,
        notes: 'Active blog covering academic study methods.'
    },
    {
        id: 'opp-prod-02',
        prospectName: 'Freelancer Financial Literacy Guide',
        domain: 'freelancefinancetips.in',
        category: OUTREACH_CATEGORIES.PRODUCTIVITY,
        relevanceScore: 89,
        priority: 'P1',
        audienceMatch: 'Indian freelancers and small business owners calculating invoice taxes and GST.',
        assetId: 'gst-formula-guide',
        suggestedAsset: 'GST Mathematical Formulas & Invoice Calculation Guide',
        targetPageTitle: 'How to Calculate GST for Freelance Invoices (Inclusive vs Exclusive)',
        targetPageAngle: 'Their invoicing guide explains tax slabs. Our formula guide explains exact inclusive/exclusive math and provides a free calculation tool.',
        contactName: 'Editorial Desk',
        contactEmail: 'desk@freelancefinancetips.in',
        status: 'Prospect',
        dateAdded: '2026-08-21',
        lastContacted: null,
        response: null,
        resultingURL: null,
        notes: 'Good audience alignment for tax and accounting guides.'
    },

    // --- DOCUMENT / PDF ---
    {
        id: 'opp-pdf-01',
        prospectName: 'Digital Workplace & Office Guide',
        domain: 'remoteworktools.guide',
        category: OUTREACH_CATEGORIES.DOCUMENT_PDF,
        relevanceScore: 88,
        priority: 'P1',
        audienceMatch: 'Remote employees and students handling PDF file size limits for email attachments.',
        assetId: 'pdf-compression-guide',
        suggestedAsset: 'PDF Compression & Client-Side FlateDecode Guide',
        targetPageTitle: 'Best Practices for Email Attachments and Document File Optimization',
        targetPageAngle: 'Their post advises reducing file sizes before sending. Our client-side compressor requires zero uploads and protects private data.',
        contactName: 'Editorial Team',
        contactEmail: 'contact@remoteworktools.guide',
        status: 'Prospect',
        dateAdded: '2026-08-23',
        lastContacted: null,
        response: null,
        resultingURL: null,
        notes: 'Focus on privacy and secure office tools.'
    },

    // --- CREATOR / IMAGE ---
    {
        id: 'opp-img-01',
        prospectName: 'Web Design & Performance Review',
        domain: 'webperfdesign.com',
        category: OUTREACH_CATEGORIES.CREATOR_IMAGE,
        relevanceScore: 91,
        priority: 'P0',
        audienceMatch: 'Designers, frontend developers, and bloggers optimizing images for Core Web Vitals.',
        assetId: 'image-format-comparison',
        suggestedAsset: 'JPG vs PNG vs WebP vs SVG: Technical Format Comparison Guide',
        targetPageTitle: 'Modern Image Formats for Web Performance in 2026',
        targetPageAngle: 'Their post compares WebP and AVIF. Our guide and converter provide an interactive way to transcode formats locally in browser memory.',
        contactName: 'Marcus (Lead Editor)',
        contactEmail: 'marcus@webperfdesign.com',
        status: 'Ready',
        dateAdded: '2026-08-19',
        lastContacted: null,
        response: null,
        resultingURL: null,
        notes: 'High domain alignment with web performance and image tools.'
    }
];

/**
 * Query helper functions
 */
export const getAllOpportunities = () => backlinkOpportunityDatabase;

export const getOpportunitiesByPriority = (priority) => {
    return backlinkOpportunityDatabase.filter(o => o.priority === priority);
};

export const getOpportunitiesByCategory = (category) => {
    return backlinkOpportunityDatabase.filter(o => o.category === category);
};

export const getOpportunitiesByStatus = (status) => {
    return backlinkOpportunityDatabase.filter(o => o.status === status);
};

export const getOutreachPipelineStats = () => {
    const total = backlinkOpportunityDatabase.length;
    const p0Count = backlinkOpportunityDatabase.filter(o => o.priority === 'P0').length;
    const p1Count = backlinkOpportunityDatabase.filter(o => o.priority === 'P1').length;
    const readyCount = backlinkOpportunityDatabase.filter(o => o.status === 'Ready').length;
    const contactedCount = backlinkOpportunityDatabase.filter(o => o.status === 'Contacted').length;
    const mentionedCount = backlinkOpportunityDatabase.filter(o => o.status === 'Mentioned').length;

    return {
        totalProspects: total,
        highPriorityP0: p0Count,
        mediumPriorityP1: p1Count,
        readyForReview: readyCount,
        contacted: contactedCount,
        earnedMentions: mentionedCount,
        externalDatasetDisclaimer: 'Backlink intelligence requires a verified external backlink dataset (Google Search Console links export, Ahrefs, Semrush, Moz, or Bing Webmaster data).'
    };
};
