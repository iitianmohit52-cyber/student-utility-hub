import http from 'http';
import fs from 'fs';
import path from 'path';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

const PORT = 4173;
const DIST_DIR = path.resolve(process.cwd(), 'dist');

function startServer() {
    return new Promise((resolve) => {
        const server = http.createServer((req, res) => {
            const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
            let filePath = path.join(DIST_DIR, parsedUrl.pathname);

            if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
                const ext = path.extname(filePath);
                const contentTypes = {
                    '.html': 'text/html; charset=utf-8',
                    '.js': 'application/javascript; charset=utf-8',
                    '.css': 'text/css; charset=utf-8',
                    '.json': 'application/json',
                    '.png': 'image/png',
                    '.jpg': 'image/jpeg',
                    '.svg': 'image/svg+xml',
                    '.ico': 'image/x-icon',
                    '.xml': 'application/xml',
                    '.txt': 'text/plain'
                };
                res.writeHead(200, { 'Content-Type': contentTypes[ext] || 'application/octet-stream' });
                fs.createReadStream(filePath).pipe(res);
                return;
            }

            const indexPath = path.join(DIST_DIR, 'index.html');
            if (fs.existsSync(indexPath)) {
                res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                fs.createReadStream(indexPath).pipe(res);
            } else {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('Not found');
            }
        });

        server.listen(PORT, () => {
            console.log(`Production server running at http://localhost:${PORT}`);
            resolve(server);
        });
    });
}

async function runAudit() {
    const server = await startServer();

    console.log('Launching headless Chrome for Mobile Lighthouse audit...');
    const chrome = await chromeLauncher.launch({
        chromeFlags: ['--headless', '--disable-gpu', '--no-sandbox']
    });

    console.log(`Chrome launched on port ${chrome.port}. Running Lighthouse...`);

    const options = {
        logLevel: 'error',
        output: 'json',
        onlyCategories: ['performance'],
        port: chrome.port,
        formFactor: 'mobile',
        screenEmulation: {
            mobile: true,
            width: 412,
            height: 823,
            deviceScaleFactor: 1.75,
            disabled: false
        },
        throttling: {
            rttMs: 150,
            throughputKbps: 1.6 * 1024,
            requestLatencyMs: 150 * 3.75,
            downloadThroughputKbps: 1.6 * 1024 * 0.9,
            uploadThroughputKbps: 750,
            cpuSlowdownMultiplier: 4
        }
    };

    const runnerResult = await lighthouse(`http://localhost:${PORT}/`, options);
    const lhr = runnerResult.lhr;
    const audits = lhr.audits;

    const scratchDir = path.resolve(process.cwd(), 'scratch');
    if (!fs.existsSync(scratchDir)) fs.mkdirSync(scratchDir, { recursive: true });
    const reportPath = path.resolve(scratchDir, 'lighthouse_report.json');
    fs.writeFileSync(reportPath, JSON.stringify(lhr, null, 2));
    console.log(`\nFull report saved to ${reportPath}`);

    console.log('\n==================================================');
    console.log('🏁 LIGHTHOUSE MOBILE AUDIT RESULTS');
    console.log('==================================================');
    console.log(`Performance Score: ${Math.round(lhr.categories.performance.score * 100)}`);
    console.log(`FCP:               ${audits['first-contentful-paint']?.displayValue} (${audits['first-contentful-paint']?.numericValue?.toFixed(1)} ms)`);
    console.log(`LCP:               ${audits['largest-contentful-paint']?.displayValue} (${audits['largest-contentful-paint']?.numericValue?.toFixed(1)} ms)`);
    console.log(`TBT:               ${audits['total-blocking-time']?.displayValue} (${audits['total-blocking-time']?.numericValue?.toFixed(1)} ms)`);
    console.log(`CLS:               ${audits['cumulative-layout-shift']?.displayValue} (${audits['cumulative-layout-shift']?.numericValue?.toFixed(4)})`);
    console.log(`Speed Index:       ${audits['speed-index']?.displayValue} (${audits['speed-index']?.numericValue?.toFixed(1)} ms)`);

    console.log('\n--------------------------------------------------');
    console.log('📍 LCP ELEMENT DETAILS (PHASE 1)');
    console.log('--------------------------------------------------');
    const lcpElement = audits['largest-contentful-paint-element'];
    console.log('Raw LCP element audit items:');
    console.log(JSON.stringify(lcpElement?.details?.items || lcpElement?.details || lcpElement, null, 2));

    console.log('\n--------------------------------------------------');
    console.log('🔍 LCP BREAKDOWN / DIAGNOSTICS (PHASE 2)');
    console.log('--------------------------------------------------');
    for (const key of Object.keys(audits)) {
        if (key.toLowerCase().includes('lcp') || key.toLowerCase().includes('largest-contentful')) {
            console.log(`Audit: ${key} -> ${audits[key].displayValue || audits[key].score}`);
            if (audits[key].details) console.log(JSON.stringify(audits[key].details, null, 2));
        }
    }

    console.log('\n--------------------------------------------------');
    console.log('🚫 RENDER-BLOCKING RESOURCES (PHASE 9)');
    console.log('--------------------------------------------------');
    const renderBlocking = audits['render-blocking-resources'];
    if (renderBlocking?.details?.items?.length) {
        renderBlocking.details.items.forEach(item => {
            console.log(`- ${item.url} (wasted: ${item.wastedMs}ms, size: ${item.totalBytes} B)`);
        });
    } else {
        console.log('None found.');
    }

    console.log('\n--------------------------------------------------');
    console.log('⚡ MAIN THREAD WORK BREAKDOWN');
    console.log('--------------------------------------------------');
    const mainThread = audits['mainthread-work-breakdown'];
    if (mainThread?.details?.items?.length) {
        mainThread.details.items.slice(0, 10).forEach(item => {
            console.log(`- ${item.groupLabel || item.group}: ${item.duration?.toFixed(1)}ms`);
        });
    }

    console.log('\n--------------------------------------------------');
    console.log('📜 LONG JAVASCRIPT TASKS (>50ms)');
    console.log('--------------------------------------------------');
    const longTasks = audits['long-tasks'];
    if (longTasks?.details?.items?.length) {
        longTasks.details.items.forEach(item => {
            console.log(`- ${item.url || 'Main'}: duration ${item.duration?.toFixed(1)}ms (start: ${item.startTime?.toFixed(1)}ms)`);
        });
    } else {
        console.log('None found.');
    }

    console.log('\n--------------------------------------------------');
    console.log('🌐 NETWORK REQUESTS TIMELINE (ALL)');
    console.log('--------------------------------------------------');
    const networkRequests = audits['network-requests'];
    if (networkRequests?.details?.items?.length) {
        networkRequests.details.items.forEach(req => {
            const shortUrl = req.url?.length > 80 ? req.url.substring(0, 80) + '...' : req.url;
            console.log(`[${req.resourceType || 'other'}] ${shortUrl} -> Start: ${req.rendererStartTime || req.networkRequestTime || req.startTime}ms, Size: ${req.transferSize || req.resourceSize}B`);
        });
    }

    console.log('\n--------------------------------------------------');
    console.log('🔤 FONT AUDIT (PHASE 4)');
    console.log('--------------------------------------------------');
    try {
        await chrome.kill();
    } catch (e) {
        // Ignore EBUSY on Windows temp directory cleanup
    }
    server.close();
}

runAudit().catch(err => {
    console.error('Audit failed:', err);
    process.exit(1);
});
