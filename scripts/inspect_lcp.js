import fs from 'fs';
import path from 'path';

const reportPath = path.resolve(process.cwd(), 'scratch/lighthouse_report.json');
const lhr = JSON.parse(fs.readFileSync(reportPath, 'utf8'));

console.log('=== AUDITS KEYS RELATED TO LCP ===');
Object.keys(lhr.audits).filter(k => k.includes('paint') || k.includes('lcp') || k.includes('largest')).forEach(k => {
    const a = lhr.audits[k];
    console.log(`\nAudit: [${k}]`);
    console.log('Score:', a.score);
    console.log('NumericValue:', a.numericValue);
    console.log('DisplayValue:', a.displayValue);
    console.log('Details:', JSON.stringify(a.details, null, 2));
});

console.log('\n=== LCP ELEMENT IN AUDITS ===');
console.log(JSON.stringify(lhr.audits['largest-contentful-paint-element'], null, 2));
console.log('\n=== TIMINGS ===');
console.log(JSON.stringify(lhr.timing, null, 2));
