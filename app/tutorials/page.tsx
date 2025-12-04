import Link from 'next/link';
import '../page.css';

export default function TutorialsPage() {
    const tutorials = [
        {
            title: 'Getting Started with CRYENGINE',
            duration: '15:30',
            level: 'Beginner',
            description: 'Learn the basics of CRYENGINE interface and workflow.',
        },
        {
            title: 'Creating Your First Level',
            duration: '25:45',
            level: 'Beginner',
            description: 'Step-by-step guide to creating a simple game level.',
        },
        {
            title: 'Lighting and Atmosphere',
            duration: '18:20',
            level: 'Intermediate',
            description: 'Master the art of lighting and creating atmospheric scenes.',
        },
        {
            title: 'Character Animation Setup',
            duration: '32:10',
            level: 'Intermediate',
            description: 'Import and set up character animations in CRYENGINE.',
        },
        {
            title: 'Advanced Particle Effects',
            duration: '28:55',
            level: 'Advanced',
            description: 'Create stunning visual effects using the particle system.',
        },
        {
            title: 'C++ Game Logic Programming',
            duration: '45:00',
            level: 'Advanced',
            description: 'Implement custom game logic using C++ and the CRYENGINE API.',
        },
    ];

    return (
        <div className="content-page">
            <section className="page-hero">
                <div className="container">
                    <h1>Tutorials</h1>
                    <p>Video examples to get you started with the interface and workflows</p>
                </div>
            </section>

            <section style={{ padding: 'var(--spacing-3xl) 0' }}>
                <div className="container">
                    <div className="tutorials-grid">
                        {tutorials.map((tutorial, index) => (
                            <div key={index} className="tutorial-card">
                                <div className="tutorial-thumbnail">
                                    <div className="play-button">▶</div>
                                    <span className="tutorial-duration">{tutorial.duration}</span>
                                </div>
                                <div className="tutorial-content">
                                    <div className="tutorial-header">
                                        <h3>{tutorial.title}</h3>
                                        <span className={`level-badge level-${tutorial.level.toLowerCase()}`}>
                                            {tutorial.level}
                                        </span>
                                    </div>
                                    <p>{tutorial.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="tutorial-categories" style={{ marginTop: 'var(--spacing-3xl)' }}>
                        <h2>Browse by Category</h2>
                        <div className="category-tags">
                            <span className="tag">All Tutorials</span>
                            <span className="tag">Beginner</span>
                            <span className="tag">Intermediate</span>
                            <span className="tag">Advanced</span>
                            <span className="tag">Lighting</span>
                            <span className="tag">Animation</span>
                            <span className="tag">Programming</span>
                            <span className="tag">Effects</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
