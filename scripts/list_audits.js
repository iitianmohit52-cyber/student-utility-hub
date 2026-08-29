import fs from 'fs';
import path from 'path';

const reportPath = path.resolve(process.cwd(), 'scratch/lighthouse_report.json');
const lhr = JSON.parse(fs.readFileSync(reportPath, 'utf8'));

console.log('All audit keys in lhr:', Object.keys(lhr.audits));
if (lhr.artifacts) {
    console.log('Artifacts keys:', Object.keys(lhr.artifacts));
}
