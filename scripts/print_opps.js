import fs from 'fs';
import path from 'path';

const report = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'scratch/lighthouse_report.json'), 'utf8'));

console.log('=== AUDIT OPPORTUNITIES ===');
Object.entries(report.audits)
    .filter(([k, v]) => v.details && v.details.type === 'opportunity' && v.numericValue > 0)
    .forEach(([k, v]) => {
        console.log(`- ${k}: savings ${v.displayValue} (${v.numericValue}ms)`);
        if (v.details.items) {
            v.details.items.forEach(item => {
                console.log(`    ${item.url?.substring(0, 70)} (wastedBytes: ${item.wastedBytes}, wastedMs: ${item.wastedMs})`);
            });
        }
    });

console.log('\n=== DIAGNOSTICS ===');
['render-blocking-resources', 'unused-javascript', 'unused-css-rules', 'unminified-css', 'unminified-javascript', 'modern-image-formats', 'uses-optimized-images'].forEach(key => {
    const audit = report.audits[key];
    if (audit) {
        console.log(`- ${key}: score=${audit.score}, displayValue=${audit.displayValue || 'N/A'}`);
    }
});
