import Link from 'next/link';
import Button from '@/components/ui/Button';
import '../page.css';

export default function FeaturesPage() {
    const features = [
        {
            icon: '💡',
            title: 'Realtime Lighting',
            description: 'Achieve photorealism in huge open world environments with a completely streamlined flow for level design. Immediately test your lighting in realtime — no baking required.',
            highlights: ['Global Illumination', 'PBR Workflow', 'Dynamic Shadows', 'Light Probes'],
        },
        {
            icon: '💥',
            title: 'Dynamic Destruction',
            description: 'CRYENGINE packs a complete physics solution out of the box. Take complete control over physics to bring your world and gameplay to life.',
            highlights: ['Rigid Body Physics', 'Soft Body Simulation', 'Destructible Objects', 'Ragdoll Physics'],
        },
        {
            icon: '✨',
            title: 'Powerful Particles',
            description: 'Handle complex and expensive effects with ease. Build stunning worlds for gamers to explore with unparalleled performance.',
            highlights: ['GPU Particles', 'Weather Systems', 'Fire & Smoke', 'Magic Effects'],
        },
        {
            icon: '🎭',
            title: 'Astonishing Animations',
            description: 'Uniting the most scalable, technically advanced animation and rendering systems to deliver realistic results in realtime.',
            highlights: ['Motion Matching', 'Blend Spaces', 'IK Systems', 'Facial Animation'],
        },
        {
            icon: '🎮',
            title: 'Cross-Platform Support',
            description: 'Supporting all of today\'s high end platforms. Develop for PC, Xbox, Playstation, Oculus, and many more.',
            highlights: ['Windows', 'Xbox Series X/S', 'PlayStation 5', 'VR Platforms'],
        },
        {
            icon: '🛠️',
            title: 'Fully-Featured Editor',
            description: 'The CRYENGINE sandbox editor is a complete suite of tools. An all-in-one platform that puts the power to create stunning experiences at your fingertips.',
            highlights: ['Visual Scripting', 'Terrain Editor', 'Asset Browser', 'Live Debugging'],
        },
        {
            icon: '🎵',
            title: 'Audio Translation Layer',
            description: 'Use CRYENGINE\'s exclusive Audio Translation Layer that allows you to choose the middleware you want, when you want.',
            highlights: ['Wwise Support', 'FMOD Support', 'Custom Middleware', '3D Audio'],
        },
        {
            icon: '🌍',
            title: 'Massive Open Worlds',
            description: 'Create vast, seamless open worlds with advanced streaming technology and level-of-detail systems.',
            highlights: ['Terrain System', 'Vegetation Tools', 'Ocean Rendering', 'Weather System'],
        },
    ];

    return (
        <div className="content-page">
            <section className="page-hero">
                <div className="container">
                    <h1>Features</h1>
                    <p>Everything you need to create fully immersive gaming experiences</p>
                </div>
            </section>

            <section className="features-section">
                <div className="container">
                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-card">
                                <div className="feature-icon">{feature.icon}</div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                                <ul className="feature-highlights">
                                    {feature.highlights.map((highlight, i) => (
                                        <li key={i}>{highlight}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="cta-section">
                <div className="container">
                    <h2>Ready to Get Started?</h2>
                    <p>Download CRYENGINE and start creating your dream game today.</p>
                    <Link href="/download">
                        <Button size="lg">Download Now</Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}
