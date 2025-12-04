import Link from 'next/link';
import Button from '@/components/ui/Button';
import '../page.css';

export default function DownloadPage() {
    return (
        <div className="content-page">
            <section className="page-hero">
                <div className="container">
                    <h1>Download CRYENGINE</h1>
                    <p>Get started with the most powerful game development platform</p>
                </div>
            </section>

            <section style={{ padding: 'var(--spacing-3xl) 0' }}>
                <div className="container">
                    <div className="download-main">
                        <div className="download-card-large">
                            <h2>CRYENGINE 5.7 LTS</h2>
                            <p className="version-info">Latest Stable Release • Version 5.7.0 • Released March 2024</p>

                            <div className="download-features">
                                <div className="feature-item">
                                    <span className="check-icon">✓</span>
                                    <span>Full source code access</span>
                                </div>
                                <div className="feature-item">
                                    <span className="check-icon">✓</span>
                                    <span>Complete documentation</span>
                                </div>
                                <div className="feature-item">
                                    <span className="check-icon">✓</span>
                                    <span>Sample projects included</span>
                                </div>
                                <div className="feature-item">
                                    <span className="check-icon">✓</span>
                                    <span>Free for personal and commercial use</span>
                                </div>
                            </div>

                            <div className="download-actions">
                                <Button size="lg" fullWidth>Download for Windows</Button>
                                <p className="download-note">
                                    By downloading, you agree to the <Link href="/terms">CRYENGINE License Agreement</Link>
                                </p>
                            </div>
                        </div>

                        <div className="system-requirements">
                            <h3>System Requirements</h3>

                            <div className="requirements-section">
                                <h4>Minimum Requirements</h4>
                                <ul>
                                    <li><strong>OS:</strong> Windows 10 64-bit</li>
                                    <li><strong>Processor:</strong> Intel Core i5 or AMD equivalent</li>
                                    <li><strong>Memory:</strong> 8 GB RAM</li>
                                    <li><strong>Graphics:</strong> NVIDIA GeForce GTX 660 or AMD Radeon HD 7870 (2GB VRAM)</li>
                                    <li><strong>DirectX:</strong> Version 11</li>
                                    <li><strong>Storage:</strong> 12 GB available space</li>
                                </ul>
                            </div>

                            <div className="requirements-section">
                                <h4>Recommended Requirements</h4>
                                <ul>
                                    <li><strong>OS:</strong> Windows 11 64-bit</li>
                                    <li><strong>Processor:</strong> Intel Core i7 or AMD Ryzen 7</li>
                                    <li><strong>Memory:</strong> 16 GB RAM</li>
                                    <li><strong>Graphics:</strong> NVIDIA GeForce RTX 2060 or AMD Radeon RX 5700 (6GB VRAM)</li>
                                    <li><strong>DirectX:</strong> Version 12</li>
                                    <li><strong>Storage:</strong> 20 GB available space (SSD recommended)</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="download-help">
                        <h3>Need Help?</h3>
                        <div className="help-grid">
                            <div className="help-card">
                                <h4>📚 Installation Guide</h4>
                                <p>Step-by-step instructions for installing CRYENGINE</p>
                                <Link href="/docs">Read Guide →</Link>
                            </div>
                            <div className="help-card">
                                <h4>🎓 Getting Started</h4>
                                <p>Learn the basics with our beginner tutorials</p>
                                <Link href="/tutorials">Watch Tutorials →</Link>
                            </div>
                            <div className="help-card">
                                <h4>💬 Community Support</h4>
                                <p>Get help from the CRYENGINE community</p>
                                <a href="https://discord.com" target="_blank" rel="noopener noreferrer">Join Discord →</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
