import fs from 'fs';
import path from 'path';

const reportPath = path.resolve(process.cwd(), 'scratch/lighthouse_report.json');
const lhr = JSON.parse(fs.readFileSync(reportPath, 'utf8'));

console.log('=== ALL AUDIT KEYS AND TITLES ===');
Object.keys(lhr.audits).forEach(k => {
    const a = lhr.audits[k];
    if (a.score !== 1 || a.numericValue > 0) {
        console.log(`${k}: score=${a.score}, displayValue=${a.displayValue || a.numericValue}`);
    }
});

console.log('\n=== LCP AUDIT OBJECT ===');
console.log(JSON.stringify(lhr.audits['largest-contentful-paint'], null, 2));

console.log('\n=== LCP ELEMENT AUDIT OBJECT ===');
console.log(JSON.stringify(lhr.audits['largest-contentful-paint-element'], null, 2));

console.log('\n=== METRICS AUDIT OBJECT ===');
console.log(JSON.stringify(lhr.audits['metrics']?.details?.items, null, 2));
