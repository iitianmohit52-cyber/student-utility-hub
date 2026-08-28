/**
 * scripts/audit_adsense_readiness.js
 * Comprehensive AdSense Low-Value Content & Quality Remediation Audit
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

async function runAudit() {
    console.log('===============================================================');
    console.log('🔍 RUNNING ADSENSE LOW-VALUE CONTENT & QUALITY AUDIT');
    console.log('===============================================================\n');

    // 1. Tool Registry & Content Audit
    const { tools, categories } = await import(`file://${path.join(rootDir, 'src/tools/toolRegistry.js')}`);
    const { toolSEOContent } = await import(`file://${path.join(rootDir, 'src/data/toolSEOContent.js')}`);
    const { articles } = await import(`file://${path.join(rootDir, 'src/tools/articleRegistry.js')}`);

    console.log(`📊 1. INVENTORY OVERVIEW:`);
    console.log(`   - Active Tools:       ${tools.length}`);
    console.log(`   - Tool SEO Entries:   ${Object.keys(toolSEOContent).length}`);
    console.log(`   - Tool Categories:    ${categories.length}`);
    console.log(`   - Educational Guides: ${articles.length}`);

    // Check missing tools in SEO Content
    const missingTools = tools.filter(t => !toolSEOContent[t.id]);
    if (missingTools.length > 0) {
        console.warn(`\n⚠️  WARNING: ${missingTools.length} tools missing from toolSEOContent.js:`);
        missingTools.forEach(t => console.warn(`   - ${t.id} (${t.name})`));
    } else {
        console.log(`   ✓ All ${tools.length} active tools have dedicated entries in toolSEOContent.js!`);
    }

    // Check Tool Content Quality (word counts, steps, use cases, FAQs)
    console.log(`\n📝 2. TOOL CONTENT QUALITY ANALYSIS:`);
    let thinTools = 0;
    const allFaqs = [];
    const allIntros = [];

    tools.forEach(tool => {
        const content = toolSEOContent[tool.id];
        if (!content) {
            thinTools++;
            return;
        }

        const introWords = content.intro ? content.intro.split(/\s+/).length : 0;
        const stepsCount = content.howToSteps ? content.howToSteps.length : 0;
        const useCasesCount = content.useCases ? content.useCases.length : 0;
        const faqsCount = content.faqs ? content.faqs.length : 0;

        if (introWords < 50 || stepsCount < 3 || faqsCount < 2) {
            console.warn(`   ⚠️  Thin content on tool: ${tool.id} (Intro: ${introWords} words, Steps: ${stepsCount}, FAQs: ${faqsCount})`);
            thinTools++;
        }

        if (content.intro) allIntros.push({ id: tool.id, intro: content.intro });
        if (content.faqs) {
            content.faqs.forEach(f => allFaqs.push({ toolId: tool.id, q: f.q, a: f.a }));
        }
    });

    console.log(`   - Tools with full rich content: ${tools.length - thinTools}/${tools.length}`);
    console.log(`   - Total Tool FAQs indexed:      ${allFaqs.length}`);

    // Check for duplicate FAQs across tools
    const faqQuestionCounts = {};
    allFaqs.forEach(f => {
        const normalized = f.q.toLowerCase().trim();
        faqQuestionCounts[normalized] = (faqQuestionCounts[normalized] || 0) + 1;
    });

    const duplicateFaqs = Object.entries(faqQuestionCounts).filter(([q, count]) => count > 3);
    if (duplicateFaqs.length > 0) {
        console.warn(`\n⚠️  REPETITIVE FAQS DETECTED across multiple tools:`);
        duplicateFaqs.forEach(([q, count]) => {
            console.warn(`   - "${q}" appears in ${count} tools`);
        });
    } else {
        console.log(`   ✓ Low FAQ repetition across tool pages.`);
    }

    // 3. Category Hub Audit
    console.log(`\n📁 3. CATEGORY HUBS AUDIT:`);
    categories.forEach(cat => {
        const catTools = tools.filter(t => t.category === cat.id);
        const catGuides = articles.filter(a => a.category === cat.id);
        console.log(`   - Category [${cat.name}] (${cat.id}): ${catTools.length} tools, ${catGuides.length} guides`);
    });

    // 4. Guides & Educational Content Audit
    console.log(`\n📚 4. GUIDES & ARTICLES AUDIT:`);
    articles.forEach(art => {
        const wordCount = JSON.stringify(art.content).split(/\s+/).length;
        console.log(`   - Guide: "${art.title}" (${art.slug}) -> ~${wordCount} words, Tool: ${art.toolId || 'None'}`);
    });

    // 5. Low Value Signals Scan
    console.log(`\n🚫 5. LOW-VALUE & PLACEHOLDER SCAN:`);
    const lowValuePatterns = [
        'lorem ipsum',
        'coming soon',
        'under construction',
        'to be configured',
        'YOUR_' + 'CLARITY_ID',
        'test description',
        'demo text'
    ];

    const flaggedFiles = [];

    function scanDirectory(dir) {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const entry of entries) {
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                if (!['node_modules', '.git', 'dist'].includes(entry.name)) {
                    scanDirectory(fullPath);
                }
            } else if (entry.isFile() && /\.(js|html|json|md)$/.test(entry.name)) {
                if (entry.name === 'audit_adsense_readiness.js') continue;
                const content = fs.readFileSync(fullPath, 'utf8').toLowerCase();
                for (const pattern of lowValuePatterns) {
                    if (content.includes(pattern)) {
                        flaggedFiles.push({ file: path.relative(rootDir, fullPath), pattern });
                    }
                }
            }
        }
    }

    scanDirectory(rootDir);

    if (flaggedFiles.length > 0) {
        console.warn(`   ⚠️  Found ${flaggedFiles.length} potential low-value/placeholder pattern matches:`);
        flaggedFiles.forEach(f => console.warn(`      - ${f.file}: "${f.pattern}"`));
    } else {
        console.log(`   ✓ Zero low-value placeholders found across project source code!`);
    }

    // 6. AdSense Technical Compliance
    console.log(`\n🛡️ 6. ADSENSE TECHNICAL INTEGRATION AUDIT:`);
    const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
    const adsTxt = fs.readFileSync(path.join(rootDir, 'public/ads.txt'), 'utf8');
    const robotsTxt = fs.readFileSync(path.join(rootDir, 'public/robots.txt'), 'utf8');

    const hasAdSenseScript = indexHtml.includes('ca-pub-709465335735977');
    const hasAdSenseMeta = indexHtml.includes('<meta name="google-adsense-account" content="ca-pub-709465335735977">');
    const hasAdsTxt = adsTxt.includes('google.com, pub-709465335735977, DIRECT, f08c47fec0942fa0');
    const robotsAllowsGoogle = !robotsTxt.includes('Disallow: /') || robotsTxt.includes('Allow: /');

    console.log(`   - AdSense Script in index.html: ${hasAdSenseScript ? '✓ Valid' : '❌ Missing'}`);
    console.log(`   - AdSense Account Meta Tag:     ${hasAdSenseMeta ? '✓ Valid' : '❌ Missing'}`);
    console.log(`   - ads.txt Publisher ID:         ${hasAdsTxt ? '✓ Valid' : '❌ Missing'}`);
    console.log(`   - robots.txt Crawler Access:    ${robotsAllowsGoogle ? '✓ Valid' : '❌ Blocked'}`);

    console.log('\n===============================================================');
    console.log('🏁 AUDIT COMPLETE');
    console.log('===============================================================\n');
}

runAudit().catch(err => console.error(err));
