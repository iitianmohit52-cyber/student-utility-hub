import fs from 'fs';
import path from 'path';

const reportPath = path.resolve(process.cwd(), 'scratch/lighthouse_report.json');
const lhr = JSON.parse(fs.readFileSync(reportPath, 'utf8'));

console.log('=== CRITICAL REQUEST CHAINS ===');
console.log(JSON.stringify(lhr.audits['critical-request-chains']?.details, null, 2));

console.log('\n=== RENDER BLOCKING RESOURCES ===');
console.log(JSON.stringify(lhr.audits['render-blocking-resources']?.details, null, 2));

console.log('\n=== NETWORK REQUESTS WITH INITIATOR ===');
if (lhr.audits['network-requests']?.details?.items) {
    lhr.audits['network-requests'].details.items.forEach(item => {
        console.log(`- ${item.url.substring(0, 90)} [${item.resourceType}] -> initiator: ${item.initiator?.type}, priority: ${item.priority}`);
    });
}
