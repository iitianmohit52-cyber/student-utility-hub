import http from 'http';
import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer-core';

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

        server.listen(PORT, () => resolve(server));
    });
}

async function run() {
    const server = await startServer();
    console.log(`Server listening at http://localhost:${PORT}`);

    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const browser = await puppeteer.launch({
        executablePath: chromePath,
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 412, height: 823, isMobile: true, hasTouch: true, deviceScaleFactor: 1.75 });
    await page.setUserAgent('Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36');

    const client = await page.target().createCDPSession();

    // Emulate 4G Mobile Throttling
    await client.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: 150,
        downloadThroughput: 1.6 * 1024 * 1024 / 8,
        uploadThroughput: 750 * 1024 / 8,
        connectionType: 'cellular4g'
    });

    // 4x CPU Throttling
    await client.send('Emulation.setCPUThrottlingRate', { rate: 4 });

    console.log('Navigating to http://localhost:4173/ ...');
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'load', timeout: 30000 });

    // Settle page
    await new Promise(r => setTimeout(r, 4000));

    const perfMetrics = await page.evaluate(() => {
        const paints = performance.getEntriesByType('paint');
        const fp = paints.find(p => p.name === 'first-paint')?.startTime || null;
        const fcp = paints.find(p => p.name === 'first-contentful-paint')?.startTime || null;

        const nav = performance.getEntriesByType('navigation')[0];

        // Read all performance entries
        const allEntries = performance.getEntries().map(e => ({
            entryType: e.entryType,
            name: e.name,
            startTime: e.startTime,
            duration: e.duration,
            renderTime: e.renderTime,
            loadTime: e.loadTime,
            size: e.size,
            elementTag: e.element ? e.element.tagName : null,
            elementClass: e.element ? e.element.className : null,
            elementText: e.element ? (e.element.innerText || e.element.textContent || '').trim().substring(0, 100) : null
        }));

        const lcpEntries = allEntries.filter(e => e.entryType === 'largest-contentful-paint');

        return {
            fp,
            fcp,
            nav: {
                domContentLoaded: nav ? nav.domContentLoadedEventEnd - nav.startTime : 0,
                load: nav ? nav.loadEventEnd - nav.startTime : 0,
                responseEnd: nav ? nav.responseEnd - nav.startTime : 0
            },
            lcpEntries,
            allPaints: paints.map(p => ({ name: p.name, startTime: p.startTime }))
        };
    });

    console.log('\n==================================================');
    console.log('📊 ACCURATE MOBILE WEB VITALS TRACE');
    console.log('==================================================');
    console.log('Response End:            ', perfMetrics.nav.responseEnd.toFixed(1), 'ms');
    console.log('DOMContentLoaded:        ', perfMetrics.nav.domContentLoaded.toFixed(1), 'ms');
    console.log('Load Event:              ', perfMetrics.nav.load.toFixed(1), 'ms');
    console.log('First Paint (FP):        ', perfMetrics.fp ? perfMetrics.fp.toFixed(1) + ' ms' : 'N/A');
    console.log('First Contentful (FCP):  ', perfMetrics.fcp ? perfMetrics.fcp.toFixed(1) + ' ms' : 'N/A');
    console.log('All Paints:              ', JSON.stringify(perfMetrics.allPaints));

    console.log('\n--- LCP CANDIDATES LIST ---');
    if (perfMetrics.lcpEntries.length > 0) {
        perfMetrics.lcpEntries.forEach((c, idx) => {
            console.log(`\nCandidate #${idx + 1}:`);
            console.log('  Time (startTime):  ', c.startTime.toFixed(1), 'ms');
            console.log('  RenderTime:        ', c.renderTime?.toFixed(1), 'ms');
            console.log('  LoadTime:          ', c.loadTime?.toFixed(1), 'ms');
            console.log('  Size (pixels):     ', c.size);
            console.log('  Tag:               ', c.elementTag);
            console.log('  Class:             ', c.elementClass);
            console.log('  Text Content:      ', JSON.stringify(c.elementText));
        });

        const finalLCP = perfMetrics.lcpEntries[perfMetrics.lcpEntries.length - 1];
        console.log('\n==================================================');
        console.log('🎯 EXACT LCP ELEMENT');
        console.log('==================================================');
        console.log('Element Selector: ', `${finalLCP.elementTag?.toLowerCase()}.${finalLCP.elementClass?.split(' ').join('.')}`);
        console.log('Element Type:     ', finalLCP.elementTag);
        console.log('Visible Content:  ', JSON.stringify(finalLCP.elementText));
        console.log('LCP Time:         ', finalLCP.startTime.toFixed(1), 'ms');
    } else {
        console.log('No LCP entry in performance buffer (reading via PerformanceObserver buffered query)');
    }

    await browser.close();
    server.close();
}

run().catch(err => {
    console.error('Run error:', err);
    process.exit(1);
});
