import Link from 'next/link';
import '../page.css';

export default function SupportPage() {
    const faqs = [
        {
            category: 'Getting Started',
            questions: [
                { q: 'How do I download CRYENGINE?', a: 'Visit our Download page and create a free account to access the latest version.' },
                { q: 'What are the system requirements?', a: 'Windows 10/11, 8GB RAM minimum (16GB recommended), DirectX 11 compatible GPU with 2GB VRAM.' },
                { q: 'Is CRYENGINE free to use?', a: 'Yes! CRYENGINE is free to download and use. 5% royalty applies when you ship, with the first $5K revenue royalty-free.' },
            ],
        },
        {
            category: 'Technical Support',
            questions: [
                { q: 'Where can I find documentation?', a: 'Our comprehensive documentation is available in the Documentation section.' },
                { q: 'How do I report bugs?', a: 'Please report bugs through our GitHub repository or contact support directly.' },
                { q: 'Is there a community forum?', a: 'Join our Discord server to connect with other developers and get community support.' },
            ],
        },
        {
            category: 'Licensing',
            questions: [
                { q: 'What is the royalty structure?', a: '5% royalty on gross revenue after the first $5,000 per project per year.' },
                { q: 'Can I use CRYENGINE for commercial projects?', a: 'Yes, CRYENGINE can be used for both personal and commercial projects.' },
                { q: 'What about enterprise licensing?', a: 'Custom enterprise licenses are available. Contact our enterprise team for details.' },
            ],
        },
    ];

    return (
        <div className="content-page">
            <section className="page-hero">
                <div className="container">
                    <h1>Support</h1>
                    <p>Explore our guides for answers to the most commonly-asked questions</p>
                </div>
            </section>

            <section style={{ padding: 'var(--spacing-3xl) 0' }}>
                <div className="container">
                    <div className="support-grid">
                        <div className="support-card">
                            <h3>📚 Documentation</h3>
                            <p>Detailed documentation of all editor tools and features</p>
                            <Link href="/docs">Browse Documentation →</Link>
                        </div>
                        <div className="support-card">
                            <h3>🎓 Tutorials</h3>
                            <p>Video examples to get you started with the interface and workflows</p>
                            <Link href="/tutorials">Watch Tutorials →</Link>
                        </div>
                        <div className="support-card">
                            <h3>💬 Community</h3>
                            <p>Join the discussion and be part of the CRYENGINE community</p>
                            <a href="https://discord.com" target="_blank" rel="noopener noreferrer">Join Discord →</a>
                        </div>
                        <div className="support-card">
                            <h3>📧 Contact</h3>
                            <p>Get in touch with our support team for assistance</p>
                            <Link href="/contact">Contact Support →</Link>
                        </div>
                    </div>

                    <div className="faq-section">
                        <h2>Frequently Asked Questions</h2>
                        {faqs.map((category, index) => (
                            <div key={index} className="faq-category">
                                <h3>{category.category}</h3>
                                <div className="faq-list">
                                    {category.questions.map((item, i) => (
                                        <div key={i} className="faq-item">
                                            <h4>{item.q}</h4>
                                            <p>{item.a}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
