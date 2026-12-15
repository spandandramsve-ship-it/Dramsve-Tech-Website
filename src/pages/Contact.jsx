import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/ui/SectionWrapper';
import Card from '../components/ui/Card';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import { Helmet } from 'react-helmet-async';
import {
    HiOutlineEnvelope, HiOutlinePhone, HiOutlineMapPin,
    HiOutlinePaperAirplane,
} from 'react-icons/hi2';
import { FaLinkedinIn, FaTwitter, FaInstagram, FaGithub } from 'react-icons/fa';

// ✅ PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE
const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbzAsgpR9cyPuOr8El1U63JcfDS1H_tUiqgYhBL7o7NnRN9EIX9eHizmbaOgcNSlTVSW/exec';

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await fetch(GOOGLE_SHEET_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    formType: 'Contact',
                    name: form.name,
                    email: form.email,
                    phone: form.phone,
                    subject: form.subject,
                    message: form.message,
                    timestamp: new Date().toLocaleString(),
                }),
            });
            setSubmitted(true);
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = {
        // tinted against the white card so the fields read as inputs
        backgroundColor: 'var(--bg-alt)',
        color: 'var(--text)',
        border: '1px solid var(--border)',
    };

    return (
        <>
            <Helmet>
                <title>Contact — DRAMSVE Software Solutions</title>
                <meta name="description" content="Get in touch with DRAMSVE Software Solutions for consultations, proposals, and partnerships." />
            </Helmet>

            <section className="page-hero" style={{ backgroundColor: 'var(--bg)' }}>
                <div className="container-custom px-4 lg:px-8">
                    <SectionHeading
                        as="h1"
                        eyebrow="Get In Touch"
                        title={
                            <>
                                Let's <span style={{ color: 'var(--primary)' }}>Connect</span>
                            </>
                        }
                        description="Have a project in mind? Need a consultation? We'd love to hear from you."
                    />
                </div>
            </section>

            <SectionWrapper>
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                    {/* Contact Info */}
                    <div className="lg:col-span-2 space-y-8">
                        <div>
                            <h3 className="text-xl font-bold mb-6" style={{ color: 'var(--text)' }}>Contact Information</h3>
                            <div className="space-y-5">
                                <a href="mailto:contact@dramsve.com" className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300" style={{ backgroundColor: 'var(--bg-alt)', border: '1px solid var(--border)' }}>
                                        <HiOutlineEnvelope className="text-xl" style={{ color: 'var(--accent)' }} />
                                    </div>
                                    <div>
                                        <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>Email</div>
                                        <div className="font-medium" style={{ color: 'var(--text)' }}>info@dramsve.com</div>
                                    </div>
                                </a>
                                <a href="tel:+919876543210" className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--bg-alt)', border: '1px solid var(--border)' }}>
                                        <HiOutlinePhone className="text-xl" style={{ color: 'var(--accent)' }} />
                                    </div>
                                    <div>
                                        <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>Phone</div>
                                        <div className="font-medium" style={{ color: 'var(--text)' }}>+91 7498748021</div>
                                    </div>
                                </a>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--bg-alt)', border: '1px solid var(--border)' }}>
                                        <HiOutlineMapPin className="text-xl" style={{ color: 'var(--accent)' }} />
                                    </div>
                                    <div>
                                        <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>Address</div>
                                        <div className="font-medium" style={{ color: 'var(--text)' }}>India</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div>
                            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: 'var(--text)' }}>Follow Us</h4>
                            <div className="flex gap-3">
                                {[
                                    { Icon: FaLinkedinIn, href: '#' },
                                    { Icon: FaTwitter, href: '#' },
                                    { Icon: FaInstagram, href: 'https://www.instagram.com/dramsve_software?igsh=MXBvYzJnNWFkcmF0dw==' },
                                    { Icon: FaGithub, href: '#' },
                                ].map((social, i) => (
                                    <motion.a key={i} href={social.href} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1, y: -2 }} className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300" style={{ backgroundColor: 'var(--bg-alt)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
                                        <social.Icon className="text-sm" />
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        {/* Map */}
                        <div className="rounded-xl overflow-hidden h-48" style={{ border: '1px solid var(--border)' }}>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59991.63!2d73.80992!3d19.98848!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddebb6a251d0f9%3A0x4df5c05e856444bf!2sShreenath+Enclave!5e0!3m2!1sen!2sin!4v1680000000000"
                                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="DRAMSVE Location"
                            />
                        </div>
                        <a
                            href="https://maps.app.goo.gl/GiwXrW11VFtevntD6?g_st=aw"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm mt-3 transition-colors duration-300"
                            style={{ color: 'var(--accent)' }}
                        >
                            <HiOutlineMapPin className="text-base" />
                            View on Google Maps
                        </a>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-3">
                        {submitted ? (
                            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center p-16 rounded-2xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-card)' }}>
                                <div className="text-5xl mb-4">✉️</div>
                                <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text)' }}>Message Sent!</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                            </motion.div>
                        ) : (
                            <Card className="p-8">
                                <h3 className="text-xl font-bold mb-6" style={{ color: 'var(--text)' }}>Send us a Message</h3>
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text)' }}>Name *</label>
                                            <input type="text" name="name" required value={form.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={inputStyle} placeholder="Your Name" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text)' }}>Email *</label>
                                            <input type="email" name="email" required value={form.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={inputStyle} placeholder="you@email.com" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text)' }}>Phone</label>
                                            <input type="tel" name="phone" value={form.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={inputStyle} placeholder="+91 98765 43210" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text)' }}>Subject *</label>
                                            <input type="text" name="subject" required value={form.subject} onChange={handleChange} className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={inputStyle} placeholder="Project Inquiry" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text)' }}>Message *</label>
                                        <textarea name="message" required value={form.message} onChange={handleChange} rows={5} className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none" style={inputStyle} placeholder="Tell us about your project..." />
                                    </div>
                                    {error && (
                                        <div className="text-sm text-red-500 text-center p-3 rounded-xl" style={{ backgroundColor: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
                                            {error}
                                        </div>
                                    )}
                                    <Button variant="accent" size="lg" icon={<HiOutlinePaperAirplane />} className="w-full" disabled={loading}>
                                        {loading ? 'Sending...' : 'Send Message'}
                                    </Button>
                                </form>
                            </Card>
                        )}
                    </div>
                </div>
            </SectionWrapper>
        </>
    );
}
