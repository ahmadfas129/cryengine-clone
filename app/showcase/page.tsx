import Link from 'next/link';
import Button from '@/components/ui/Button';
import '../page.css';

export default function ShowcasePage() {
    const games = [
        {
            title: 'Kingdom Come: Deliverance',
            studio: 'Warhorse Studios',
            description: 'A story-driven open-world RPG that immerses you in an epic adventure in the Holy Roman Empire.',
            gradient: 'linear-gradient(135deg, #1a1a2e, #16213e)',
        },
        {
            title: 'Prey',
            studio: 'Arkane Studios',
            description: 'A first-person sci-fi action game from Arkane Studios, the award-winning creators of the Dishonored franchise.',
            gradient: 'linear-gradient(135deg, #0f2027, #203a43)',
        },
        {
            title: 'Hunt: Showdown',
            studio: 'Crytek',
            description: 'A competitive first-person PvP bounty hunting game with heavy PvE elements, from the makers of Crysis.',
            gradient: 'linear-gradient(135deg, #2c3e50, #3498db)',
        },
        {
            title: 'Sniper Ghost Warrior 3',
            studio: 'CI Games',
            description: 'The first AAA, open-world sniping experience, featuring realistic ballistics and environmental effects.',
            gradient: 'linear-gradient(135deg, #232526, #414345)',
        },
        {
            title: 'Wolcen: Lords of Mayhem',
            studio: 'Wolcen Studio',
            description: 'A dynamic hack and slash action RPG with a unique and twisted universe.',
            gradient: 'linear-gradient(135deg, #1e3c72, #2a5298)',
        },
        {
            title: 'Star Citizen',
            studio: 'Cloud Imperium Games',
            description: 'A massively multiplayer online space trading and combat simulation game.',
            gradient: 'linear-gradient(135deg, #000428, #004e92)',
        },
        {
            title: 'Deceit',
            studio: 'Automaton Games',
            description: 'A multiplayer first-person shooter where you wake up in an asylum to the sound of an unfamiliar voice.',
            gradient: 'linear-gradient(135deg, #434343, #000000)',
        },
        {
            title: 'Sniper Ghost Warrior Contracts',
            studio: 'CI Games',
            description: 'A tactical shooter featuring realistic sniping mechanics in challenging environments.',
            gradient: 'linear-gradient(135deg, #141e30, #243b55)',
        },
    ];

    return (
        <div className="content-page">
            <section className="page-hero">
                <div className="container">
                    <h1>Showcase</h1>
                    <p>Discover amazing games and projects built with CRYENGINE</p>
                </div>
            </section>

            <section className="showcase-section">
                <div className="container">
                    <div className="showcase-grid">
                        {games.map((game, index) => (
                            <div key={index} className="showcase-card">
                                <div className="showcase-image" style={{ background: game.gradient }}>
                                    <span className="showcase-title">{game.title}</span>
                                </div>
                                <div className="showcase-info">
                                    <h4>{game.studio}</h4>
                                    <p>{game.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cta-section" style={{ marginTop: 'var(--spacing-3xl)' }}>
                        <h2>Create Your Own Masterpiece</h2>
                        <p>Join the ranks of AAA studios and indie developers using CRYENGINE.</p>
                        <Link href="/download">
                            <Button size="lg">Download CRYENGINE</Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
