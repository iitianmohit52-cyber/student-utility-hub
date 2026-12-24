/**
 * src/data/universityCgpaData.js
 * Verified official CGPA-to-Percentage conversion rules for major Indian
 * universities and boards. Each entry powers both the interactive CGPA
 * Calculator dropdown and its standalone pre-rendered guide page.
 */

export const universityCgpaList = [
    {
        id: 'cbse',
        shortName: 'CBSE (Class 10)',
        fullName: 'Central Board of Secondary Education (CBSE)',
        slug: 'cbse-cgpa-to-percentage-formula',
        schemeNote: 'Secondary School (Class 10) 10-point grading circular',
        formulaText: 'Percentage = CGPA × 9.5',
        formulaShort: 'cgpa * 9.5',
        calc: (c) => c * 9.5,
        keywords: ['cbse cgpa to percentage', 'cbse cgpa formula', 'multiply cgpa by 9.5', 'class 10 cgpa percentage'],
        overview: 'Under CBSE Class 10 grading guidelines, cumulative grade points are converted to an indicative percentage by multiplying the overall CGPA by 9.5. CBSE chose 9.5 based on the historical average marks scored by candidates in the top grade band (91–100) across five core subjects.',
        importantNote: 'CBSE officially reports grade points rather than exact percentages on qualifying certificates. If an institution or application form asks for subject-wise marks instead of an indicative percentage, check your official marks statement and school certificate.',
        sampleCgpas: [6.5, 7.0, 7.5, 8.0, 8.5, 9.0, 9.5, 10.0],
        mistakes: [
            'Applying the 9.5 multiplier to university degrees (like VTU, AKTU, or Anna University) that officially mandate a different rule.',
            'Including an additional optional 6th subject blindly when an admission form asks strictly for the main 5-subject CGPA.',
            'Rounding CGPA up before multiplying instead of multiplying the exact printed grade point.'
        ],
        faqs: [
            { q: 'Why does CBSE multiply CGPA by 9.5 instead of 10?', a: 'When CBSE analyzed historical board results for candidates earning the highest grade (A1, marks 91–100), the average score came out close to 95. Dividing 95 by the 10-point grade gave the standard multiplier of 9.5.' },
            { q: 'What is 9.2 CGPA in percentage under CBSE?', a: '9.2 × 9.5 = 87.4%. Always retain two decimal places unless your application form explicitly requests rounding.' },
            { q: 'Is the 9.5 formula valid for CBSE Class 12?', a: 'CBSE Class 12 marksheets typically display subject-wise numeric marks directly out of 100. For percentage calculation in Class 12, add marks of the required subjects and divide by the number of subjects.' }
        ]
    },
    {
        id: 'sgbau',
        shortName: 'SGBAU (Amravati Univ.)',
        fullName: 'Sant Gadge Baba Amravati University (SGBAU)',
        slug: 'sgbau-amravati-university-cgpa-to-percentage',
        schemeNote: 'CBCS Ordinance Guidelines (10-point scale)',
        formulaText: 'Percentage = (CGPA − 0.75) × 10',
        formulaShort: '(cgpa - 0.75) * 10',
        calc: (c) => Math.max(0, (c - 0.75) * 10),
        keywords: ['amravati university cgpa to percentage formula', 'sgbau cgpa to percentage', 'sgbau percentage calculator', 'amravati university formula'],
        overview: 'Sant Gadge Baba Amravati University (SGBAU) follows the standard Indian subtract-0.75 ordinance formula for converting CBCS 10-point CGPA into an equivalent percentage. Subtracting 0.75 before multiplying by 10 aligns letter-grade boundaries with conventional percentage divisions.',
        importantNote: 'Always double-check the back side of your final SGBAU consolidated marksheet or official conversion certificate, because older pre-CBCS batches or specific professional courses can carry separate faculty ordinances.',
        sampleCgpas: [6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0, 9.5],
        mistakes: [
            'Multiplying directly by 10 or 9.5 instead of subtracting 0.75 first — this overstates SGBAU percentage by 3 to 7.5 points.',
            'Entering SGPA from a single semester when a job or PG form asks for cumulative CGPA across all semesters.',
            'Skipping the official conversion certificate if a government recruitment portal asks for signed proof.'
        ],
        faqs: [
            { q: 'What is the SGBAU Amravati University CGPA to percentage formula?', a: 'The official SGBAU formula under CBCS guidelines is: Percentage = (CGPA − 0.75) × 10.' },
            { q: 'How much is 7.5 CGPA in SGBAU percentage?', a: '(7.5 − 0.75) × 10 = 6.75 × 10 = 67.50%.' },
            { q: 'Does SGBAU use the same formula for engineering and non-engineering CBCS courses?', a: 'The (CGPA − 0.75) × 10 rule is widely specified under SGBAU CBCS ordinances, but always confirm against the exact ordinance note printed on your marksheet.' }
        ]
    },
    {
        id: 'vtu-2022',
        shortName: 'VTU (2022 Scheme & Newer)',
        fullName: 'Visvesvaraya Technological University (VTU) — 2022 Scheme & Newer',
        slug: 'vtu-cgpa-to-percentage-formula',
        schemeNote: '2022 Scheme uses CGPA × 10 | 2015/2017/2018 Schemes use (CGPA − 0.75) × 10',
        formulaText: '2022+: CGPA × 10 | Older (2015–18): (CGPA − 0.75) × 10',
        formulaShort: 'cgpa * 10',
        calc: (c) => c * 10,
        keywords: ['vtu cgpa to percentage', 'vtu 2022 scheme percentage formula', 'vtu 2018 scheme cgpa formula', 'vtu percentage calculator'],
        overview: 'Visvesvaraya Technological University (VTU) updated its CGPA-to-percentage conversion rule starting with the 2022 Scheme. Students under the 2022 Scheme and newer regulations multiply CGPA directly by 10, whereas students from the older 2015, 2017, and 2018 Schemes must subtract 0.75 first.',
        importantNote: 'Selecting the wrong scheme is the single most common error VTU students make during campus placements and GATE/government applications. Verify your USN batch scheme code printed at the top of your VTU grade card.',
        sampleCgpas: [6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0, 9.5],
        mistakes: [
            'Using the old (CGPA − 0.75) × 10 rule if you belong to the 2022 Scheme (which under-reports your percentage by 7.5%).',
            'Using the new CGPA × 10 rule if you graduated under the 2015, 2017, or 2018 Scheme (which risks disqualification during document verification).',
            'Forgetting to check backlog-cleared semester recalculations on the provisional degree certificate.'
        ],
        faqs: [
            { q: 'What is the VTU CGPA to percentage formula for the 2022 scheme?', a: 'For the 2022 Scheme and newer, VTU uses Percentage = CGPA × 10.' },
            { q: 'What is the VTU formula for 2015, 2017, and 2018 schemes?', a: 'For 2015, 2017, and 2018 schemes, VTU officially prescribes Percentage = (CGPA − 0.75) × 10.' },
            { q: 'How much is 8.0 CGPA in VTU percentage?', a: 'Under the 2022 Scheme: 8.0 × 10 = 80.00%. Under 2015/2017/2018 Schemes: (8.0 − 0.75) × 10 = 72.50%.' }
        ]
    },
    {
        id: 'vtu-old',
        shortName: 'VTU (2015/2017/2018 Scheme)',
        fullName: 'Visvesvaraya Technological University (2015/2017/2018 Scheme)',
        slug: 'vtu-cgpa-to-percentage-formula',
        schemeNote: 'Legacy schemes (2015, 2017, 2018)',
        formulaText: 'Percentage = (CGPA − 0.75) × 10',
        formulaShort: '(cgpa - 0.75) * 10',
        calc: (c) => Math.max(0, (c - 0.75) * 10),
        hideGuide: true
    },
    {
        id: 'ktu',
        shortName: 'KTU (Kerala Tech. Univ.)',
        fullName: 'APJ Abdul Kalam Technological University (KTU)',
        slug: 'ktu-cgpa-to-percentage-formula',
        schemeNote: 'Revised 2015, 2019 & 2024 Schemes: CGPA × 10',
        formulaText: 'Percentage = CGPA × 10',
        formulaShort: 'cgpa * 10',
        calc: (c) => c * 10,
        keywords: ['ktu cgpa to percentage', 'ktu 2019 scheme percentage', 'ktu percentage formula', 'apj abdul kalam technological university cgpa'],
        overview: 'APJ Abdul Kalam Technological University (KTU) simplified its official percentage conversion rule so that current students across the 2024, revised 2019, and 2015 schemes convert CGPA directly by multiplying by 10.',
        importantNote: 'Older circulars under the initial 2019 B.Tech scheme previously referenced (10 × CGPA) − 2.5, which was later superseded by KTU orders specifying direct CGPA × 10. Download the latest official conversion circular from the KTU portal whenever submitting documents to an employer or university.',
        sampleCgpas: [6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0, 9.5],
        mistakes: [
            'Still applying the superseded (10 × CGPA) − 2.5 formula from outdated blog posts.',
            'Using SGPA of the final semester instead of cumulative CGPA printed on the consolidated grade card.',
            'Skipping attaching the KTU official percentage conversion certificate for government PSU applications.'
        ],
        faqs: [
            { q: 'What is the current KTU CGPA to percentage formula?', a: 'Under KTU’s revised official orders (including 2024 and revised 2019/2015 schemes), Percentage = CGPA × 10.' },
            { q: 'What about the old (10 × CGPA) − 2.5 rule?', a: 'That legacy rule from early 2019 B.Tech regulations was superseded by KTU orders adopting the simpler CGPA × 10 conversion. Always keep the current KTU circular handy during verification.' },
            { q: 'What is 8.4 CGPA in KTU percentage?', a: 'Using the current rule: 8.4 × 10 = 84.00%.' }
        ]
    },
    {
        id: 'aktu',
        shortName: 'AKTU (Lucknow)',
        fullName: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
        slug: 'aktu-cgpa-to-percentage-formula',
        schemeNote: 'CBCS Ordinance (B.Tech / PG 10-point scale)',
        formulaText: 'Percentage = CGPA × 10',
        formulaShort: 'cgpa * 10',
        calc: (c) => c * 10,
        keywords: ['aktu cgpa to percentage', 'aktu percentage formula', 'uptu cgpa to percentage', 'aktu cbcs formula'],
        overview: 'Under Dr. A.P.J. Abdul Kalam Technical University (AKTU) CBCS ordinances, students on the 10-point grading system convert their final CGPA into an equivalent percentage using the direct formula CGPA × 10.',
        importantNote: 'Graduates from legacy pre-CBCS batches (formerly UPTU / MTU / GBTU) whose marksheets use older regulations should check the division and conversion notes printed on their specific degree or OneView marksheet.',
        sampleCgpas: [6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0, 9.5],
        mistakes: [
            'Multiplying AKTU CGPA by 9.5 (the CBSE multiplier) instead of 10.',
            'Subtracting 0.75 (the old VTU/SGBAU rule) when AKTU CBCS mandates direct multiplication by 10.',
            'Using provisional semester SGPA when final consolidated CGPA is required.'
        ],
        faqs: [
            { q: 'How do you convert AKTU CGPA to percentage?', a: 'Multiply your CGPA by 10: Percentage = CGPA × 10.' },
            { q: 'Is 7.5 CGPA equal to 75% in AKTU?', a: 'Yes. Under the AKTU CBCS formula, 7.5 × 10 = 75.00%.' },
            { q: 'Should I use CGPA × 9.5 for AKTU?', a: 'No. 9.5 is CBSE’s multiplier. AKTU officially specifies multiplying by 10 under its CBCS ordinance.' }
        ]
    },
    {
        id: 'mumbai',
        shortName: 'Mumbai University (CBCS)',
        fullName: 'University of Mumbai (MU) — CBCS 10-Point Scale',
        slug: 'mumbai-university-cgpa-to-percentage',
        schemeNote: 'Arts/Sci/Com CBCS: (7.1 × CGPA) + 11 | Engg CBSGS/CBCS split formula below',
        formulaText: 'CBCS: (7.1 × CGPA) + 11',
        formulaShort: '7.1 * cgpa + 11',
        calc: (c) => Math.min(100, 7.1 * c + 11),
        keywords: ['mumbai university cgpa to percentage', 'mu cgpa formula', '7.1 cgpa + 11', 'mumbai university engineering cgpi to percentage'],
        overview: 'University of Mumbai uses a linear equation rather than a flat multiplier. For the 10-point CBCS grading scale (Arts, Science, Commerce), the widely referenced MU formula is Percentage = (7.1 × CGPA) + 11. For Faculty of Technology (Engineering CBSGS/CBCS older circulars), a split equation applies based on whether CGPI is below 7 or 7 and above.',
        importantNote: 'Because Mumbai University has issued faculty-specific circulars over different academic years (including Engineering split rules: CGPI < 7 → 7.1 × CGPI + 12; CGPI ≥ 7 → 7.4 × CGPI + 12), always verify the formula printed on the reverse side of your MU grade card.',
        sampleCgpas: [6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0, 9.5],
        mistakes: [
            'Multiplying Mumbai University CGPA by 9.5 or 10 — MU uses a linear formula with an intercept (+11 or +12).',
            'Mixing up the Arts/Science/Commerce CBCS formula (+11) with the Engineering Faculty split formula (+12).',
            'Exceeding 100% when plugging 10.0 into some legacy formulas without capping or verifying MU’s printed table.'
        ],
        faqs: [
            { q: 'What is the Mumbai University CGPA to percentage formula for B.Com / B.Sc / B.A CBCS?', a: 'For the 10-point CBCS scale, the standard MU formula is: Percentage = (7.1 × CGPA) + 11.' },
            { q: 'What is the MU Engineering CGPI to percentage formula?', a: 'Under MU Faculty of Technology CBSGS/CBCS circulars: if CGPI is less than 7, use (7.1 × CGPI) + 12; if CGPI is 7 or higher, use (7.4 × CGPI) + 12.' },
            { q: 'How much is 8.0 CGPA in Mumbai University percentage?', a: 'CBCS Arts/Sci/Com: (7.1 × 8.0) + 11 = 67.80%. Engineering (CGPI ≥ 7): (7.4 × 8.0) + 12 = 71.20%.' }
        ]
    },
    {
        id: 'mumbai-engg',
        shortName: 'Mumbai Univ. (Engineering)',
        fullName: 'University of Mumbai — Engineering (CGPI)',
        slug: 'mumbai-university-cgpa-to-percentage',
        schemeNote: 'CGPI < 7: 7.1×CGPI + 12 | CGPI ≥ 7: 7.4×CGPI + 12',
        formulaText: 'If CGPI < 7: 7.1×CGPI+12 | If ≥ 7: 7.4×CGPI+12',
        formulaShort: 'split',
        calc: (c) => Math.min(100, c < 7 ? (7.1 * c + 12) : (7.4 * c + 12)),
        hideGuide: true
    },
    {
        id: 'sppu',
        shortName: 'SPPU (Pune University)',
        fullName: 'Savitribai Phule Pune University (SPPU)',
        slug: 'sppu-pune-university-cgpa-to-percentage',
        schemeNote: 'CBCS Circular No. 332/2020 grade-band equations',
        formulaText: 'Grade-band formula (O: 20×CGPA−100 | A+: 12×CGPA−25 | A: 10×CGPA−7.5)',
        formulaShort: 'sppu',
        calc: (c) => {
            if (c >= 9.5) return Math.min(100, 20 * c - 100);
            if (c >= 8.25) return 12 * c - 25;
            if (c >= 6.75) return 10 * c - 7.5;
            if (c >= 5.75) return 5 * c + 26.25;
            if (c >= 5.25) return 10 * c - 2.5;
            if (c >= 4.75) return 10 * c - 2.5;
            return Math.max(0, 6.6 * c + 13.6);
        },
        keywords: ['sppu cgpa to percentage', 'pune university cgpa formula', 'sppu circular 332/2020', 'savitribai phule pune university percentage'],
        overview: 'Under SPPU CBCS Circular No. 332/2020, Savitribai Phule Pune University converts CGPA to percentage using grade-band-specific linear equations rather than one flat multiplier. This keeps percentages tightly aligned with the official letter grade awarded on the transcript.',
        importantNote: 'SPPU grade-band cutoffs differ slightly across faculties and older patterns (some earlier examination references mentioned CGPA × 8.9). Always read the conversion chart on the reverse side of your official SPPU marksheet or request an official SPPU conversion certificate for foreign admissions and government jobs.',
        sampleCgpas: [5.5, 6.0, 6.75, 7.5, 8.25, 8.8, 9.5, 9.8],
        mistakes: [
            'Multiplying SPPU CBCS CGPA blindly by 8.9 or 9.5 when Circular No. 332/2020 uses piecewise grade-band equations.',
            'Picking the wrong band boundary (for example using the A+ equation below 8.25 CGPA).',
            'Assuming the same formula applies across 2015, 2019, and autonomous college transcripts without checking the back of the marksheet.'
        ],
        faqs: [
            { q: 'What are the main SPPU CBCS Circular No. 332/2020 equations?', a: 'Key bands include: O (9.5–10): 20 × CGPA − 100; A+ (8.25–9.49): 12 × CGPA − 25; A (6.75–8.24): 10 × CGPA − 7.5; B+ (5.75–6.74): 5 × CGPA + 26.25.' },
            { q: 'How much is 8.5 CGPA in SPPU percentage?', a: 'Since 8.5 falls in the A+ band (8.25–9.49): (12 × 8.5) − 25 = 102 − 25 = 77.00%.' },
            { q: 'Why do some sites show CGPA × 8.9 for Pune University?', a: 'Certain older administrative notices and pre-2020 references used 8.9 as an approximation, whereas CBCS Circular 332/2020 defines grade-band equations. Always follow your transcript.' }
        ]
    },
    {
        id: 'anna',
        shortName: 'Anna University',
        fullName: 'Anna University (Chennai)',
        slug: 'anna-university-cgpa-to-percentage',
        schemeNote: 'Regulations 2015, 2018, 2019 & 2021 (ACOE)',
        formulaText: 'Percentage = CGPA × 10',
        formulaShort: 'cgpa * 10',
        calc: (c) => c * 10,
        keywords: ['anna university cgpa to percentage', 'anna university percentage formula', 'au acoe cgpa formula', 'anna university regulation 2021'],
        overview: 'Anna University officially follows the straightforward multiplication rule of CGPA × 10 across its major recent regulations (including Regulations 2015, 2018, 2019, and 2021), as clarified through the Office of the Additional Controller of Examinations (ACOE). There is no subtraction factor.',
        importantNote: 'If you are applying for a government exam, PSU, or international university that requires documentary proof of the formula, download or request the official equivalence/conversion letter issued by Anna University ACOE.',
        sampleCgpas: [6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0, 9.5],
        mistakes: [
            'Applying the CBSE 9.5 multiplier or subtracting 0.75 from your Anna University CGPA.',
            'Confusing Anna University’s percentage conversion with your college’s autonomous grading policy.',
            'Rounding down mid-calculation before multiplying by 10.'
        ],
        faqs: [
            { q: 'What is the official Anna University CGPA to percentage formula?', a: 'Percentage = CGPA × 10, with no subtraction constant.' },
            { q: 'Does Anna University use CGPA × 10 for Regulation 2021?', a: 'Yes, the direct CGPA × 10 rule applies across major recent regulations including 2015, 2018, 2019, and 2021.' },
            { q: 'What is 8.75 CGPA in Anna University percentage?', a: '8.75 × 10 = 87.50%.' }
        ]
    }
];

export const getUniversityFormulaGuides = () =>
    universityCgpaList.filter(u => !u.hideGuide);

export function buildUniversityConversionTableHTML(uni) {
    const rows = uni.sampleCgpas.map(c => {
        const pct = uni.calc(c).toFixed(2);
        return `<tr><td style="padding:0.65rem 1rem; border-bottom:1px solid var(--tool-card-border); font-weight:600;">${c.toFixed(2)}</td><td style="padding:0.65rem 1rem; border-bottom:1px solid var(--tool-card-border); color:var(--accent-color); font-weight:700;">${pct}%</td></tr>`;
    }).join('');
    return `
        <div style="overflow-x:auto; margin:1.25rem 0;">
            <table style="width:100%; max-width:480px; border-collapse:collapse; background:var(--surface-elevated); border:1px solid var(--tool-card-border); border-radius:var(--radius-md); overflow:hidden;">
                <thead>
                    <tr style="background:rgba(59,130,246,0.12); text-align:left;">
                        <th style="padding:0.75rem 1rem; border-bottom:1px solid var(--tool-card-border); color:var(--text-primary);">CGPA (10-Point)</th>
                        <th style="padding:0.75rem 1rem; border-bottom:1px solid var(--tool-card-border); color:var(--text-primary);">Equivalent %</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        </div>
    `;
}

export function buildAllUniversitiesComparisonTableHTML() {
    const guides = getUniversityFormulaGuides();
    const rows = guides.map(u => `
        <tr>
            <td style="padding:0.7rem 0.9rem; border-bottom:1px solid var(--tool-card-border); font-weight:600;">
                <a href="/guides/${u.slug}" style="color:var(--accent-color); text-decoration:none;">${u.shortName}</a>
            </td>
            <td style="padding:0.7rem 0.9rem; border-bottom:1px solid var(--tool-card-border); font-family:monospace; font-size:0.9rem;">${u.formulaText}</td>
            <td style="padding:0.7rem 0.9rem; border-bottom:1px solid var(--tool-card-border); color:var(--text-secondary); font-size:0.88rem;">${u.calc(8.0).toFixed(2)}%</td>
        </tr>
    `).join('');
    return `
        <div style="overflow-x:auto; margin:1.25rem 0;">
            <table style="width:100%; border-collapse:collapse; background:var(--surface-elevated); border:1px solid var(--tool-card-border); border-radius:var(--radius-md); overflow:hidden;">
                <thead>
                    <tr style="background:rgba(59,130,246,0.12); text-align:left;">
                        <th style="padding:0.75rem 0.9rem; border-bottom:1px solid var(--tool-card-border); color:var(--text-primary);">University / Board</th>
                        <th style="padding:0.75rem 0.9rem; border-bottom:1px solid var(--tool-card-border); color:var(--text-primary);">Official Conversion Formula</th>
                        <th style="padding:0.75rem 0.9rem; border-bottom:1px solid var(--tool-card-border); color:var(--text-primary);">If CGPA = 8.0</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        </div>
        <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:0.5rem;">
            <em>Note: Always cross-check the formula printed on the reverse side of your official grade card or university conversion circular before submitting final job/admission forms.</em>
        </p>
    `;
}
