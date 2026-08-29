import { articles } from '../src/tools/articleRegistry.js';
import { tools, categories } from '../src/tools/toolRegistry.js';

console.log('=== ALL ARTICLES (' + articles.length + ') ===');
articles.forEach(a => {
    console.log(`[ARTICLE] id: ${a.id} | slug: ${a.slug} | toolId: ${a.toolId} | title: "${a.title}"`);
});

console.log('\n=== ALL CATEGORIES (' + categories.length + ') ===');
categories.forEach(c => {
    console.log(`[CATEGORY] id: ${c.id} | name: "${c.name}" | desc: "${c.description}"`);
});

console.log('\n=== RELEVANT TOOLS FOR GSC LIST ===');
const targetToolIds = ['bmiCalculator', 'regexTester', 'imageConverter', 'pdfSplit', 'sipCalculator', 'cgpaCalculator', 'pomodoroTimer', 'pdfMerge', 'imageToPdf', 'emiCalculator'];
tools.filter(t => targetToolIds.includes(t.id)).forEach(t => {
    console.log(`[TOOL] id: ${t.id} | slug: ${t.slug} | name: "${t.name}" | desc: "${t.description}" | seoTitle: "${t.seoTitle || 'N/A'}" | seoDesc: "${t.seoDescription || 'N/A'}"`);
});
