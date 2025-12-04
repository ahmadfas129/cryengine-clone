import Link from 'next/link';
import Button from '@/components/ui/Button';
import '../page.css';

export default function RoadmapPage() {
    const roadmapItems = [
        {
            quarter: 'Q1 2025',
            status: 'In Progress',
            items: [
                'Enhanced Visual Scripting System',
                'Improved Asset Pipeline',
                'New Terrain Tools',
                'Performance Optimizations',
            ],
        },
        {
            quarter: 'Q2 2025',
            status: 'Planned',
            items: [
                'Advanced AI Tools',
                'Procedural Generation System',
                'Enhanced Multiplayer Framework',
                'Mobile Platform Support',
            ],
        },
        {
            quarter: 'Q3 2025',
            status: 'Planned',
            items: [
                'Ray Tracing Improvements',
                'New Animation System',
                'Cloud Build Integration',
                'Enhanced VR Support',
            ],
        },
        {
            quarter: 'Q4 2025',
            status: 'Under Consideration',
            items: [
                'Machine Learning Integration',
                'Advanced Water Simulation',
                'Photogrammetry Tools',
                'Blockchain Integration',
            ],
        },
    ];

    return (
        <div className="content-page">
            <section className="page-hero">
                <div className="container">
                    <h1>Roadmap</h1>
                    <p>Planned features and ideas for future versions of CRYENGINE</p>
                </div>
            </section>

            <section style={{ padding: 'var(--spacing-3xl) 0' }}>
                <div className="container">
                    <div className="roadmap-grid">
                        {roadmapItems.map((item, index) => (
                            <div key={index} className="roadmap-card">
                                <div className="roadmap-header">
                                    <h3>{item.quarter}</h3>
                                    <span className={`status-badge status-${item.status.toLowerCase().replace(' ', '-')}`}>
                                        {item.status}
                                    </span>
                                </div>
                                <ul className="roadmap-list">
                                    {item.items.map((feature, i) => (
                                        <li key={i}>{feature}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="roadmap-note">
                        <p>
                            <strong>Note:</strong> This roadmap is subject to change based on community feedback and development priorities.
                            Features may be added, removed, or rescheduled as needed.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
