import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineBars3, HiXMark } from 'react-icons/hi2';

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },

    // Temporarily hidden — re-enable alongside the routes in App.jsx:
    // { name: 'Portfolio', path: '/portfolio' },
    // { name: 'Careers', path: '/careers' },
    // { name: 'Internship', path: '/internship' },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileOpen(false);
    }, [location.pathname]);

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
                style={{
                    backgroundColor: 'var(--nav-bg)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderBottom: '1px solid var(--border)',
                    boxShadow: isScrolled ? 'var(--shadow-lg)' : 'var(--shadow)',
                }}
            >
                <div className="container-custom flex items-center justify-between h-20 px-4 lg:px-8">
                    {/* Logo */}
                    <Link to="/" className="flex items-center z-10">
                        <img
                            src="/images/dramsve-logo.png"
                            alt="DRAMSVE Software Solutions"
                            className="h-11 w-auto"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className="relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover:bg-[var(--bg-alt)]"
                                style={{
                                    color: location.pathname === link.path
                                        ? 'var(--accent)'
                                        : 'var(--text-secondary)',
                                }}
                            >
                                {link.name}
                                {location.pathname === link.path && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full"
                                        style={{ backgroundColor: 'var(--accent)' }}
                                        transition={{ duration: 0.3 }}
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-3">

                        {/* CTA Button - Desktop */}
                        <Link
                            to="/contact"
                            className="hidden lg:inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all duration-300"
                            style={{
                                background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))',
                            }}
                        >
                            Get Started
                        </Link>

                        {/* Mobile Menu Toggle */}
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setIsMobileOpen(!isMobileOpen)}
                            className="lg:hidden p-2.5 rounded-xl cursor-pointer"
                            style={{
                                backgroundColor: 'var(--bg-alt)',
                                color: 'var(--text)',
                                border: '1px solid var(--border)',
                            }}
                        >
                            {isMobileOpen ? (
                                <HiXMark className="text-xl" />
                            ) : (
                                <HiOutlineBars3 className="text-xl" />
                            )}
                        </motion.button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-40 lg:hidden pt-20"
                        style={{ backgroundColor: 'var(--bg)' }}
                    >
                        <div className="flex flex-col items-center gap-2 p-6">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.path}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="w-full"
                                >
                                    <Link
                                        to={link.path}
                                        className="block w-full px-6 py-4 text-lg font-medium rounded-xl text-center transition-all duration-300"
                                        style={{
                                            color: location.pathname === link.path
                                                ? 'var(--accent)'
                                                : 'var(--text)',
                                            backgroundColor: location.pathname === link.path
                                                ? 'var(--bg-alt)'
                                                : 'transparent',
                                        }}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="w-full mt-4"
                            >
                                <Link
                                    to="/contact"
                                    className="block w-full px-6 py-4 text-center text-lg font-semibold text-white rounded-xl transition-all duration-300"
                                    style={{
                                        background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))',
                                    }}
                                >
                                    Get Started
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
