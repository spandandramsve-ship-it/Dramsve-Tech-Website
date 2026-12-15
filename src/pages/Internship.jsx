import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/ui/SectionWrapper';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Helmet } from 'react-helmet-async';
import { HiOutlineAcademicCap, HiOutlineCheckCircle, HiOutlinePaperAirplane } from 'react-icons/hi2';

// ✅ PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE
const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbzAsgpR9cyPuOr8El1U63JcfDS1H_tUiqgYhBL7o7NnRN9EIX9eHizmbaOgcNSlTVSW/exec';

const months = [
    { month: 'Month 1', title: 'Foundation & Tools', items: ['Git & Version Control', 'HTML/CSS/JavaScript Fundamentals', 'React Basics & Component Patterns', 'Database Fundamentals'] },
    { month: 'Month 2', title: 'Live Project Module', items: ['Work on Real Client Projects', 'Team Collaboration with Agile', 'Code Reviews & Best Practices', 'API Integration & Testing'] },
    { month: 'Month 3', title: 'Capstone & Evaluation', items: ['Build Complete Project', 'Present to Team Leads', 'Performance Evaluation', 'Certification & Hiring Decision'] },
];

export default function Internship() {
    const [form, setForm] = useState({ name: '', phone: '', email: '', qualification: '', skills: '', portfolio: '', consent: false });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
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
                    formType: 'Internship',
                    name: form.name,
                    phone: form.phone,
                    email: form.email,
                    qualification: form.qualification,
                    skills: form.skills,
                    portfolio: form.portfolio,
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
        backgroundColor: 'var(--bg-card)',
        color: 'var(--text)',
        border: '1px solid var(--border)',
    };

    return (
        <>
            <Helmet>
                <title>Internship Program — DRAMSVE Software Solutions</title>
                <meta name="description" content="3-month structured internship program open to 10th pass and above. Learn, build, and grow at DRAMSVE." />
            </Helmet>

            <section className="page-hero" style={{ backgroundColor: 'var(--bg)' }}>
                <div className="container-custom px-4 lg:px-8 text-center">
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" style={{ color: 'var(--text)' }}>
                        Structured 3-Month <span style={{ color: 'var(--primary)' }}>Internship</span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                        Learn from industry professionals, work on live projects, earn certification, and get hired based on performance.
                    </motion.p>
                </div>
            </section>

            {/* Program Structure */}
            <SectionWrapper>
                <h2 className="text-3xl font-bold text-center mb-12" style={{ color: 'var(--text)' }}>Program Structure</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {months.map((m, i) => (
                        <motion.div key={m.month} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
                            <Card className="h-full p-8">
                                <div className="text-sm font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--accent)' }}>{m.month}</div>
                                <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--text)' }}>{m.title}</h3>
                                <ul className="space-y-3">
                                    {m.items.map(item => (
                                        <li key={item} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                                            <HiOutlineCheckCircle className="text-lg flex-shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Benefits */}
                <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    {['Certificate', 'Performance Tracking', 'Hiring Opportunity', 'Weekly Reviews'].map((b, i) => (
                        <motion.div key={b} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-4 rounded-xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                            <span className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{b}</span>
                        </motion.div>
                    ))}
                </div>
            </SectionWrapper>

            {/* Application Form */}
            <SectionWrapper>
                <div className="max-w-2xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-8" style={{ color: 'var(--text)' }}>Apply Now</h2>
                    {submitted ? (
                        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center p-12 rounded-2xl" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                            <div className="text-5xl mb-4">🎉</div>
                            <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text)' }}>Application Received!</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>We'll review your application and get back to you within 5 business days.</p>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text)' }}>Full Name *</label>
                                    <input type="text" name="name" required value={form.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={inputStyle} placeholder="John Doe" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text)' }}>Phone *</label>
                                    <input type="tel" name="phone" required value={form.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={inputStyle} placeholder="+91 98765 43210" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text)' }}>Email *</label>
                                <input type="email" name="email" required value={form.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={inputStyle} placeholder="you@email.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text)' }}>Qualification *</label>
                                <select name="qualification" required value={form.qualification} onChange={handleChange} className="w-full px-4 py-3 rounded-xl text-sm outline-none cursor-pointer" style={inputStyle}>
                                    <option value="">Select Qualification</option>
                                    <option value="Undergraduate">Undergraduate</option>
                                    <option value="Graduate">Graduate</option>
                                    <option value="Post-Graduate">Post-Graduate</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text)' }}>Skills *</label>
                                <textarea name="skills" required value={form.skills} onChange={handleChange} rows={3} className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none" style={inputStyle} placeholder="HTML, CSS, JavaScript, React..." />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text)' }}>Portfolio / GitHub Link</label>
                                <input type="url" name="portfolio" value={form.portfolio} onChange={handleChange} className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={inputStyle} placeholder="https://github.com/yourname" />
                            </div>
                            {/* <div className="flex items-start gap-3">
                                <input type="checkbox" name="consent" checked={form.consent} onChange={handleChange} required className="mt-1 cursor-pointer" />
                                <label className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                                    I consent to DRAMSVE processing my data for internship evaluation purposes. *
                                </label>
                            </div> */}
                            {error && (
                                <div className="text-sm text-red-500 text-center p-3 rounded-xl" style={{ backgroundColor: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
                                    {error}
                                </div>
                            )}
                            <Button variant="accent" size="lg" icon={<HiOutlinePaperAirplane />} className="w-full" disabled={loading}>
                                {loading ? 'Submitting...' : 'Submit Application'}
                            </Button>
                        </form>
                    )}
                </div>
            </SectionWrapper>
        </>
    );
}
