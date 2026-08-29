import http from 'http';
import fs from 'fs';
import path from 'path';
import * as chromeLauncher from 'chrome-launcher';
import CDP from 'chrome-remote-interface';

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

async function analyzeLCP() {
    const server = await startServer();
    console.log(`Server started on http://localhost:${PORT}`);

    const chrome = await chromeLauncher.launch({
        chromeFlags: ['--headless', '--disable-gpu', '--no-sandbox']
    });

    let client;
    try {
        client = await CDP({ port: chrome.port });
        const { Network, Page, Runtime, Emulation, DOM } = client;

        await Promise.all([Network.enable(), Page.enable(), Runtime.enable(), DOM.enable()]);

        // Emulate Mobile Device (Moto G4 / standard Lighthouse mobile)
        await Emulation.setDeviceMetricsOverride({
            width: 412,
            height: 823,
            deviceScaleFactor: 1.75,
            mobile: true
        });
        await Emulation.setUserAgentOverride({
            userAgent: 'Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36'
        });

        // Throttle network to standard Lighthouse Mobile 4G (1.6 Mbps down, 750 Kbps up, 150ms RTT)
        await Network.emulateNetworkConditions({
            offline: false,
            latency: 150,
            downloadThroughput: 1.6 * 1024 * 1024 / 8,
            uploadThroughput: 750 * 1024 / 8,
            connectionType: 'cellular4g'
        });

        // Throttle CPU 4x
        await Emulation.setCPUThrottlingRate({ rate: 4 });

        // Add script before load to record PerformanceObserver LCP & FCP events
        await Page.addScriptToEvaluateOnNewDocument({
            source: `
                window.__perfData = {
                    fcp: null,
                    fp: null,
                    lcpCandidates: [],
                    allPaints: [],
                    domEvents: []
                };

                const paintObs = new PerformanceObserver((list) => {
                    for (const entry of list.getEntries()) {
                        window.__perfData.allPaints.push({
                            name: entry.name,
                            startTime: entry.startTime
                        });
                        if (entry.name === 'first-contentful-paint') {
                            window.__perfData.fcp = entry.startTime;
                        }
                        if (entry.name === 'first-paint') {
                            window.__perfData.fp = entry.startTime;
                        }
                    }
                });
                paintObs.observe({ type: 'paint', buffered: true });

                const lcpObs = new PerformanceObserver((list) => {
                    for (const entry of list.getEntries()) {
                        let elInfo = null;
                        if (entry.element) {
                            elInfo = {
                                tagName: entry.element.tagName,
                                id: entry.element.id,
                                className: entry.element.className,
                                outerHTMLSnippet: entry.element.outerHTML.substring(0, 300),
                                textContent: entry.element.textContent ? entry.element.textContent.trim().substring(0, 150) : '',
                                parentTag: entry.element.parentElement ? entry.element.parentElement.tagName : null,
                                parentClass: entry.element.parentElement ? entry.element.parentElement.className : null
                            };
                        }
                        window.__perfData.lcpCandidates.push({
                            startTime: entry.startTime,
                            renderTime: entry.renderTime,
                            loadTime: entry.loadTime,
                            size: entry.size,
                            id: entry.id,
                            url: entry.url,
                            element: elInfo
                        });
                    }
                });
                lcpObs.observe({ type: 'largest-contentful-paint', buffered: true });

                document.addEventListener('DOMContentLoaded', () => {
                    window.__perfData.domEvents.push({ event: 'DOMContentLoaded', time: performance.now() });
                });
                window.addEventListener('load', () => {
                    window.__perfData.domEvents.push({ event: 'load', time: performance.now() });
                });
            `
        });

        console.log('Navigating to page with throttled Mobile 4G & 4x CPU...');
        const navStartTime = Date.now();
        await Page.navigate({ url: `http://localhost:${PORT}/` });

        // Wait for page to settle (7 seconds)
        await new Promise(r => setTimeout(r, 7000));

        const perfDataEval = await Runtime.evaluate({
            expression: `JSON.stringify(window.__perfData, null, 2)`,
            returnByValue: true
        });

        const perfData = JSON.parse(perfDataEval.result.value);

        console.log('\n==================================================');
        console.log('🔬 EXACT MOBILE PERFORMANCE OBSERVER DATA');
        console.log('==================================================');
        console.log('First Paint (FP):              ', perfData.fp, 'ms');
        console.log('First Contentful Paint (FCP):  ', perfData.fcp, 'ms');
        console.log('DOM Events:                    ', JSON.stringify(perfData.domEvents, null, 2));
        console.log('\n--- LCP CANDIDATES (Chronological) ---');
        perfData.lcpCandidates.forEach((c, idx) => {
            console.log(`\nCandidate #${idx + 1}:`);
            console.log('  Time (startTime):  ', c.startTime, 'ms');
            console.log('  RenderTime:        ', c.renderTime, 'ms');
            console.log('  LoadTime:          ', c.loadTime, 'ms');
            console.log('  Size (pixels):     ', c.size);
            console.log('  Resource URL:      ', c.url || '(none - text node)');
            if (c.element) {
                console.log('  Element Tag:       ', c.element.tagName);
                console.log('  Element Class:     ', c.element.className);
                console.log('  Parent:            ', `${c.element.parentTag}.${c.element.parentClass}`);
                console.log('  Visible Text:      ', `"${c.element.textContent}"`);
                console.log('  HTML Snippet:      ', c.element.outerHTMLSnippet);
            }
        });

        const finalLCP = perfData.lcpCandidates[perfData.lcpCandidates.length - 1];
        console.log('\n==================================================');
        console.log('🎯 FINAL LCP ELEMENT IDENTIFIED');
        console.log('==================================================');
        if (finalLCP) {
            console.log('LCP Metric Value:    ', finalLCP.startTime, 'ms');
            console.log('Element Type:        ', finalLCP.element?.tagName || 'Unknown');
            console.log('Element Selector:    ', `${finalLCP.element?.tagName?.toLowerCase()}${finalLCP.element?.className ? '.' + finalLCP.element.className.replace(/\\s+/g, '.') : ''}`);
            console.log('Visible Content:     ', `"${finalLCP.element?.textContent}"`);
            console.log('Is Text or Image:    ', finalLCP.url ? 'Image' : 'Text');
            console.log('Resource URL:        ', finalLCP.url || 'None (DOM Text Node)');
            console.log('Load Time:           ', finalLCP.loadTime, 'ms');
            console.log('Render Time:         ', finalLCP.renderTime, 'ms');
        } else {
            console.log('No LCP candidate recorded!');
        }

    } finally {
        if (client) await client.close();
        await chrome.kill();
        server.close();
    }
}

analyzeLCP().catch(err => {
    console.error('LCP Analysis failed:', err);
    process.exit(1);
});
