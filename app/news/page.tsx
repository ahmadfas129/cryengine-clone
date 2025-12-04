import Link from 'next/link';
import Button from '@/components/ui/Button';
import '../page.css';

export default function NewsPage() {
    const newsArticles = [
        {
            id: 1,
            badge: 'Update',
            title: 'CRYENGINE Documentation Available',
            excerpt: "We've migrated the CRYENGINE public documentation to a new format for better accessibility and user experience.",
            date: 'September 13, 2024',
            readTime: '3 min read',
        },
        {
            id: 2,
            badge: 'Games',
            title: 'Spinshot Party Releases on Steam',
            excerpt: 'We talked to Matthias Otto who worked on Spinshot Party - a foosball simulation game achieved with CRYENGINE - for the past two years.',
            date: 'December 13, 2023',
            readTime: '5 min read',
        },
        {
            id: 3,
            badge: 'Update',
            title: 'New Convenience Features for CRYENGINE Hub',
            excerpt: 'Public user profile, automatic source code requests and Discord account link are coming to the hub, but the forum will be deprecated.',
            date: 'November 23, 2023',
            readTime: '4 min read',
        },
        {
            id: 4,
            badge: 'Update',
            title: 'CRYENGINE Launcher Updated',
            excerpt: 'The CRYENGINE Launcher has been updated for an improved experience. Find out what you need to know.',
            date: 'June 27, 2023',
            readTime: '2 min read',
        },
        {
            id: 5,
            badge: 'Community',
            title: 'CRYENGINE 5.7 Released',
            excerpt: 'The latest version of CRYENGINE brings significant improvements to workflow, performance, and new features for developers.',
            date: 'March 15, 2023',
            readTime: '6 min read',
        },
        {
            id: 6,
            badge: 'Tutorial',
            title: 'Getting Started with CRYENGINE',
            excerpt: 'A comprehensive guide for beginners to start their game development journey with CRYENGINE.',
            date: 'January 10, 2023',
            readTime: '8 min read',
        },
    ];

    return (
        <div className="content-page">
            <section className="page-hero">
                <div className="container">
                    <h1>Latest News</h1>
                    <p>Stay updated with the latest CRYENGINE developments, releases, and community highlights.</p>
                </div>
            </section>

            <section className="news-section">
                <div className="container">
                    <div className="news-grid">
                        {newsArticles.map((article) => (
                            <div key={article.id} className="news-card">
                                <div className="news-badge">{article.badge}</div>
                                <h3>{article.title}</h3>
                                <p>{article.excerpt}</p>
                                <div className="news-meta">
                                    <span className="news-date">{article.date}</span>
                                    <span className="news-read-time">{article.readTime}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
