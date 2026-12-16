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
                className="fixed top-0 left-0 right-0 w-full max-w-full z-50 transition-all duration-300"
                style={{
                    backgroundColor: 'var(--nav-bg)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderBottom: '1px solid var(--border)',
                    boxShadow: isScrolled ? 'var(--shadow-lg)' : 'var(--shadow)',
                }}
            >
                <div className="container-custom flex items-center justify-between gap-3 h-20 px-4 lg:px-8 max-w-full">
                    {/* Logo — allowed to shrink so it can never crowd out the menu button */}
                    <Link to="/" className="flex items-center z-10 min-w-0 shrink">
                        <img
                            src="/images/dramsve-logo-trim.png"
                            alt="DRAMSVE Software Solutions"
                            className="h-12 sm:h-14 w-auto max-w-full object-contain"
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
                                        ? 'var(--primary)'
                                        : 'var(--text-secondary)',
                                }}
                            >
                                {link.name}
                                {location.pathname === link.path && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full"
                                        style={{ backgroundColor: 'var(--primary)' }}
                                        transition={{ duration: 0.3 }}
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-3 shrink-0">

                        {/* CTA Button - Desktop */}
                        <Link
                            to="/contact"
                            className="hidden lg:inline-flex items-center px-6 py-2.5 rounded-full text-sm font-semibold text-white transition-all duration-300"
                            style={{
                                background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                                boxShadow: '0 6px 18px rgba(117,64,143,0.26)',
                            }}
                        >
                            Get Started
                        </Link>

                        {/* Mobile Menu Toggle — brand-filled so it is unmistakable
                            against the near-white navbar */}
                        <motion.button
                            whileTap={{ scale: 0.92 }}
                            onClick={() => setIsMobileOpen(!isMobileOpen)}
                            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={isMobileOpen}
                            className="lg:hidden shrink-0 flex items-center justify-center w-11 h-11 rounded-xl cursor-pointer"
                            style={{
                                background:
                                    'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                                color: '#ffffff',
                                boxShadow: '0 4px 14px rgba(117,64,143,0.30)',
                            }}
                        >
                            {isMobileOpen ? (
                                <HiXMark className="text-2xl" />
                            ) : (
                                <HiOutlineBars3 className="text-2xl" />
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
                                                ? 'var(--primary)'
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
                                    className="block w-full px-6 py-4 text-center text-lg font-semibold text-white rounded-full transition-all duration-300"
                                    style={{
                                        background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                                        boxShadow: '0 8px 22px rgba(117,64,143,0.28)',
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
