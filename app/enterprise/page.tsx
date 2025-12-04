import Link from 'next/link';
import Button from '@/components/ui/Button';
import '../page.css';

export default function EnterprisePage() {
    return (
        <div className="content-page">
            <section className="page-hero">
                <div className="container">
                    <h1>Enterprise Solutions</h1>
                    <p>Custom-tailored enterprise licensing built around your individual needs</p>
                </div>
            </section>

            <section style={{ padding: 'var(--spacing-3xl) 0' }}>
                <div className="container">
                    <div className="enterprise-grid">
                        <div className="enterprise-card">
                            <h3>🏢 Custom Licensing</h3>
                            <p>Flexible licensing options tailored to your studio's size and requirements. No royalties, just a flat fee.</p>
                        </div>
                        <div className="enterprise-card">
                            <h3>🛠️ Dedicated Support</h3>
                            <p>Direct access to our engineering team with priority support and custom feature development.</p>
                        </div>
                        <div className="enterprise-card">
                            <h3>📚 Training & Onboarding</h3>
                            <p>Comprehensive training programs and onboarding assistance for your development team.</p>
                        </div>
                        <div className="enterprise-card">
                            <h3>🔧 Source Code Access</h3>
                            <p>Full access to CRYENGINE source code with the ability to modify and customize as needed.</p>
                        </div>
                        <div className="enterprise-card">
                            <h3>🤝 Partnership Opportunities</h3>
                            <p>Collaborate with Crytek on joint ventures and co-development projects.</p>
                        </div>
                        <div className="enterprise-card">
                            <h3>🔒 NDA & Legal Support</h3>
                            <p>Comprehensive legal framework and NDA protection for your projects.</p>
                        </div>
                    </div>

                    <div className="enterprise-benefits">
                        <h2>Why Choose Enterprise?</h2>
                        <div className="benefits-grid">
                            <div className="benefit-item">
                                <h4>AAA Quality</h4>
                                <p>The same technology powering Crysis, Hunt: Showdown, and other AAA titles.</p>
                            </div>
                            <div className="benefit-item">
                                <h4>Proven Track Record</h4>
                                <p>Over 20 years of game development excellence and innovation.</p>
                            </div>
                            <div className="benefit-item">
                                <h4>Scalability</h4>
                                <p>From indie studios to large enterprises, CRYENGINE scales with your needs.</p>
                            </div>
                        </div>
                    </div>

                    <div className="cta-section" style={{ marginTop: 'var(--spacing-3xl)' }}>
                        <h2>Get in Touch</h2>
                        <p>Contact our enterprise team to discuss your project requirements and get a custom quote.</p>
                        <Link href="/contact">
                            <Button size="lg">Contact Enterprise Team</Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
