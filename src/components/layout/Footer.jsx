import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    HiOutlineEnvelope,
    HiOutlinePhone,
    HiOutlineMapPin,
} from 'react-icons/hi2';
import {
    FaLinkedinIn,
    FaTwitter,
    FaInstagram,
    FaGithub,
} from 'react-icons/fa';

// Temporarily hidden entries are commented out rather than deleted — restore
// them alongside the routes in App.jsx.
const footerLinks = {
    Company: [
        { name: 'About Us', path: '/about' },
        // { name: 'Careers', path: '/careers' },
        { name: 'Blog', path: '/blog' },
        { name: 'Contact', path: '/contact' },
    ],
    Services: [
        { name: 'Custom Software', path: '/services' },
        { name: 'Web Development', path: '/services' },
        { name: 'Mobile Apps', path: '/services' },
        { name: 'SaaS Products', path: '/services' },
    ],
    Explore: [
        { name: 'What We Do', path: '/services' },
        { name: 'Our Story', path: '/about' },
        { name: 'Insights', path: '/blog' },
        // { name: 'Internships', path: '/internship' },
        // { name: 'Portfolio', path: '/portfolio' },
        // { name: 'Case Studies', path: '/portfolio' },
    ],
};

const socials = [
    { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
    { icon: FaTwitter, href: '#', label: 'Twitter' },
    { icon: FaInstagram, href: 'https://www.instagram.com/dramsve_software?igsh=MXBvYzJnNWFkcmF0dw==', label: 'Instagram' },
    { icon: FaGithub, href: '#', label: 'GitHub' },
];

export default function Footer() {
    return (
        <footer
            className="relative overflow-hidden"
            style={{
                backgroundColor: 'var(--bg-alt)',
                borderTop: '1px solid var(--border)',
            }}
        >
            {/* Main Footer */}
            <div className="container-custom px-4 lg:px-8 py-16 md:py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <Link to="/" className="inline-block mb-6">
                            <img
                                src="/images/dramsve-logo.png"
                                alt="DRAMSVE Software Solutions"
                                className="h-12 w-auto"
                            />
                        </Link>
                        <p
                            className="text-sm leading-relaxed mb-6 max-w-sm"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            Digital · Research · Analytics · Management · Software · Vision · Engineering.
                            Building scalable SaaS platforms and custom software for education and enterprise.
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-3">
                            <a
                                href="mailto:contact@dramsve.com"
                                className="flex items-center gap-3 text-sm transition-colors duration-300"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                <HiOutlineEnvelope style={{ color: 'var(--accent)' }} />
                                info@dramsve.com
                            </a>
                            <a
                                href="tel:+919876543210"
                                className="flex items-center gap-3 text-sm transition-colors duration-300"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                <HiOutlinePhone style={{ color: 'var(--accent)' }} />
                                +91 74987 48021
                            </a>
                            <div
                                className="flex items-center gap-3 text-sm"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                <HiOutlineMapPin style={{ color: 'var(--accent)' }} />
                                <span>India</span>
                            </div>
                        </div>
                    </div>

                    {/* Link Columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4
                                className="font-semibold text-sm uppercase tracking-wider mb-4"
                                style={{ color: 'var(--text)' }}
                            >
                                {title}
                            </h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            to={link.path}
                                            className="text-sm transition-colors duration-300 hover:translate-x-1 inline-block"
                                            style={{ color: 'var(--text-secondary)' }}
                                            onMouseEnter={(e) => (e.target.style.color = 'var(--accent)')}
                                            onMouseLeave={(e) => (e.target.style.color = 'var(--text-secondary)')}
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Bar */}
            <div
                className="border-t py-6 px-4 lg:px-8"
                style={{ borderColor: 'var(--border)' }}
            >
                <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-4">
                    <p
                        className="text-sm"
                        style={{ color: 'var(--text-secondary)' }}
                    >
                        © {new Date().getFullYear()} DRAMSVE Software Solutions. All rights reserved.
                    </p>

                    {/* Social Links */}
                    <div className="flex items-center gap-3">
                        {socials.map((social) => (
                            <motion.a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.15, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-2.5 rounded-lg transition-all duration-300"
                                style={{
                                    backgroundColor: 'var(--bg-card)',
                                    color: 'var(--text-secondary)',
                                    border: '1px solid var(--border)',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.color = 'var(--accent)';
                                    e.currentTarget.style.borderColor = 'var(--accent)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.color = 'var(--text-secondary)';
                                    e.currentTarget.style.borderColor = 'var(--border)';
                                }}
                                aria-label={social.label}
                            >
                                <social.icon className="text-sm" />
                            </motion.a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
