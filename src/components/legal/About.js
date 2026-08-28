import { LegalPageLayout } from '../ui/LegalPageLayout.js';
import { LegalConfig } from '../../config/legalConfig.js';

export const renderAbout = (container) => {
    const content = `
        <h2>1. About Student Utility Hub</h2>
        <p><strong>${LegalConfig.siteName}</strong> is an independent digital productivity platform created by <strong>${LegalConfig.creatorName}</strong> to provide fast, reliable, accessible, and privacy-conscious online utilities for students, developers, content creators, researchers, and professionals worldwide.</p>
        <p>In modern digital workflows, everyday tasks—such as merging PDF lecture notes, converting image assets, calculating semester grade averages, estimating loan EMIs, or formatting API JSON payloads—frequently require specialized tools. Too often, existing web services require intrusive subscriptions, force unnecessary user account creation, impose artificial file count limits, or transmit private files to remote third-party cloud servers. Student Utility Hub was built as a clean, transparent, and direct alternative.</p>

        <h2>2. Our Core Mission</h2>
        <p>Our mission is anchored on three foundational principles:</p>
        <ul>
            <li><strong>Universal Accessibility:</strong> Providing 100% free utilities without paywalls, subscription tiers, trial periods, or mandatory account registrations.</li>
            <li><strong>Privacy by Design:</strong> Ensuring that data processing occurs directly on the user's local device whenever technically feasible, keeping private documents and calculations confidential.</li>
            <li><strong>Speed & Simplicity:</strong> Delivering lightweight, uncluttered, responsive web applications engineered to run seamlessly across smartphones, tablets, laptops, and desktop computers.</li>
        </ul>

        <h2>3. Technical Architecture & Client-Side Execution</h2>
        <p>Student Utility Hub employs a modern, browser-native computing model. Rather than relying on traditional server-side processing where user files are uploaded over the internet to a centralized database, our platform leverages cutting-edge web technologies:</p>
        <ul>
            <li><strong>WebAssembly & JavaScript Streams:</strong> Execute document compilation, PDF page extraction, merging, and text operations directly within your web browser's isolated memory sandbox.</li>
            <li><strong>HTML5 Canvas 2D & WebGL:</strong> Perform image transcoding, pixel-level color quantization, photo cropping, and background thresholding natively using your local device's graphics processing.</li>
            <li><strong>Web Audio API:</strong> Process, decode, and slice uncompressed PCM audio waveforms directly in your browser without transmitting audio clips over the network.</li>
            <li><strong>Web Cryptography API (SubtleCrypto):</strong> Generate deterministic SHA-256, SHA-512, and cryptographic hash digests using hardware-accelerated cryptographic primitives provided by your web browser.</li>
        </ul>

        <h2>4. Data Privacy & Handling Commitments</h2>
        <p>Because our core tools execute in your browser sandbox, <strong>we do not collect, view, store, or transmit your uploaded files, photos, PDFs, financial numbers, or code snippets to external servers</strong>. What you process on your device stays on your device.</p>
        <p>To enhance your workflow without tracking your identity, we use standard browser <code>localStorage</code> solely to save your local interface preferences (such as Dark/Light theme mode, favorited tools, and recent search history). This data resides exclusively in your browser and can be cleared at any time.</p>

        <h2>5. Technical Limitations & Disclosures</h2>
        <p>We believe in absolute transparency regarding technical capabilities and browser boundaries:</p>
        <ul>
            <li><strong>Device Memory (RAM) Boundaries:</strong> Because processing runs client-side, the maximum file size you can process depends directly on your device's available system RAM and browser memory limits.</li>
            <li><strong>Security Limitations:</strong> Certain legacy proprietary standards—such as Adobe Acrobat's proprietary Standard Security Handler encryption for PDF password protection—cannot be cryptographically enforced purely inside standard client-side browser JavaScript. We explicitly disclose these boundaries on relevant tool interfaces rather than offering misleading security claims.</li>
            <li><strong>Non-Financial Advice:</strong> Financial and tax calculators (including GST, EMI, SIP, and Compound Interest calculators) provide mathematical estimates based on standard formulas. They are intended for educational and planning purposes and do not constitute certified tax, legal, or financial advice.</li>
        </ul>

        <h2>6. Editorial & Mathematical Verification Standards</h2>
        <p>Every calculator, converter, and educational guide published on Student Utility Hub undergoes rigorous verification. Mathematical formulas (such as Equated Monthly Installment amortization, Goods & Services Tax inclusive/exclusive models, WHO Body Mass Index standards, and CBSE/AICTE GPA conversion scales) are verified against official academic, institutional, and government standards.</p>
        <p>Our educational guides are authored to provide genuine step-by-step problem-solving, real worked examples, actionable pro tips, and common pitfall analyses to help users understand the underlying concepts behind each tool.</p>

        <h2>7. About the Creator & Contact</h2>
        <p>Student Utility Hub is conceptualized, engineered, and continuously maintained by <strong>${LegalConfig.creatorName}</strong>. As an independent developer and technologist, Inventor Mohit builds web platforms focused on high performance, clean user interfaces, and pragmatic utility.</p>
        <p>You can learn more about the creator's projects by visiting the <a href="${LegalConfig.portfolioUrl}" target="_blank" rel="noopener noreferrer">Inventor Mohit Portfolio</a>.</p>
        <p>We welcome community feedback, feature suggestions, and bug reports. If you encounter an issue or have an idea for a new tool, please reach out to us:</p>
        <p><strong>Direct Email:</strong> <a href="mailto:${LegalConfig.contactEmail}">${LegalConfig.contactEmail}</a><br>
        <strong>Support & Feedback:</strong> Visit our dedicated <a href="/contact">Contact Page</a>.</p>
    `;

    container.innerHTML = LegalPageLayout({
        title: 'About Us',
        seoTitle: `About Us - ${LegalConfig.siteName}`,
        seoDescription: 'Learn about Student Utility Hub, our creator Inventor Mohit, our mission to provide free browser-native tools, and our client-side privacy architecture.',
        slug: 'about',
        content
    });
};
