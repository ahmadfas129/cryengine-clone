'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './Navigation.css';

const LANGUAGES = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
    { code: 'pl', name: 'Polski', flag: '🇵🇱' },
    { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
    { code: 'sv', name: 'Svenska', flag: '🇸🇪' },
    { code: 'no', name: 'Norsk', flag: '🇳🇴' },
    { code: 'da', name: 'Dansk', flag: '🇩🇰' },
    { code: 'fi', name: 'Suomi', flag: '🇫🇮' },
    { code: 'cs', name: 'Čeština', flag: '🇨🇿' },
];

export default function Navigation() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [user, setUser] = useState<any>(null);
    const [langDropdownOpen, setLangDropdownOpen] = useState(false);
    const [currentLang, setCurrentLang] = useState('en');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        const checkAuth = async () => {
            try {
                const response = await fetch('/api/auth/session');
                const data = await response.json();
                if (data.authenticated) {
                    setUser(data.user);
                }
            } catch (error) {
                console.error('Auth check failed:', error);
            }
        };

        // Get saved language preference
        const savedLang = localStorage.getItem('preferredLanguage') || 'en';
        setCurrentLang(savedLang);

        window.addEventListener('scroll', handleScroll);
        checkAuth();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLanguageChange = (langCode: string) => {
        setCurrentLang(langCode);
        localStorage.setItem('preferredLanguage', langCode);
        setLangDropdownOpen(false);

        // Note: Full i18n routing is disabled to prevent 404 errors
        // Language preference is saved for future implementation
    };

    const currentLanguage = LANGUAGES.find(l => l.code === currentLang) || LANGUAGES[0];

    return (
        <nav className={`navigation ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <Link href="/" className="nav-logo">
                    <Image
                        src="/sdkgameng.png"
                        alt="SDK Gameng logo"
                        width={40}
                        height={40}
                        priority
                    />
                </Link>

                <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
                    <li className="nav-item">
                        <Link href="/news" className="nav-link">News</Link>
                    </li>

                    <li className="nav-item has-dropdown">
                        <span className="nav-link">
                            Product
                            <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor">
                                <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="2" fill="none" />
                            </svg>
                        </span>
                        <ul className="dropdown">
                            <li><Link href="/features" className="dropdown-link">Features</Link></li>
                            <li><Link href="/roadmap" className="dropdown-link">Roadmap</Link></li>
                            <li><Link href="/enterprise" className="dropdown-link">Enterprise</Link></li>
                            <li><Link href="/support" className="dropdown-link">Support</Link></li>
                        </ul>
                    </li>

                    <li className="nav-item">
                        <Link href="/showcase" className="nav-link">Showcase</Link>
                    </li>

                    <li className="nav-item has-dropdown">
                        <span className="nav-link">
                            Learn
                            <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor">
                                <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="2" fill="none" />
                            </svg>
                        </span>
                        <ul className="dropdown">
                            <li><Link href="/docs" className="dropdown-link">Documentation</Link></li>
                            <li><Link href="/tutorials" className="dropdown-link">Tutorials</Link></li>
                        </ul>
                    </li>

                    <li className="nav-item has-dropdown">
                        <span className="nav-link">
                            Community
                            <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor">
                                <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="2" fill="none" />
                            </svg>
                        </span>
                        <ul className="dropdown">
                            <li><Link href="/forum" className="dropdown-link">Forum</Link></li>
                            <li><Link href="/discord" className="dropdown-link">Discord</Link></li>
                            <li><Link href="/events" className="dropdown-link">Events</Link></li>
                        </ul>
                    </li>

                    <li className="nav-item">
                        <Link href="/pricing" className="nav-link">Pricing</Link>
                    </li>

                    <li className="nav-item">
                        <Link href="/download" className="nav-link">Download</Link>
                    </li>

                    {/* Language Selector */}
                    <li className="nav-item has-dropdown language-selector">
                        <span className="nav-link" onClick={() => setLangDropdownOpen(!langDropdownOpen)}>
                            <span className="lang-flag">{currentLanguage.flag}</span>
                            {currentLanguage.name}
                            <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor">
                                <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="2" fill="none" />
                            </svg>
                        </span>
                        <ul className={`dropdown language-dropdown ${langDropdownOpen ? 'active' : ''}`}>
                            {LANGUAGES.map(lang => (
                                <li key={lang.code}>
                                    <button
                                        onClick={() => handleLanguageChange(lang.code)}
                                        className={`dropdown-link ${currentLang === lang.code ? 'active' : ''}`}
                                    >
                                        <span className="lang-flag">{lang.flag}</span>
                                        {lang.name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </li>
                </ul>

                <div className="nav-actions">
                    <Link href="/admin/login" className="nav-link nav-admin-login">
                        Admin
                    </Link>
                    {user ? (
                        <Link href="/profile" className="nav-link nav-profile">
                            {user.username}
                        </Link>
                    ) : (
                        <Link href="/login" className="nav-link nav-login">
                            Log In
                        </Link>
                    )}
                </div>

                <button
                    className="mobile-toggle"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
}
