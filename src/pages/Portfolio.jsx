import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Helmet } from 'react-helmet-async';
import portfolioProjects, { getProjectIcon } from '../data/portfolioProjects';
import {
    HiArrowRight,
    HiOutlineArrowTopRightOnSquare,
} from 'react-icons/hi2';
import { Link } from "react-router-dom";

/* ───── Featured Project (first item — large showcase) ───── */
function FeaturedProject({ project, isLuxury }) {
    const [hovered, setHovered] = useState(false);

    return (
        <section className="py-12 md:py-16 px-4 lg:px-8" style={{ backgroundColor: 'var(--bg)' }}>
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <motion.span
                        initial={{ opacity: 0, letterSpacing: '0.1em' }}
                        whileInView={{ opacity: 1, letterSpacing: '0.25em' }}
                        viewport={{ once: true }}
                        className="text-xs font-bold uppercase tracking-[0.2em] mb-6 block"
                        style={{ color: 'var(--accent)' }}
                    >
                        Featured Project
                    </motion.span>

                    <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block group"
                        onMouseEnter={() => setHovered(true)}
                        onMouseLeave={() => setHovered(false)}
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
                            <div className="lg:col-span-3 relative overflow-hidden rounded-2xl">
                                <motion.div
                                    animate={{ scale: hovered ? 1.03 : 1 }}
                                    transition={{ duration: 0.6 }}
                                    className="relative aspect-[16/10] overflow-hidden rounded-2xl"
                                    style={{ border: '1px solid var(--border)' }}
                                >
                                    <img src={project.image} alt={project.client} className="w-full h-full object-cover" />
                                    <motion.div
                                        animate={{ opacity: hovered ? 1 : 0 }}
                                        transition={{ duration: 0.4 }}
                                        className="absolute inset-0 flex items-center justify-center"
                                        style={{ background: 'rgba(0,0,0,0.5)' }}
                                    >
                                        <motion.div
                                            animate={{ scale: hovered ? 1 : 0.5 }}
                                            transition={{ duration: 0.3 }}
                                            className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl"
                                            style={{ background: 'var(--accent)' }}
                                        >
                                            <HiOutlineArrowTopRightOnSquare />
                                        </motion.div>
                                    </motion.div>
                                </motion.div>
                                <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: project.gradient }} />
                            </div>

                            <div className="lg:col-span-2">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ background: project.gradient, color: '#ffffff' }}>
                                        {getProjectIcon(project.iconName)}
                                    </div>
                                    <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full" style={{ backgroundColor: 'var(--bg-alt)', border: '1px solid var(--border)', color: 'var(--accent)' }}>
                                        {project.industry}
                                    </span>
                                </div>
                                <h2 className="text-2xl md:text-3xl font-bold mb-2 group-hover:opacity-80 transition-opacity" style={{ color: 'var(--text)' }}>{project.client}</h2>
                                <p className="text-base font-medium mb-4" style={{ color: 'var(--accent)' }}>{project.tagline}</p>
                                <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>{project.description}</p>
                                <div className="grid grid-cols-2 gap-2 mb-6">
                                    {project.results.map((r, i) => (
                                        <motion.div key={r} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 + 0.3 }}
                                            className="text-xs font-medium py-2 px-3 rounded-lg"
                                            style={{ backgroundColor: 'var(--bg-alt)', color: 'var(--text)', border: '1px solid var(--border)' }}
                                        >{r}</motion.div>
                                    ))}
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((t) => (
                                        <span key={t} className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>{t}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}

/* ───── Showcase Row (alternating left/right) ───── */
function ShowcaseRow({ project, index, isLuxury }) {
    const isEven = index % 2 === 0;
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
        >
            <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                <div
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center`}
                    style={!isEven ? { direction: 'rtl' } : {}}
                >
                    <div className="relative" style={{ direction: 'ltr' }}>
                        <motion.div
                            animate={{ scale: hovered ? 1.02 : 1 }}
                            transition={{ duration: 0.5 }}
                            className="relative aspect-[16/10] overflow-hidden rounded-2xl"
                            style={{ border: '1px solid var(--border)' }}
                        >
                            <img src={project.image} alt={project.client} className="w-full h-full object-cover" />
                            <motion.div
                                animate={{ opacity: hovered ? 1 : 0 }}
                                transition={{ duration: 0.4 }}
                                className="absolute inset-0 flex items-center justify-center"
                                style={{ background: 'rgba(0,0,0,0.45)' }}
                            >
                                <motion.div
                                    animate={{ scale: hovered ? 1 : 0.5, rotate: hovered ? 0 : -45 }}
                                    transition={{ duration: 0.3, type: 'spring', stiffness: 200 }}
                                    className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl"
                                    style={{ background: 'var(--accent)' }}
                                >
                                    <HiOutlineArrowTopRightOnSquare />
                                </motion.div>
                            </motion.div>
                        </motion.div>
                        <div
                            className="absolute -bottom-3 -right-3 w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold z-10"
                            style={{ background: project.gradient, color: '#ffffff', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}
                        >
                            {String(index + 2).padStart(2, '0')}
                        </div>
                    </div>

                    <div style={{ direction: 'ltr' }}>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ background: project.gradient, color: '#ffffff' }}>
                                {getProjectIcon(project.iconName)}
                            </div>
                            <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full" style={{ backgroundColor: 'var(--bg-alt)', border: '1px solid var(--border)', color: 'var(--accent)' }}>
                                {project.industry}
                            </span>
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:opacity-80 transition-opacity" style={{ color: 'var(--text)' }}>{project.client}</h3>
                        <p className="text-sm font-medium mb-3" style={{ color: 'var(--accent)' }}>{project.tagline}</p>
                        <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>{project.description}</p>
                        <div className="flex flex-wrap gap-2 mb-5">
                            {project.results.map((r, i) => (
                                <motion.span key={r} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 + 0.2 }}
                                    className="text-xs font-medium py-2 px-3 rounded-lg"
                                    style={{ backgroundColor: 'var(--bg-alt)', color: 'var(--text)', border: '1px solid var(--border)' }}
                                >{r}</motion.span>
                            ))}
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {project.tech.map((t) => (
                                <span key={t} className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>{t}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </a>
        </motion.div>
    );
}

export default function Portfolio() {
    const { isLuxury } = useTheme();
    const [featured, ...rest] = portfolioProjects;

    return (
        <>
            <Helmet>
                <title>Portfolio — DRAMSVE Software Solutions</title>
                <meta name="description" content="Explore our portfolio of client projects including education platforms, media agencies, and examination systems." />
            </Helmet>

            {/* Hero */}
            <section className="page-hero relative overflow-hidden" style={{ backgroundColor: 'var(--bg)' }}>
                <div className="absolute top-10 -right-32 w-80 h-80 rounded-full blur-3xl opacity-10 pointer-events-none" style={{ background: 'var(--primary)' }} />
                <div className="absolute -bottom-20 -left-32 w-72 h-72 rounded-full blur-3xl opacity-10 pointer-events-none" style={{ background: 'var(--accent)' }} />
                <div className="container-custom px-4 lg:px-8 text-center relative z-10">
                    <motion.span initial={{ opacity: 0, letterSpacing: '0.1em' }} animate={{ opacity: 1, letterSpacing: '0.25em' }} transition={{ duration: 0.7 }} className="text-sm font-semibold uppercase tracking-widest mb-4 block" style={{ color: 'var(--accent)' }}>Our Work</motion.span>
                    <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" style={{ color: 'var(--text)' }}>
                        Client <span style={{ color: 'var(--primary)' }}>Portfolio</span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="text-base md:text-lg max-w-2xl mx-auto mb-8" style={{ color: 'var(--text-secondary)' }}>
                        Real projects, real impact. Explore our work across education, media, and enterprise sectors.
                    </motion.p>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }}
                        className="inline-flex items-center gap-6 md:gap-10 px-8 py-4 rounded-2xl"
                        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-card)' }}
                    >
                        {[
                            { val: `${portfolioProjects.length}+`, label: 'Live Projects' },
                            { val: '100%', label: 'Client Satisfaction' },
                            { val: '3+', label: 'Industries' },
                        ].map((s) => (
                            <div key={s.label} className="text-center">
                                <div className="text-lg md:text-xl font-bold" style={{ color: 'var(--accent)' }}>{s.val}</div>
                                <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>{s.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            <FeaturedProject project={featured} isLuxury={isLuxury} />

            <section className="py-12 md:py-16 px-4 lg:px-8" style={{ backgroundColor: 'var(--bg-alt)' }}>
                <div className="container-custom">
                    <motion.span initial={{ opacity: 0, letterSpacing: '0.1em' }} whileInView={{ opacity: 1, letterSpacing: '0.25em' }} viewport={{ once: true }}
                        className="text-xs font-bold uppercase tracking-[0.2em] mb-10 block" style={{ color: 'var(--accent)' }}
                    >More Projects</motion.span>
                    <div className="flex flex-col gap-16 md:gap-20">
                        {rest.map((project, i) => (
                            <ShowcaseRow key={project.id} project={project} index={i} isLuxury={isLuxury} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 md:py-20 px-4 lg:px-8 relative overflow-hidden"
                style={{ background: isLuxury ? 'linear-gradient(135deg, var(--primary-dark), var(--primary), var(--primary-dark))' : 'linear-gradient(135deg, var(--primary), var(--primary-light), var(--primary))' }}
            >
                <motion.div animate={{ y: [-15, 15, -15], x: [-8, 8, -8] }} transition={{ duration: 6, repeat: Infinity }} className="absolute top-10 right-[15%] w-32 h-32 rounded-full blur-2xl opacity-15 pointer-events-none" style={{ background: 'var(--accent)' }} />
                <motion.div animate={{ y: [10, -10, 10] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} className="absolute bottom-10 left-[10%] w-24 h-24 rounded-full blur-2xl opacity-10 pointer-events-none" style={{ background: '#ffffff' }} />
                <div className="container-custom relative z-10 text-center">
                    <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white">
                        Have a Project in <span style={{ color: 'var(--accent)' }}>Mind?</span>
                    </motion.h2>
                    <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-base md:text-lg max-w-xl mx-auto mb-8" style={{ color: 'rgba(255,255,255,0.75)' }}>
                        Let's turn your ideas into reality. Get in touch with us today.
                    </motion.p>
                    <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                        <Link to="/contact">
                            <motion.button
                                whileHover={{ scale: 1.05, boxShadow: '0 8px 30px rgba(0,0,0,0.3)' }}
                                whileTap={{ scale: 0.98 }}
                                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold cursor-pointer"
                                style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))', color: '#ffffff' }}
                            >
                                Start Your Project <HiArrowRight />
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
