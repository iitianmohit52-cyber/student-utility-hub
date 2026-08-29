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

    // Enable detailed performance tracing
    await client.send('Performance.enable');

    // Emulate 4G Mobile Throttling
    await client.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: 150,
        downloadThroughput: 1.6 * 1024 * 1024 / 8,
        uploadThroughput: 750 * 1024 / 8,
        connectionType: 'cellular4g'
    });

    await client.send('Emulation.setCPUThrottlingRate', { rate: 4 });

    await page.evaluateOnNewDocument(() => {
        window.__events = [];
        const log = (type, data) => window.__events.push({ time: performance.now(), type, data });

        new PerformanceObserver(l => {
            l.getEntries().forEach(e => {
                let el = e.element;
                log('LCP', {
                    name: e.name,
                    startTime: e.startTime,
                    renderTime: e.renderTime,
                    loadTime: e.loadTime,
                    size: e.size,
                    url: e.url,
                    id: e.id,
                    tag: el ? el.tagName : null,
                    selector: el ? (el.tagName + (el.id ? '#' + el.id : '') + (el.className ? '.' + el.className.split(' ').join('.') : '')) : null,
                    text: el ? (el.innerText || el.textContent || '').trim().substring(0, 100) : null
                });
            });
        }).observe({ type: 'largest-contentful-paint', buffered: true });

        new PerformanceObserver(l => {
            l.getEntries().forEach(e => {
                log('PAINT', { name: e.name, startTime: e.startTime });
            });
        }).observe({ type: 'paint', buffered: true });

        new PerformanceObserver(l => {
            l.getEntries().forEach(e => {
                log('LAYOUT-SHIFT', { value: e.value, hadRecentInput: e.hadRecentInput, sources: e.sources ? e.sources.map(s => s.node ? s.node.nodeName : null) : [] });
            });
        }).observe({ type: 'layout-shift', buffered: true });

        new PerformanceObserver(l => {
            l.getEntries().forEach(e => {
                log('LONGTASK', { name: e.name, duration: e.duration, startTime: e.startTime });
            });
        }).observe({ type: 'longtask', buffered: true });
    });

    console.log('Navigating to http://localhost:4173/ ...');
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise(r => setTimeout(r, 5000));

    const events = await page.evaluate(() => window.__events);
    console.log('\n--- ALL OBSERVER EVENTS TIMELINE ---');
    events.forEach(ev => {
        console.log(`[${ev.time.toFixed(1)}ms] ${ev.type}:`, JSON.stringify(ev.data));
    });

    // Inspect elements in viewport and their area
    const viewportElements = await page.evaluate(() => {
        const els = Array.from(document.querySelectorAll('h1, h2, p, img, a, span, button, input, div'));
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        return els.map(el => {
            const rect = el.getBoundingClientRect();
            const visible = rect.top < vh && rect.bottom > 0 && rect.left < vw && rect.right > 0 && rect.width > 0 && rect.height > 0;
            if (!visible) return null;
            return {
                tag: el.tagName,
                id: el.id,
                className: el.className,
                rect: { top: rect.top, left: rect.left, width: rect.width, height: rect.height, area: rect.width * rect.height },
                text: (el.innerText || '').trim().substring(0, 60),
                isImage: el.tagName === 'IMG'
            };
        }).filter(Boolean).sort((a, b) => b.rect.area - a.rect.area).slice(0, 15);
    });

    console.log('\n--- TOP 15 LARGEST ELEMENTS IN VIEWPORT ---');
    viewportElements.forEach((el, idx) => {
        console.log(`#${idx + 1} <${el.tag} class="${el.className}" id="${el.id}"> Area: ${el.rect.area.toFixed(0)}px (${el.rect.width.toFixed(0)}x${el.rect.height.toFixed(0)}) Text: "${el.text}"`);
    });

    await browser.close();
    server.close();
}

run().catch(err => {
    console.error('Run error:', err);
    process.exit(1);
});
