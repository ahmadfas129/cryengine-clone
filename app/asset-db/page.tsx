import Link from 'next/link';
import '../page.css';

export default function AssetDatabasePage() {
    const assets = [
        {
            name: 'Sci-Fi Environment Pack',
            type: 'Environment',
            author: 'CryDev Studios',
            downloads: '2.5K',
            rating: 4.8,
        },
        {
            name: 'Character Animation Set',
            type: 'Animation',
            author: 'AnimPro',
            downloads: '1.8K',
            rating: 4.9,
        },
        {
            name: 'Particle Effects Collection',
            type: 'VFX',
            author: 'EffectsWizard',
            downloads: '3.2K',
            rating: 4.7,
        },
        {
            name: 'Medieval Weapons Pack',
            type: 'Props',
            author: 'AssetForge',
            downloads: '1.2K',
            rating: 4.6,
        },
        {
            name: 'Nature Terrain Textures',
            type: 'Textures',
            author: 'TerrainMaster',
            downloads: '4.1K',
            rating: 4.9,
        },
        {
            name: 'UI Elements Kit',
            type: 'UI',
            author: 'UIDesigner',
            downloads: '2.9K',
            rating: 4.5,
        },
    ];

    return (
        <div className="content-page">
            <section className="page-hero">
                <div className="container">
                    <h1>Asset Database</h1>
                    <p>Browse and download community-created assets for your projects</p>
                </div>
            </section>

            <section style={{ padding: 'var(--spacing-3xl) 0' }}>
                <div className="container">
                    <div className="asset-filters">
                        <div className="filter-group">
                            <label>Category:</label>
                            <select>
                                <option>All Categories</option>
                                <option>Environment</option>
                                <option>Characters</option>
                                <option>Props</option>
                                <option>VFX</option>
                                <option>Audio</option>
                                <option>Textures</option>
                                <option>UI</option>
                            </select>
                        </div>
                        <div className="filter-group">
                            <label>Sort by:</label>
                            <select>
                                <option>Most Popular</option>
                                <option>Newest</option>
                                <option>Highest Rated</option>
                                <option>Most Downloaded</option>
                            </select>
                        </div>
                    </div>

                    <div className="assets-grid">
                        {assets.map((asset, index) => (
                            <div key={index} className="asset-card">
                                <div className="asset-preview">
                                    <div className="asset-type-badge">{asset.type}</div>
                                </div>
                                <div className="asset-info">
                                    <h3>{asset.name}</h3>
                                    <p className="asset-author">by {asset.author}</p>
                                    <div className="asset-stats">
                                        <span>⭐ {asset.rating}</span>
                                        <span>⬇️ {asset.downloads}</span>
                                    </div>
                                    <button className="asset-download-btn">Download</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="asset-submission" style={{ marginTop: 'var(--spacing-3xl)', textAlign: 'center' }}>
                        <h2>Share Your Assets</h2>
                        <p>Contribute to the community by sharing your creations.</p>
                        <Link href="/support">Learn about Asset Submission →</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
