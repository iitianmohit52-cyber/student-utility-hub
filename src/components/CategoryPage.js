import { tools, categories } from '../tools/toolRegistry.js';
import { articles } from '../tools/articleRegistry.js';
import { createToolCard } from '../utils/dom.js';
import { navigate } from '../router.js';
import { injectJSONLDSchemas } from './SEOContentEngine.js';
import { initScrollReveal } from '../utils/scrollReveal.js';

export const renderCategoryPage = (container, category) => {
    const catTools = tools.filter(t => t.category === category.id);
    const catName = category.name;
    const catArticles = articles.filter(a => a.category === category.id);

    // Set page SEO metadata dynamically
    document.title = category.seoTitle || `${catName} - Free Client-Side Utilities | Student Utility Hub`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
        metaDesc.setAttribute('content', category.seoDescription || category.description || `Browse our free online ${catName} matching highest productivity, speed, and privacy standards.`);
    }

    // Inject Category Schemas
    injectJSONLDSchemas(category, true);

    // Category-Specific Details
    let categoryWhyItMatters = '';
    let categoryUseCases = '';
    let categoryFaqs = [];

    if (category.id === 'pdf') {
        categoryWhyItMatters = 'Managing PDF documents is a daily necessity for academic submissions, official applications, and business contracts. Traditional online tools upload confidential files to remote servers, exposing private records. Our offline-capable PDF suite provides a safe, browser-native container to split, merge, compress, protect, and sign documents securely with zero server uploads.';
        categoryUseCases = `
            <li><strong>Thesis & Report Compilation:</strong> Merging separate title pages, literature reviews, methodology chapters, and appendices into a single unified PDF document.</li>
            <li><strong>Portal Upload Optimization:</strong> Compressing large scanned research documents and identity proofs to satisfy strict university or government portal limits (often under 2MB).</li>
            <li><strong>Page Extraction & Splitting:</strong> Extracting specific chapters or single signature pages from extensive legal contracts and textbooks.</li>
            <li><strong>Paperless Document Signing:</strong> Drawing and placing electronic signatures directly onto agreements on canvas with zero cloud storage.</li>
        `;
        categoryFaqs = [
            {
                q: 'Are my uploaded PDF files uploaded or stored on your servers?',
                a: 'No. All PDF tools on Student Utility Hub execute 100% locally inside your web browser memory using WebAssembly and JavaScript binary streams. Your files never leave your device.'
            },
            {
                q: 'Will compressing or merging PDFs degrade vector text clarity?',
                a: 'No. Our PDF engine copies vector typography, embedded font subsets, and vector graphics directly without rasterization, preserving crisp readability across all screen resolutions.'
            },
            {
                q: 'How large of a PDF file can I process in the browser?',
                a: 'Because processing runs client-side, the file size limit is governed by your device\'s available RAM. Modern desktop and mobile browsers easily handle documents with hundreds of pages.'
            },
            {
                q: 'Can I process password-protected PDF files?',
                a: 'If a PDF has an owner or user password, use our PDF Unlocker first to decrypt the document before performing split, merge, or compression operations.'
            }
        ];
    } else if (category.id === 'image') {
        categoryWhyItMatters = 'High-resolution smartphone photos and graphics are vital for modern communication, but large file weights slow down websites and exceed form upload caps. Our Image tools convert, crop, compress, watermark, and isolate backgrounds natively in the browser, guaranteeing fast processing with zero privacy compromises.';
        categoryUseCases = `
            <li><strong>Photo Compression:</strong> Reducing high-res student photos and passport scans to under 100KB to meet strict online admission portal limits.</li>
            <li><strong>Graphic Asset Creation:</strong> Removing background color ranges to output transparent PNG icons and logos for presentations.</li>
            <li><strong>Format Transcoding:</strong> Converting heavy PNG files to modern WebP format for optimal website load performance and Core Web Vitals scores.</li>
            <li><strong>Content Protection:</strong> Overlaying customizable copyright text watermarks across photography portfolios.</li>
        `;
        categoryFaqs = [
            {
                q: 'Which image format offers the best compression for websites?',
                a: 'WebP is currently the most efficient web image format, offering 25%–35% smaller file sizes than JPEG at equivalent visual quality while supporting transparency.'
            },
            {
                q: 'Will compressing an image reduce its dimensions?',
                a: 'Image compression reduces file byte weight without altering pixel dimensions. If you need to change pixel width and height, use our Image Resizer tool.'
            },
            {
                q: 'Can I convert PNG images with transparent backgrounds to JPEG?',
                a: 'Yes, but keep in mind that JPEG does not support alpha transparency, so transparent background areas will automatically be filled with white.'
            },
            {
                q: 'Are my private photos uploaded to a cloud database?',
                a: 'No. All image resizing, compression, cropping, and background removal run 100% locally via HTML5 Canvas in your web browser.'
            }
        ];
    } else if (category.id === 'developer') {
        categoryWhyItMatters = 'Software developers and system architects require fast, secure utilities to format code, parse tokens, and generate test data without sending sensitive API payloads or keys to third-party cloud servers. Our Developer suite provides offline tools to format JSON/SQL/XML, generate secure UUID keys, decode JWT claims, and compute cryptographic hashes.';
        categoryUseCases = `
            <li><strong>Debugging API Payloads:</strong> Formatting minified REST API JSON responses into readable hierarchies with syntax validation.</li>
            <li><strong>Database Structuring:</strong> Beautifying complex multi-table SQL queries with standard keyword capitalization and indentation.</li>
            <li><strong>Auth Token Inspection:</strong> Decoding JWT headers and claims to verify expiration dates and user scopes locally.</li>
            <li><strong>Security Testing:</strong> Computing NIST-compliant SHA-256 and MD5 cryptographic hashes for software checksum validation.</li>
        `;
        categoryFaqs = [
            {
                q: 'Is it safe to format JSON containing private API keys or auth tokens?',
                a: 'Yes. Our JSON formatter and JWT decoder run 100% locally in your browser memory via the native JavaScript V8 engine. Zero data is transmitted across the network.'
            },
            {
                q: 'Are the generated UUIDs cryptographically random?',
                a: 'Yes. Our UUID generator complies with RFC 4122 v4 specifications, using the browser\'s cryptographically secure Web Cryptography API (`crypto.randomUUID()`).'
            },
            {
                q: 'Which hashing algorithms are supported for checksum verification?',
                a: 'Our Hash Generator computes MD5, SHA-1, SHA-256, and SHA-512 hashes simultaneously in real time.'
            },
            {
                q: 'Can the CSS and JS minifiers be used for production build preparation?',
                a: 'Yes. The minification tools strip comments, normalize whitespace, and compress code syntax for lightweight deployment.'
            }
        ];
    } else if (category.id === 'calculator') {
        categoryWhyItMatters = 'Financial budgeting, tax planning, and academic scoring require high mathematical accuracy and instantaneous scenario comparisons. Our Calculator suite evaluates loans, compounding wealth returns, GST inclusive/exclusive rates, semester grade points, and trip fuel expenses programmatically in real time.';
        categoryUseCases = `
            <li><strong>Invoice Tax Calculation:</strong> Adding or extracting 18% GST elements from billing statements instantly.</li>
            <li><strong>Home & Education Loan Planning:</strong> Estimating monthly EMIs and total interest payouts across variable loan tenures.</li>
            <li><strong>Long-Term Wealth Modeling:</strong> Simulating future compounding returns from monthly Systematic Investment Plans (SIP).</li>
            <li><strong>Academic Score Conversion:</strong> Converting semester CGPA and grade points to standardized percentages using official university multipliers.</li>
        `;
        categoryFaqs = [
            {
                q: 'How accurate are the financial calculation formulas?',
                a: 'All calculators use standard mathematical amortization and compounding formulas verified against banking and academic benchmarks, accurate to two decimal places.'
            },
            {
                q: 'What is the difference between GST Inclusive and Exclusive calculation?',
                a: 'GST Exclusive adds tax to a pre-tax base amount. GST Inclusive extracts the embedded tax component from a gross total amount.'
            },
            {
                q: 'How does compounding frequency impact investment returns in the CI calculator?',
                a: 'More frequent compounding (e.g. monthly vs. annually) generates slightly higher returns because interest earned in earlier periods begins earning interest sooner.'
            },
            {
                q: 'Are calculation inputs saved or sent to any server?',
                a: 'No. All mathematical evaluations run locally on your device in real time with zero server logging.'
            }
        ];
    } else if (category.id === 'text') {
        categoryWhyItMatters = 'Digital content creation, coding, and academic writing demand fast text transformation utilities. Our Text suite cleans formatting noise, counts words, converts typographical casing, compares document diffs, and generates scannable QR codes instantly.';
        categoryUseCases = `
            <li><strong>Essay Word Count & Reading Time:</strong> Monitoring essay word boundaries and estimated presentation speaking duration.</li>
            <li><strong>Text Formatting Sanitization:</strong> Stripping messy HTML tags and redundant whitespace from copied copy.</li>
            <li><strong>Typography Casing Conversion:</strong> Transforming text into Title Case, camelCase, UPPERCASE, and kebab-case.</li>
            <li><strong>Document Comparison:</strong> Comparing two text versions line-by-line with visual diff highlighting.</li>
        `;
        categoryFaqs = [
            {
                q: 'How does the Word Counter calculate reading time?',
                a: 'Reading time is estimated using standard adult reading speed benchmarks of 200 words per minute (WPM).'
            },
            {
                q: 'Does the Base64 tool support international Unicode text and emojis?',
                a: 'Yes. Our Base64 encoder and decoder implement full UTF-8 byte stream encoding to prevent surrogate pair corruption on emojis and special characters.'
            },
            {
                q: 'Can the Duplicate Line Remover handle case-insensitive lists?',
                a: 'Yes. You can toggle case sensitivity and empty line removal when deduplicating text lists.'
            },
            {
                q: 'Are generated QR codes permanent and free?',
                a: 'Yes. Generated QR codes contain raw direct payload data (like URLs or plain text) and never expire.'
            }
        ];
    } else if (category.id === 'student') {
        categoryWhyItMatters = 'Academic success requires specialized tools that structure study schedules, eliminate digital distractions, and format research bibliographies accurately. These student utilities help maintain cognitive focus with Pomodoro cycles, generate APA/MLA citations, and standardize grade point scales across global education systems.';
        categoryUseCases = `
            <li><strong>Deep Study Routines:</strong> Running 25-minute Pomodoro focus intervals with restorative short breaks.</li>
            <li><strong>Academic Citations:</strong> Generating standardized APA 7th, MLA 9th, and Chicago references for bibliographies.</li>
            <li><strong>Grade Scale Conversion:</strong> Standardizing international grades between 4.0, 5.0, and 10.0 GPA scales.</li>
            <li><strong>Exam & Lab Timing:</strong> Measuring precise countdowns and stopwatch split laps during practice tests.</li>
        `;
        categoryFaqs = [
            {
                q: 'What citation styles are supported by the Citation Generator?',
                a: 'The Citation Generator supports APA 7th Edition, MLA 9th Edition, and Chicago 17th Edition bibliography formatting.'
            },
            {
                q: 'Can I customize the work and break durations on the Pomodoro Timer?',
                a: 'Yes. You can customize the focus interval (e.g. 25 or 50 minutes), short break, and long break intervals in the settings.'
            },
            {
                q: 'How does the GPA Scale Converter normalize different grading systems?',
                a: 'The tool uses proportional normalization formulas to map scores between 4.0, 5.0, and 10.0 grade point scales.'
            },
            {
                q: 'Does the Pomodoro timer continue running if I switch tabs?',
                a: 'Yes. The timer uses browser timestamp difference calculation to ensure accurate timekeeping even when running in background tabs.'
            }
        ];
    } else if (category.id === 'media') {
        categoryWhyItMatters = 'Working with audio clips and video recordings often involves bloated desktop editors or risky cloud conversion websites. Our Media suite uses the browser Web Audio API and WebAssembly pipelines to transcode video files and trim audio waveforms locally without watermarks or file size caps.';
        categoryUseCases = `
            <li><strong>Custom Audio Trimming:</strong> Slicing specific sound bites and creating phone ringtones with millisecond precision.</li>
            <li><strong>Voice Recording Conversion:</strong> Transcoding smartphone voice memos to uncompressed WAV format for editing.</li>
            <li><strong>Web Video Optimization:</strong> Converting video recordings into web-ready MP4 or WebM formats client-side.</li>
        `;
        categoryFaqs = [
            {
                q: 'Which audio formats are supported for trimming and conversion?',
                a: 'The Audio Trimmer and Converter support MP3, WAV, AAC, OGG, and WebM audio files, exporting high-fidelity 16-bit PCM WAV audio.'
            },
            {
                q: 'Does trimming an audio file reduce sound quality?',
                a: 'No. The slicing engine extracts audio sample frames directly without re-compression degradation.'
            },
            {
                q: 'Are my audio or video recordings uploaded to a server?',
                a: 'No. All audio decoding, slicing, and video format processing execute 100% locally in your browser memory.'
            },
            {
                q: 'What video formats can be converted in the browser?',
                a: 'The Video Converter uses the browser MediaRecorder API to transcode video streams into standard WebM and MP4 formats.'
            }
        ];
    } else {
        categoryWhyItMatters = 'Explore our complete collection of 77+ free, browser-native online utilities for document management, image optimization, coding, finance calculations, and student productivity.';
        categoryUseCases = `
            <li><strong>Document Productivity:</strong> Managing, converting, and compressing PDF files.</li>
            <li><strong>Media Optimization:</strong> Resizing, compressing, and transcoding images and audio.</li>
            <li><strong>Developer Utilities:</strong> Formatting code, testing regex, and generating cryptographic hashes.</li>
            <li><strong>Everyday Math:</strong> Calculating loans, taxes, investments, and academic grade conversions.</li>
        `;
        categoryFaqs = [
            {
                q: 'Are all tools on Student Utility Hub free to use?',
                a: 'Yes. Every tool is 100% free with no subscriptions, trials, paywalls, or usage caps.'
            },
            {
                q: 'Do I need to sign up or create an account?',
                a: 'No. All utilities run instantly in your web browser with zero account registration.'
            },
            {
                q: 'Are my files and data processed securely?',
                a: 'Yes. Our tools operate client-side in your web browser sandbox, keeping your data confidential.'
            }
        ];
    }

    // Guides HTML for category if available
    let categoryGuidesHTML = '';
    if (catArticles.length > 0) {
        categoryGuidesHTML = `
            <section style="margin-bottom: 3.5rem;">
                <h2 style="font-size: 1.6rem; margin-bottom: 1.5rem; color: var(--text-primary); font-weight: 700;">Educational Guides & Tutorials in ${catName}</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem;">
                    ${catArticles.map(art => `
                        <div class="tool-card" style="display: flex; flex-direction: column; justify-content: space-between; padding: 1.5rem;">
                            <div>
                                <div style="display: flex; justify-content: space-between; margin-bottom: 0.75rem;">
                                    <span style="background: var(--primary-light); color: var(--primary-color); padding: 0.2rem 0.6rem; border-radius: 50px; font-size: 0.75rem; font-weight: 600;">${art.type.toUpperCase()}</span>
                                    <span style="font-size: 0.8rem; color: var(--text-secondary);">${art.readTime}</span>
                                </div>
                                <h3 style="font-size: 1.15rem; color: var(--text-primary); margin: 0 0 0.5rem 0; font-weight: 700; line-height: 1.4;">${art.title}</h3>
                                <p style="font-size: 0.9rem; color: var(--text-secondary); margin: 0 0 1rem 0; line-height: 1.5;">${art.summary}</p>
                            </div>
                            <a href="/guides/${art.slug}" class="tool-button" style="text-decoration: none; display: block; text-align: center;">
                                <span>Read Guide</span>
                                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                            </a>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
    }

    const faqsHTML = categoryFaqs.map(faq => `
        <details style="background: var(--surface-elevated); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--tool-card-border); margin-bottom: 0.75rem;">
            <summary style="font-weight:600; cursor:pointer; color:var(--text-primary); font-size: 1.05rem;">${faq.q}</summary>
            <p style="margin-top:0.75rem; color:var(--text-secondary); line-height:1.6; font-size: 0.95rem;">${faq.a}</p>
        </details>
    `).join('');

    container.innerHTML = `
        <div class="category-page-container">
            <!-- Breadcrumbs -->
            <nav class="breadcrumb" style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.5rem; font-weight: 500;">
                <a href="/">Home</a> &gt; 
                <span style="color: var(--text-primary);">${catName}</span>
            </nav>

            <!-- Category Hero -->
            <header class="category-hero" style="margin-bottom: 2rem; text-align: left; padding: 2.5rem 2rem; background: var(--surface-elevated); border-radius: var(--radius-lg); border: 1px solid var(--tool-card-border);">
                <div style="font-size: 3rem; margin-bottom: 1rem;">${category.icon || '🛠️'}</div>
                <h1 style="font-size: 2.4rem; margin: 0 0 0.75rem 0; font-weight: 800; color: var(--text-primary);">${catName}</h1>
                <p style="font-size: 1.15rem; color: var(--text-secondary); margin: 0; max-width: 800px; line-height: 1.6;">
                    ${category.description} Free, client-side, secure, and fast utilities.
                </p>
            </header>

            <!-- EEAT Authority Indicators -->
            <div style="background: rgba(52, 152, 219, 0.05); border-left: 4px solid var(--primary-color); padding: 1.5rem; border-radius: var(--radius-md); margin-bottom: 2.5rem;">
                <h3 style="margin: 0 0 0.75rem 0; font-size: 1.15rem; color: var(--text-primary); font-weight: 700;">Why This Category Matters</h3>
                <p style="margin: 0; font-size: 0.95rem; color: var(--text-secondary); line-height: 1.6;">
                    ${categoryWhyItMatters}
                </p>
            </div>

            <!-- Best Use Cases -->
            <section style="margin-bottom: 3rem;">
                <h3 style="font-size: 1.35rem; margin-bottom: 1rem; color: var(--text-primary); font-weight: 700;">Common Real-World Use Cases</h3>
                <ul style="line-height: 1.8; color: var(--text-secondary); padding-left: 1.5rem; font-size: 1rem;">
                    ${categoryUseCases}
                </ul>
            </section>

            <!-- Grid of Tools -->
            <section style="margin-bottom: 3.5rem;">
                <div class="category-tools-header" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.5rem;">
                    <div>
                        <h2 style="font-size: 1.6rem; color: var(--text-primary); font-weight: 700; margin: 0 0 0.25rem 0;">Available Tools in ${catName}</h2>
                        <span class="category-tool-count-badge" id="categoryToolCount" style="font-size: 0.9rem; color: var(--text-secondary);">Showing ${catTools.length} of ${catTools.length} utilities</span>
                    </div>
                    <div class="category-search-box" style="position: relative; max-width: 320px; width: 100%;">
                        <span style="position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); font-size: 0.95rem; color: var(--text-muted);" aria-hidden="true">🔍</span>
                        <input type="text" id="categoryToolSearch" placeholder="Filter ${catName} tools..." aria-label="Filter ${catName} tools" style="width: 100%; padding: 0.6rem 1rem 0.6rem 2.4rem; border-radius: var(--radius-md, 10px); border: 1px solid var(--tool-card-border); background: var(--surface-color); color: var(--text-primary); font-size: 0.9rem;" />
                    </div>
                </div>
                <div class="tool-grid" id="categoryToolsGrid"></div>
                <div id="categoryToolsEmpty" style="display: none; text-align: center; padding: 3rem 1rem; background: var(--surface-color); border: 1px dashed var(--tool-card-border); border-radius: var(--radius-lg); margin-top: 1rem;">
                    <div style="font-size: 2.5rem; margin-bottom: 0.5rem;" aria-hidden="true">🔍</div>
                    <h3 style="font-size: 1.2rem; color: var(--text-primary); margin: 0 0 0.5rem 0;">No tools match your filter</h3>
                    <p style="color: var(--text-secondary); font-size: 0.9rem; margin: 0 0 1rem 0;">Try a different keyword or reset to view all tools.</p>
                    <button type="button" id="clearCategoryFilterBtn" class="btn-primary" style="padding: 0.5rem 1.25rem; font-size: 0.88rem; border-radius: var(--radius-md);">Reset Filter</button>
                </div>
            </section>

            <!-- Category Guides Section -->
            ${categoryGuidesHTML}

            <!-- Category FAQS Section -->
            <section class="category-faqs-section" style="margin-bottom: 4rem; padding-top: 3rem; border-top: 1px solid var(--tool-card-border);">
                <h3 style="font-size: 1.5rem; margin-bottom: 1.5rem; color: var(--text-primary); font-weight: 700;">Frequently Asked Questions: ${catName}</h3>
                <div class="category-faqs-list">
                    ${faqsHTML}
                </div>
            </section>

            <!-- Related Categories -->
            <section style="padding-top: 2rem; border-top: 1px solid var(--tool-card-border);">
                <h3 style="font-size: 1.4rem; margin-bottom: 1.2rem; color: var(--text-primary); font-weight: 700;">Explore Other Tool Categories</h3>
                <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                    ${categories.filter(c => c.id !== category.id && c.id !== 'all').map(c => `
                        <a href="${c.id === 'calculator' ? '/calculators' : `/${c.id}-tools`}" class="secondary-button" style="text-decoration:none; display:flex; align-items:center; gap:0.5rem; padding:0.6rem 1.2rem;">
                            <span>${c.icon}</span> <span>${c.name}</span>
                        </a>
                    `).join('')}
                </div>
            </section>
        </div>
    `;

    // Populate Tool Cards with Live Filter Engine
    const grid = container.querySelector('#categoryToolsGrid');
    const emptyState = container.querySelector('#categoryToolsEmpty');
    const countBadge = container.querySelector('#categoryToolCount');
    const searchInput = container.querySelector('#categoryToolSearch');
    const clearFilterBtn = container.querySelector('#clearCategoryFilterBtn');

    const renderTools = (filteredTools) => {
        if (!grid) return;
        grid.innerHTML = '';
        if (filteredTools.length === 0) {
            if (emptyState) emptyState.style.display = 'block';
            grid.style.display = 'none';
        } else {
            if (emptyState) emptyState.style.display = 'none';
            grid.style.display = 'grid';
            filteredTools.forEach(tool => {
                const card = createToolCard(tool);
                const btn = card.querySelector('.tool-button');
                if (btn) {
                    btn.onclick = (e) => {
                        e.preventDefault();
                        navigate(`/tools/${tool.slug}`);
                    };
                }
                grid.appendChild(card);
            });
        }
        if (countBadge) {
            countBadge.textContent = `Showing ${filteredTools.length} of ${catTools.length} utilities`;
        }
    };

    renderTools(catTools);

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const q = e.target.value.trim().toLowerCase();
            if (!q) {
                renderTools(catTools);
            } else {
                const filtered = catTools.filter(t => 
                    t.name.toLowerCase().includes(q) ||
                    t.description.toLowerCase().includes(q) ||
                    (t.keywords && t.keywords.some(k => k.toLowerCase().includes(q)))
                );
                renderTools(filtered);
            }
        });
    }

    if (clearFilterBtn) {
        clearFilterBtn.addEventListener('click', () => {
            if (searchInput) {
                searchInput.value = '';
                renderTools(catTools);
                searchInput.focus();
            }
        });
    }

    // Intercept Guide Links
    container.querySelectorAll('a[href^="/guides/"]').forEach(link => {
        link.onclick = (e) => {
            e.preventDefault();
            navigate(link.getAttribute('href'));
        };
    });

    initScrollReveal(container);
};
