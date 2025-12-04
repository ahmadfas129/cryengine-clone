import Link from 'next/link';
import Button from '@/components/ui/Button';
import './page.css';

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="hero-video"
          >
            <source src="https://www.cryengine.com/build/video/hero-bg-home.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay"></div>
        </div>
        <div className="container hero-content">
          <h1 className="hero-title animate-fade-in">Achieve Your Vision</h1>
          <p className="hero-subtitle animate-fade-in">
            The most powerful game development platform for you and your team to create world-class entertainment experiences.
          </p>
          <div className="hero-actions animate-fade-in">
            <Link href="/download">
              <Button size="xl" variant="primary">
                Download for PC
              </Button>
            </Link>
            <Link href="/enterprise">
              <Button variant="secondary" size="xl">
                Learn about Enterprise
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💡</div>
              <h3>Realtime Lighting</h3>
              <p>Achieve photorealism in huge open world environments with a completely streamlined flow for level design. Immediately test your lighting in realtime — no baking required.</p>
              <Link href="/features">Learn more →</Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">💥</div>
              <h3>Dynamic Destruction</h3>
              <p>CRYENGINE packs a complete physics solution out of the box. Take complete control over physics to bring your world and gameplay to life.</p>
              <Link href="/features">Learn more →</Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Powerful Particles</h3>
              <p>Handle complex and expensive effects with ease. Build stunning worlds for gamers to explore with unparalleled performance.</p>
              <Link href="/features">Learn more →</Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🎭</div>
              <h3>Astonishing Animations</h3>
              <p>Uniting the most scalable, technically advanced animation and rendering systems to deliver realistic results in realtime.</p>
              <Link href="/features">Learn more →</Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🎮</div>
              <h3>Access All Platforms</h3>
              <p>Supporting all of today's high end platforms. Develop for PC, Xbox, Playstation, Oculus, and many more.</p>
              <Link href="/features">Learn more →</Link>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🛠️</div>
              <h3>Fully-Featured Editor</h3>
              <p>The CRYENGINE sandbox editor is a complete suite of tools. An all-in-one platform that puts the power to create stunning experiences at your fingertips.</p>
              <Link href="/features">Learn more →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="news-section">
        <div className="container">
          <h2>Latest News</h2>
          <div className="news-grid">
            <div className="news-card">
              <div className="news-badge">Update</div>
              <h3>CRYENGINE Documentation Available</h3>
              <p>We've migrated the CRYENGINE public documentation to a new format.</p>
              <span className="news-date">September 13, 2024</span>
            </div>

            <div className="news-card">
              <div className="news-badge">Games</div>
              <h3>Spinshot Party Releases on Steam</h3>
              <p>We talked to Matthias Otto who worked on Spinshot Party - a foosball simulation game achieved with CRYENGINE.</p>
              <span className="news-date">December 13, 2023</span>
            </div>

            <div className="news-card">
              <div className="news-badge">Update</div>
              <h3>New Convenience Features for CRYENGINE Hub</h3>
              <p>Public user profile, automatic source code requests and Discord account link are coming to the hub.</p>
              <span className="news-date">November 23, 2023</span>
            </div>
          </div>
          <div className="text-center" style={{ marginTop: '2rem' }}>
            <Link href="/news">
              <Button variant="secondary">View All News</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section className="showcase-section">
        <div className="container">
          <h2>Showcase</h2>
          <p className="section-subtitle">
            Access the latest version of the engine behind visual benchmark titles like the Crysis series and Hunt: Showdown.
          </p>
          <div className="showcase-grid">
            <div className="showcase-card">
              <div className="showcase-image" style={{ backgroundImage: 'url(https://picsum.photos/800/600?random=1)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <span className="showcase-title">Kingdom Come: Deliverance</span>
              </div>
            </div>
            <div className="showcase-card">
              <div className="showcase-image" style={{ backgroundImage: 'url(https://picsum.photos/800/600?random=2)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <span className="showcase-title">Prey</span>
              </div>
            </div>
            <div className="showcase-card">
              <div className="showcase-image" style={{ backgroundImage: 'url(https://picsum.photos/800/600?random=3)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <span className="showcase-title">Sniper Ghost Warrior 3</span>
              </div>
            </div>
            <div className="showcase-card">
              <div className="showcase-image" style={{ backgroundImage: 'url(https://picsum.photos/800/600?random=4)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <span className="showcase-title">Wolcen: Lords of Mayhem</span>
              </div>
            </div>
          </div>
          <div className="text-center" style={{ marginTop: '2rem' }}>
            <Link href="/showcase">
              <Button variant="secondary">View Showcase</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Create Your Masterpiece?</h2>
          <p>
            Join thousands of developers worldwide using CRYENGINE to bring their visions to life.
            Download now and start building today.
          </p>
          <div className="hero-actions">
            <Link href="/download">
              <Button size="xl" variant="premium">
                Get Started Free
              </Button>
            </Link>
            <Link href="/docs">
              <Button variant="ghost" size="xl">
                View Documentation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
