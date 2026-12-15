import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import Card from '../components/ui/Card';
import SectionHeading from '../components/ui/SectionHeading';
import { Helmet } from 'react-helmet-async';
import {
    HiOutlineLightBulb,
    HiOutlineEye,
    HiOutlineHeart,
    HiOutlineShieldCheck,
    HiOutlineUserGroup,
    HiOutlineRocketLaunch,
    HiOutlineBriefcase,
    HiOutlineAcademicCap,
    HiOutlineGlobeAlt,
    HiOutlineCube,
} from 'react-icons/hi2';

const values = [
    { icon: <HiOutlineLightBulb />, title: 'Innovation', desc: 'We push boundaries and explore new solutions.', color: 'var(--accent)' },
    { icon: <HiOutlineShieldCheck />, title: 'Integrity', desc: 'Transparency and honesty in every engagement.', color: 'var(--primary)' },
    { icon: <HiOutlineUserGroup />, title: 'Collaboration', desc: 'Great software is built by great teams together.', color: 'var(--accent-dark)' },
    { icon: <HiOutlineRocketLaunch />, title: 'Excellence', desc: 'We deliver nothing less than enterprise-grade quality.', color: 'var(--primary-light)' },
    { icon: <HiOutlineHeart />, title: 'Inclusivity', desc: 'Skills matter — not degrees, backgrounds, or labels.', color: 'var(--accent)' },
    { icon: <HiOutlineEye />, title: 'Vision', desc: 'We build for the future, not just the present.', color: 'var(--primary)' },
];

// const team = [
//     { name: 'Founder & CEO', role: 'Strategy & Product Vision', initials: 'FC' },
//     { name: 'CTO', role: 'Technology & Architecture', initials: 'CT' },
//     { name: 'Head of Design', role: 'UI/UX & Brand Design', initials: 'HD' },
//     { name: 'Engineering Lead', role: 'Full-Stack Development', initials: 'EL' },
// ];

const timeline = [
    { year: '2019', title: 'Founded', desc: 'DRAMSVE Software Solutions established with a vision to democratize tech careers.' },
    { year: '2020', title: 'First Product', desc: 'Launched first SaaS platform for education sector, serving 5,000+ users.' },
    { year: '2021', title: 'Internship Program', desc: 'Started skill-based internships open to 10th pass and above.' },
    { year: '2022', title: 'Enterprise Clients', desc: 'Expanded to healthcare and retail verticals with enterprise solutions.' },
    { year: '2023', title: '50+ Projects', desc: 'Crossed 50 delivered projects with 30+ satisfied clients globally.' },
    { year: '2024', title: 'Scaling Up', desc: 'Expanded team, launched cloud consulting practice, and in-house products.' },
];

const stats = [
    { end: 5, suffix: '+', label: 'Years', icon: <HiOutlineBriefcase /> },
    { end: 50, suffix: '+', label: 'Projects', icon: <HiOutlineCube /> },
    { end: 30, suffix: '+', label: 'Clients', icon: <HiOutlineGlobeAlt /> },
    { end: 100, suffix: '+', label: 'Interns', icon: <HiOutlineAcademicCap /> },
];

export default function About() {
    const { isLuxury } = useTheme();

    return (
        <>
            <Helmet>
                <title>About — DRAMSVE Software Solutions</title>
                <meta name="description" content="Learn about DRAMSVE Software Solutions — our mission, vision, values, and team." />
            </Helmet>

            {/* Hero */}
            <section
                className="page-hero relative overflow-hidden"
                style={{ backgroundColor: 'var(--bg)' }}
            >
                <div className="container-custom px-4 lg:px-8">
                    <SectionHeading
                        as="h1"
                        eyebrow="About Us"
                        tone="purple"
                        title={
                            <>
                                Where Vision Meets{' '}
                                <span style={{ color: 'var(--primary)' }}>Software</span>
                            </>
                        }
                        description="Digital · Research · Analytics · Management · Software · Vision · Engineering"
                    />
                </div>
            </section>

            {/* Mission & Vision — Side-by-side with accent borders */}
            <section className="py-12 md:py-16 px-4 lg:px-8" style={{ backgroundColor: 'var(--bg)' }}>
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                        {/* Mission */}
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                            className="relative py-10 md:py-14 md:pr-12 lg:pr-16"
                        >
                            {/* Left accent bar */}
                            <motion.div
                                initial={{ scaleY: 0 }}
                                whileInView={{ scaleY: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="absolute left-0 top-6 bottom-6 w-1 rounded-full origin-top"
                                style={{ background: 'linear-gradient(180deg, var(--accent), var(--primary))' }}
                            />
                            <div className="pl-6">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5"
                                    style={{
                                        background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))',
                                        color: '#ffffff',
                                    }}
                                >
                                    <HiOutlineRocketLaunch />
                                </motion.div>
                                <h3
                                    className="text-xs font-bold uppercase tracking-[0.2em] mb-4"
                                    style={{ color: 'var(--accent)' }}
                                >
                                    Our Mission
                                </h3>
                                <p className="text-lg md:text-xl leading-relaxed" style={{ color: 'var(--text)' }}>
                                    To deliver world-class software solutions that empower businesses to scale,
                                    while creating meaningful career pathways for talent regardless of formal education.
                                </p>
                            </div>
                        </motion.div>

                        {/* Vision */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                            className="relative py-10 md:py-14 md:pl-12 lg:pl-16"
                            style={{ borderLeft: '1px solid var(--border)' }}
                        >
                            {/* Right accent bar */}
                            <motion.div
                                initial={{ scaleY: 0 }}
                                whileInView={{ scaleY: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.45 }}
                                className="absolute left-0 md:left-auto md:right-0 top-6 bottom-6 w-1 rounded-full origin-top hidden md:block"
                                style={{ background: 'linear-gradient(180deg, var(--primary), var(--accent))' }}
                            />
                            <div className="pl-6 md:pl-0">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.35 }}
                                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5"
                                    style={{
                                        background: 'linear-gradient(135deg, var(--primary), var(--primary-light))',
                                        color: '#ffffff',
                                    }}
                                >
                                    <HiOutlineEye />
                                </motion.div>
                                <h3
                                    className="text-xs font-bold uppercase tracking-[0.2em] mb-4"
                                    style={{ color: 'var(--primary-light)' }}
                                >
                                    Our Vision
                                </h3>
                                <p className="text-lg md:text-xl leading-relaxed" style={{ color: 'var(--text)' }}>
                                    To become a globally recognized software engineering company known for technical
                                    excellence, inclusive hiring, and products that redefine industry standards.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Values — Alternating layout with animated lines */}
            <section className="py-12 md:py-16 px-4 lg:px-8" style={{ backgroundColor: 'var(--bg-alt)' }}>
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-4xl font-bold mb-3"
                            style={{ color: 'var(--text)' }}
                        >
                            Core <span style={{ color: 'var(--primary)' }}>Values</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-base max-w-xl mx-auto"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            The principles that guide every decision we make.
                        </motion.p>
                    </div>

                    {/* Values — two-column staggered list */}
                    <div className="max-w-4xl mx-auto">
                        {values.map((v, i) => (
                            <motion.div
                                key={v.title}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: '-30px' }}
                                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                                className={`flex items-start gap-5 py-6 ${i < values.length - 1 ? 'border-b' : ''} ${i % 2 === 0 ? '' : 'md:flex-row-reverse md:text-right'}`}
                                style={{ borderColor: 'var(--border)' }}
                            >
                                {/* Icon */}
                                <motion.div
                                    whileHover={{ rotate: 10, scale: 1.1 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                                    style={{
                                        background: `linear-gradient(135deg, ${v.color}, var(--bg-alt))`,
                                        color: v.color,
                                        border: `1px solid ${v.color}`,
                                    }}
                                >
                                    {v.icon}
                                </motion.div>

                                {/* Content */}
                                <div className="flex-1">
                                    <h4
                                        className="text-lg font-semibold mb-1"
                                        style={{ color: 'var(--text)' }}
                                    >
                                        {v.title}
                                    </h4>
                                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                        {v.desc}
                                    </p>
                                </div>

                                {/* Animated number badge */}
                                <motion.span
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 + 0.3, type: 'spring', stiffness: 300 }}
                                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold self-center"
                                    style={{
                                        backgroundColor: 'var(--bg-card)',
                                        color: v.color,
                                        border: `1px solid var(--border)`,
                                    }}
                                >
                                    {String(i + 1).padStart(2, '0')}
                                </motion.span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership Team */}
            {/* <section className="py-12 md:py-16 px-4 lg:px-8" style={{ backgroundColor: 'var(--bg)' }}>
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--text)' }}>
                            Leadership Team
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {team.map((member, i) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="text-center p-8">
                                    <div
                                        className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-xl font-bold text-white"
                                        style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))' }}
                                    >
                                        {member.initials}
                                    </div>
                                    <h4 className="font-semibold text-lg mb-1" style={{ color: 'var(--text)' }}>
                                        {member.name}
                                    </h4>
                                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                                        {member.role}
                                    </p>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section> */}



            {/* Stats — Full-width gradient bar with horizontal layout */}
            <section
                className="relative py-16 md:py-20 px-4 lg:px-8 overflow-hidden"
                style={{
                    background: isLuxury
                        ? 'linear-gradient(135deg, var(--primary-dark), var(--primary), var(--primary-dark))'
                        : 'linear-gradient(135deg, var(--primary), var(--primary-light), var(--primary))',
                }}
            >
                {/* Decorative particles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(6)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                y: [-20, 20, -20],
                                x: [-10, 10, -10],
                                opacity: [0.1, 0.3, 0.1],
                            }}
                            transition={{
                                duration: 4 + i,
                                repeat: Infinity,
                                delay: i * 0.5,
                            }}
                            className="absolute rounded-full"
                            style={{
                                width: `${20 + i * 15}px`,
                                height: `${20 + i * 15}px`,
                                top: `${10 + i * 15}%`,
                                left: `${5 + i * 18}%`,
                                background: 'rgba(255,255,255,0.1)',
                            }}
                        />
                    ))}
                </div>

                <div className="container-custom relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                                className="text-center"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4"
                                    style={{
                                        backgroundColor: 'rgba(255,255,255,0.15)',
                                        color: '#ffffff',
                                        backdropFilter: 'blur(10px)',
                                    }}
                                >
                                    {stat.icon}
                                </motion.div>
                                <AnimatedCounter
                                    end={stat.end}
                                    suffix={stat.suffix}
                                    label={stat.label}
                                    color="#ffffff"
                                    labelColor="rgba(255,255,255,0.7)"
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
