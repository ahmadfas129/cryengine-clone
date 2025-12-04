'use client';

import { useState } from 'react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import '../page.css';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 3000);
    };

    return (
        <div className="content-page">
            <section className="page-hero">
                <div className="container">
                    <h1>Contact Us</h1>
                    <p>Get in touch with our team for support, partnerships, or general inquiries</p>
                </div>
            </section>

            <section style={{ padding: 'var(--spacing-3xl) 0' }}>
                <div className="container">
                    <div className="contact-grid">
                        <div className="contact-info">
                            <h2>Get in Touch</h2>
                            <p>Have a question or need assistance? We're here to help!</p>

                            <div className="contact-methods">
                                <div className="contact-method">
                                    <h4>📧 Email Support</h4>
                                    <p>support@cryengine.com</p>
                                    <p className="method-note">Response within 24-48 hours</p>
                                </div>

                                <div className="contact-method">
                                    <h4>💼 Enterprise Inquiries</h4>
                                    <p>enterprise@cryengine.com</p>
                                    <p className="method-note">For custom licensing and partnerships</p>
                                </div>

                                <div className="contact-method">
                                    <h4>💬 Community</h4>
                                    <p>Join our Discord server</p>
                                    <p className="method-note">Get help from the community</p>
                                </div>

                                <div className="contact-method">
                                    <h4>🐛 Bug Reports</h4>
                                    <p>GitHub Issues</p>
                                    <p className="method-note">Report technical issues</p>
                                </div>
                            </div>
                        </div>

                        <div className="contact-form-wrapper">
                            <h2>Send us a Message</h2>

                            {submitted && (
                                <div className="success-message">
                                    Thank you for your message! We'll get back to you soon.
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="contact-form">
                                <Input
                                    type="text"
                                    label="Name"
                                    placeholder="Your name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />

                                <Input
                                    type="email"
                                    label="Email"
                                    placeholder="your.email@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />

                                <Input
                                    type="text"
                                    label="Subject"
                                    placeholder="What is this regarding?"
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    required
                                />

                                <div className="input-wrapper">
                                    <label className="input-label">Message</label>
                                    <textarea
                                        className="input"
                                        rows={6}
                                        placeholder="Tell us more..."
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        required
                                    />
                                </div>

                                <Button type="submit" fullWidth>Send Message</Button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
