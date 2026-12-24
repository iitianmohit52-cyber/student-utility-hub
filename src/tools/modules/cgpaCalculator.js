import { showAlert, hideAlert } from '../../utils/alerts.js';
import { universityCgpaList, getUniversityFormulaGuides } from '../../data/universityCgpaData.js';

export default (container) => {
    const optionsHTML = universityCgpaList.map(u =>
        `<option value="${u.id}">${u.shortName} — ${u.formulaText}</option>`
    ).join('');

    const guideLinksHTML = getUniversityFormulaGuides().map(u =>
        `<a href="/guides/${u.slug}" style="display:inline-block; padding:0.3rem 0.7rem; background:var(--surface-elevated); border:1px solid var(--tool-card-border); border-radius:999px; font-size:0.82rem; color:var(--text-primary); text-decoration:none;">${u.shortName}</a>`
    ).join(' ');

    container.innerHTML = `
        <div class="tool-form">
            <label for="cgpaUniversity">Select University / Board Formula:</label>
            <select id="cgpaUniversity">
                ${optionsHTML}
                <option value="custom">Custom Multiplier</option>
            </select>

            <div id="customMultWrap" style="display:none; margin-top:0.85rem;">
                <label for="customMultiplier">Custom Multiplier:</label>
                <input type="number" id="customMultiplier" step="0.1" min="1" max="15" value="9.5">
            </div>

            <label for="cgpaVal" style="margin-top:1rem; display:block;">Enter CGPA (Scale of 10):</label>
            <input type="number" id="cgpaVal" step="0.01" min="0" max="10" placeholder="e.g. 8.25" value="8.0">

            <button id="calcCgpaBtn" style="margin-top:1.2rem;">🎓 Convert CGPA to Percentage</button>

            <div id="cgpaResult" class="result-area" style="display:none; margin-top:1.2rem; text-align:center;">
                <p id="formulaUsedVal" style="font-size:0.9rem; color:var(--text-secondary); margin:0 0 0.25rem 0;"></p>
                <p style="font-size:1.05rem; color:var(--text-secondary); margin:0;">Equivalent Percentage:</p>
                <h3 id="pctOutputVal" style="font-size:2.2rem; color:var(--accent-color); margin:0.4rem 0;">--</h3>
                <p id="gradeOutputVal" style="font-weight:600; color:var(--text-primary); margin:0.3rem 0;"></p>
                <p id="schemeNoteVal" style="font-size:0.84rem; color:var(--text-secondary); margin:0.5rem 0 0 0;"></p>
            </div>

            <div style="margin-top:1.5rem; padding-top:1rem; border-top:1px solid var(--tool-card-border);">
                <p style="font-size:0.88rem; color:var(--text-secondary); margin:0 0 0.6rem 0; font-weight:600;">Official University Formula Guides:</p>
                <div style="display:flex; flex-wrap:wrap; gap:0.45rem;">${guideLinksHTML}</div>
            </div>
        </div>
    `;

    const uniSelect = container.querySelector('#cgpaUniversity');
    const customWrap = container.querySelector('#customMultWrap');
    const customMultInput = container.querySelector('#customMultiplier');
    const cgpaInput = container.querySelector('#cgpaVal');
    const calcBtn = container.querySelector('#calcCgpaBtn');
    const resultDiv = container.querySelector('#cgpaResult');
    const formulaOut = container.querySelector('#formulaUsedVal');
    const pctOut = container.querySelector('#pctOutputVal');
    const gradeOut = container.querySelector('#gradeOutputVal');
    const schemeNoteOut = container.querySelector('#schemeNoteVal');

    uniSelect.onchange = () => {
        customWrap.style.display = uniSelect.value === 'custom' ? 'block' : 'none';
    };

    const runCalc = () => {
        const cgpa = parseFloat(cgpaInput.value);
        if (isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
            showAlert('Please enter a valid CGPA between 0 and 10.', 'error');
            return;
        }
        hideAlert();

        let pct = 0;
        let formulaLabel = '';
        let note = '';

        if (uniSelect.value === 'custom') {
            const mult = parseFloat(customMultInput.value);
            if (isNaN(mult) || mult <= 0 || mult > 15) {
                showAlert('Please enter a valid multiplier between 1 and 15.', 'error');
                return;
            }
            pct = cgpa * mult;
            formulaLabel = `Custom Formula: CGPA × ${mult}`;
            note = 'Verify this multiplier against your institution’s official marksheet.';
        } else {
            const uni = universityCgpaList.find(u => u.id === uniSelect.value) || universityCgpaList[0];
            pct = uni.calc(cgpa);
            formulaLabel = `${uni.shortName}: ${uni.formulaText}`;
            note = `${uni.schemeNote}. Always verify with the reverse side of your official grade card.`;
        }

        const clampedPct = Math.max(0, Math.min(100, pct));
        formulaOut.textContent = formulaLabel;
        pctOut.textContent = `${clampedPct.toFixed(2)}%`;

        let gradeClass = 'Pass / Needs Improvement';
        if (cgpa >= 9) gradeClass = 'O (Outstanding / Distinction)';
        else if (cgpa >= 8) gradeClass = 'A+ (Excellent / First Class)';
        else if (cgpa >= 7) gradeClass = 'A (Very Good)';
        else if (cgpa >= 6) gradeClass = 'B (Good / Second Class)';
        else if (cgpa >= 5) gradeClass = 'C (Average)';

        gradeOut.textContent = `Indicative Band: ${gradeClass}`;
        schemeNoteOut.textContent = note;
        resultDiv.style.display = 'block';
    };

    calcBtn.onclick = runCalc;
    runCalc();
};
