import Link from 'next/link';
import '../page.css';

export default function DocsPage() {
    const docCategories = [
        {
            title: 'Getting Started',
            icon: '🚀',
            links: [
                'Installation Guide',
                'First Steps',
                'Interface Overview',
                'Creating Your First Project',
            ],
        },
        {
            title: 'Editor Tools',
            icon: '🛠️',
            links: [
                'Sandbox Editor',
                'Asset Browser',
                'Terrain Editor',
                'Material Editor',
            ],
        },
        {
            title: 'Programming',
            icon: '💻',
            links: [
                'C++ API Reference',
                'Scripting Guide',
                'Entity System',
                'Game Logic',
            ],
        },
        {
            title: 'Graphics & Rendering',
            icon: '🎨',
            links: [
                'Lighting System',
                'Particle Effects',
                'Post Processing',
                'Shaders',
            ],
        },
        {
            title: 'Animation',
            icon: '🎭',
            links: [
                'Character Setup',
                'Animation Graph',
                'Blend Spaces',
                'IK System',
            ],
        },
        {
            title: 'Audio',
            icon: '🎵',
            links: [
                'Audio System Overview',
                'Wwise Integration',
                'FMOD Integration',
                '3D Sound',
            ],
        },
    ];

    return (
        <div className="content-page">
            <section className="page-hero">
                <div className="container">
                    <h1>Documentation</h1>
                    <p>Detailed documentation of all editor tools and features</p>
                </div>
            </section>

            <section style={{ padding: 'var(--spacing-3xl) 0' }}>
                <div className="container">
                    <div className="docs-grid">
                        {docCategories.map((category, index) => (
                            <div key={index} className="docs-card">
                                <div className="docs-icon">{category.icon}</div>
                                <h3>{category.title}</h3>
                                <ul className="docs-links">
                                    {category.links.map((link, i) => (
                                        <li key={i}>
                                            <a href="#">{link}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="docs-search" style={{ marginTop: 'var(--spacing-3xl)', textAlign: 'center' }}>
                        <h2>Can't find what you're looking for?</h2>
                        <p>Try searching our documentation or ask the community.</p>
                        <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'center', marginTop: 'var(--spacing-lg)' }}>
                            <Link href="/support">Visit Support</Link>
                            <span>|</span>
                            <a href="https://discord.com" target="_blank" rel="noopener noreferrer">Join Discord</a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
