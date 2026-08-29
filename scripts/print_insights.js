import fs from 'fs';
import path from 'path';

const reportPath = path.resolve(process.cwd(), 'scratch/lighthouse_report.json');
const lhr = JSON.parse(fs.readFileSync(reportPath, 'utf8'));

const keysToPrint = [
    'diagnostics',
    'lcp-breakdown-insight',
    'lcp-discovery-insight',
    'render-blocking-insight',
    'third-parties-insight',
    'font-display-insight',
    'forced-reflow-insight',
    'layout-shifts'
];

for (const k of keysToPrint) {
    console.log(`\n================== AUDIT: [${k}] ==================`);
    console.log(JSON.stringify(lhr.audits[k], null, 2));
}
