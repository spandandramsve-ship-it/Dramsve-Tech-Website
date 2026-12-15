import { motion } from 'framer-motion';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
    HiOutlineCodeBracket,
    HiOutlineGlobeAlt,
    HiOutlineDevicePhoneMobile,
    HiOutlineCube,
    HiOutlinePaintBrush,
    HiOutlineCloud,
    HiArrowRight,
    HiOutlineCheckCircle,
    HiOutlineMagnifyingGlass,
    HiOutlineCog6Tooth,
    HiOutlineBeaker,
    HiOutlineRocketLaunch,
    HiOutlineWrenchScrewdriver,
} from 'react-icons/hi2';

const services = [
    {
        icon: <HiOutlineCodeBracket />,
        title: 'Custom Software Development',
        tagline: 'Built around your business — not the other way around',
        description: 'We build tailored software from scratch — designed around your processes, delivering enterprise-grade solutions that eliminate workarounds and drive efficiency.',
        features: ['Scalable Architecture', 'API Integrations', 'Legacy Modernization', 'Microservices'],
        techStack: ['React', 'Node.js', 'Python', 'MongoDB', 'PostgreSQL', 'AWS'],
        impact: { metric: '40%', label: 'Cost Reduction' },
        gradient: 'linear-gradient(135deg, var(--primary), var(--primary-light))',
    },
    {
        icon: <HiOutlineGlobeAlt />,
        title: 'Web Development',
        tagline: 'Fast, SEO-friendly, conversion-driven web experiences',
        description: 'High-performance web applications built on modern frameworks with server-side rendering, edge deployment, and Lighthouse scores of 95+.',
        features: ['SSR & SSG', 'Progressive Web Apps', 'SEO Optimization', 'Performance Tuning'],
        techStack: ['Next.js', 'React', 'Tailwind CSS', 'Node.js', 'Vercel', 'Cloudflare'],
        impact: { metric: '3x', label: 'Faster Load Times' },
        gradient: 'linear-gradient(135deg, var(--accent), var(--accent-dark))',
    },
    {
        icon: <HiOutlineDevicePhoneMobile />,
        title: 'Mobile App Development',
        tagline: 'One codebase, both platforms, native performance',
        description: 'Cross-platform mobile apps with Flutter and React Native — delivering native performance from a single codebase with 50% reduced development costs.',
        features: ['Cross-Platform', 'Offline Support', 'Push Notifications', 'App Store Publishing'],
        techStack: ['Flutter', 'React Native', 'Firebase', 'Dart', 'Swift', 'Kotlin'],
        impact: { metric: '50%', label: 'Dev Cost Savings' },
        gradient: 'linear-gradient(135deg, var(--primary-light), var(--accent))',
    },
    {
        icon: <HiOutlineCube />,
        title: 'SaaS Product Development',
        tagline: 'Launch-ready SaaS platforms in weeks, not months',
        description: 'End-to-end SaaS platform development with multi-tenancy, subscription billing, analytics dashboards, and admin panels — launch-ready in 12 weeks.',
        features: ['Multi-Tenancy', 'Subscription Billing', 'Analytics Dashboard', 'Admin Panel'],
        techStack: ['React', 'Node.js', 'Stripe', 'PostgreSQL', 'Redis', 'AWS'],
        impact: { metric: '12wk', label: 'To Launch' },
        gradient: 'linear-gradient(135deg, var(--accent-dark), var(--primary))',
    },
    {
        icon: <HiOutlinePaintBrush />,
        title: 'UI/UX & Product Design',
        tagline: 'Research-driven design that users love',
        description: 'From user interviews to pixel-perfect implementation — we create research-driven designs that boost engagement, reduce churn, and elevate your brand.',
        features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
        techStack: ['Figma', 'Adobe XD', 'Framer', 'Storybook', 'Lottie'],
        impact: { metric: '45%', label: 'User Satisfaction ↑' },
        gradient: 'linear-gradient(135deg, var(--gold), var(--accent))',
    },
    {
        icon: <HiOutlineCloud />,
        title: 'Cloud & DevOps',
        tagline: 'Automated, reliable, always online',
        description: 'Automated CI/CD pipelines, containerized deployments, monitoring, and cloud infrastructure optimization for 99.99% uptime.',
        features: ['CI/CD Pipelines', 'Container Orchestration', 'Infrastructure as Code', 'Monitoring'],
        techStack: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'Terraform', 'Datadog'],
        impact: { metric: '99.99%', label: 'Uptime' },
        gradient: 'linear-gradient(135deg, var(--primary), var(--accent-dark))',
    },
];

const process = [
    { icon: <HiOutlineMagnifyingGlass />, title: 'Discovery', desc: 'Deep-dive into requirements, workflows, and goals.' },
    { icon: <HiOutlinePaintBrush />, title: 'Design', desc: 'Wireframes, prototypes, and architecture planning.' },
    { icon: <HiOutlineCog6Tooth />, title: 'Develop', desc: 'Agile sprints with continuous client collaboration.' },
    { icon: <HiOutlineBeaker />, title: 'Test', desc: 'Automated testing, QA, and performance validation.' },
    { icon: <HiOutlineRocketLaunch />, title: 'Deploy', desc: 'Production launch with CI/CD and monitoring.' },
    { icon: <HiOutlineWrenchScrewdriver />, title: 'Support', desc: 'Ongoing maintenance, updates, and scaling.' },
];

function ServiceSection({ service, index, isLuxury }) {
    const isEven = index % 2 === 0;
    const [isHovered, setIsHovered] = useState(false);

    return (
        <section
            className="py-16 md:py-20 px-4 lg:px-8 relative overflow-hidden"
            style={{ backgroundColor: index % 2 === 0 ? 'var(--bg)' : 'var(--bg-alt)' }}
        >
            {/* Decorative gradient blob */}
            <motion.div
                animate={{ scale: isHovered ? 1.3 : 1, opacity: isHovered ? 0.12 : 0.05 }}
                transition={{ duration: 0.8 }}
                className="absolute w-96 h-96 rounded-full blur-3xl pointer-events-none"
                style={{
                    background: service.gradient,
                    top: '10%',
                    ...(isEven ? { right: '-10%' } : { left: '-10%' }),
                }}
            />

            <div className="container-custom relative z-10">
                <div
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${!isEven ? 'lg:direction-rtl' : ''}`}
                    style={!isEven ? { direction: 'rtl' } : {}}
                >
                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                        style={{ direction: 'ltr' }}
                    >
                        {/* Service number + icon */}
                        <div className="flex items-center gap-4 mb-6">
                            <motion.div
                                whileHover={{ rotate: 10, scale: 1.1 }}
                                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                                style={{
                                    background: service.gradient,
                                    color: '#ffffff',
                                }}
                            >
                                {service.icon}
                            </motion.div>
                            <span
                                className="text-6xl font-black opacity-10"
                                style={{ color: 'var(--text)' }}
                            >
                                {String(index + 1).padStart(2, '0')}
                            </span>
                        </div>

                        <h2
                            className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3"
                            style={{ color: 'var(--text)' }}
                        >
                            {service.title}
                        </h2>
                        <p
                            className="text-base md:text-lg font-medium mb-4"
                            style={{ color: 'var(--accent)' }}
                        >
                            {service.tagline}
                        </p>
                        <p
                            className="text-sm md:text-base leading-relaxed mb-8"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            {service.description}
                        </p>

                        {/* Features */}
                        <div className="grid grid-cols-2 gap-3 mb-8">
                            {service.features.map((feat, i) => (
                                <motion.div
                                    key={feat}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 + 0.3 }}
                                    className="flex items-center gap-2"
                                >
                                    <HiOutlineCheckCircle
                                        className="text-lg flex-shrink-0"
                                        style={{ color: 'var(--accent)' }}
                                    />
                                    <span
                                        className="text-sm font-medium"
                                        style={{ color: 'var(--text)' }}
                                    >
                                        {feat}
                                    </span>
                                </motion.div>
                            ))}
                        </div>

                        <Link to="/contact">
                            <Button variant="accent" size="sm" icon={<HiArrowRight />}>
                                Request Proposal
                            </Button>
                        </Link>
                    </motion.div>

                    {/* Visual Side — Tech Stack + Impact */}
                    <motion.div
                        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                        onHoverStart={() => setIsHovered(true)}
                        onHoverEnd={() => setIsHovered(false)}
                        className="relative"
                        style={{ direction: 'ltr' }}
                    >
                        <div
                            className="rounded-3xl p-8 md:p-10 relative overflow-hidden"
                            style={{
                                backgroundColor: 'var(--bg-card)',
                                border: '1px solid var(--border)',
                                boxShadow: 'var(--shadow-lg)',
                            }}
                        >
                            {/* Top gradient line */}
                            <div
                                className="absolute top-0 left-0 right-0 h-1"
                                style={{ background: service.gradient }}
                            />

                            {/* Impact metric */}
                            <div className="text-center mb-8">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
                                    className="inline-block"
                                >
                                    <span
                                        className="text-5xl md:text-6xl font-black"
                                        style={{
                                            background: service.gradient,
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundClip: 'text',
                                        }}
                                    >
                                        {service.impact.metric}
                                    </span>
                                </motion.div>
                                <p
                                    className="text-sm font-medium uppercase tracking-wider mt-1"
                                    style={{ color: 'var(--text-secondary)' }}
                                >
                                    {service.impact.label}
                                </p>
                            </div>

                            {/* Divider */}
                            <div
                                className="w-full h-px mb-8"
                                style={{ backgroundColor: 'var(--border)' }}
                            />

                            {/* Tech stack */}
                            <p
                                className="text-xs font-bold uppercase tracking-[0.15em] mb-4"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                Technology Stack
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {service.techStack.map((tech, i) => (
                                    <motion.span
                                        key={tech}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.06 + 0.4 }}
                                        whileHover={{ scale: 1.08, y: -2 }}
                                        className="text-xs px-4 py-2 rounded-lg font-medium cursor-default transition-colors duration-300"
                                        style={{
                                            backgroundColor: 'var(--bg-alt)',
                                            border: '1px solid var(--border)',
                                            color: 'var(--text)',
                                        }}
                                    >
                                        {tech}
                                    </motion.span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default function Services() {
    const { isLuxury } = useTheme();

    return (
        <>
            <Helmet>
                <title>Services — DRAMSVE Software Solutions</title>
                <meta name="description" content="Custom software, web & mobile development, SaaS, UI/UX design, and cloud services by DRAMSVE." />
            </Helmet>

            {/* Hero */}
            <section className="page-hero relative overflow-hidden" style={{ backgroundColor: 'var(--bg)' }}>
                {/* Decorative blurs */}
                <div
                    className="absolute top-20 -right-32 w-80 h-80 rounded-full blur-3xl opacity-10 pointer-events-none"
                    style={{ background: 'var(--accent)' }}
                />
                <div
                    className="absolute -bottom-20 -left-32 w-72 h-72 rounded-full blur-3xl opacity-10 pointer-events-none"
                    style={{ background: 'var(--primary)' }}
                />

                <div className="container-custom px-4 lg:px-8 text-center relative z-10">
                    <SectionHeading
                        as="h1"
                        eyebrow="Our Services"
                        title={
                            <>
                                Solutions That{' '}
                                <span style={{ color: 'var(--primary)' }}>Scale</span>
                            </>
                        }
                        description="End-to-end technology services for startups and enterprises alike."
                        className="mb-10"
                    />

                    {/* Quick nav pills */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="flex flex-wrap justify-center gap-3"
                    >
                        {services.map((s, i) => (
                            <motion.a
                                key={s.title}
                                href={`#service-${i}`}
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all duration-300"
                                style={{
                                    backgroundColor: 'var(--bg-card)',
                                    border: '1px solid var(--border)',
                                    color: 'var(--text-secondary)',
                                }}
                            >
                                <span className="text-base" style={{ color: 'var(--accent)' }}>
                                    {s.icon}
                                </span>
                                <span className="hidden sm:inline">{s.title.split(' ').slice(0, 2).join(' ')}</span>
                            </motion.a>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Service Sections */}
            {services.map((service, index) => (
                <div key={service.title} id={`service-${index}`}>
                    <ServiceSection
                        service={service}
                        index={index}
                        isLuxury={isLuxury}
                    />
                </div>
            ))}

            {/* Our Process */}
            <section className="py-16 md:py-20 px-4 lg:px-8" style={{ backgroundColor: 'var(--bg)' }}>
                <div className="container-custom">
                    <div className="text-center mb-14">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-4xl font-bold mb-3"
                            style={{ color: 'var(--text)' }}
                        >
                            Our <span style={{ color: 'var(--primary)' }}>Process</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-base max-w-xl mx-auto"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            A proven methodology that delivers results consistently.
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 relative">
                        {/* Connecting line (desktop) */}
                        <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="hidden lg:block absolute top-12 left-[8%] right-[8%] h-px origin-left"
                            style={{ backgroundColor: 'var(--border)' }}
                        />

                        {process.map((step, i) => (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.12, duration: 0.5 }}
                                className="text-center relative"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.15, rotate: 5 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl mx-auto mb-4 relative z-10"
                                    style={{
                                        background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                                        color: '#ffffff',
                                    }}
                                >
                                    {step.icon}
                                </motion.div>
                                <h4
                                    className="text-sm font-semibold mb-1"
                                    style={{ color: 'var(--text)' }}
                                >
                                    {step.title}
                                </h4>
                                <p
                                    className="text-xs leading-relaxed"
                                    style={{ color: 'var(--text-secondary)' }}
                                >
                                    {step.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section
                className="py-16 md:py-20 px-4 lg:px-8 relative overflow-hidden"
                style={{
                    background: isLuxury
                        ? 'linear-gradient(135deg, var(--primary-dark), var(--primary), var(--primary-dark))'
                        : 'linear-gradient(135deg, var(--primary), var(--primary-light), var(--primary))',
                }}
            >
                {/* Floating orbs */}
                <motion.div
                    animate={{ y: [-15, 15, -15], x: [-8, 8, -8] }}
                    transition={{ duration: 6, repeat: Infinity }}
                    className="absolute top-10 right-[15%] w-32 h-32 rounded-full blur-2xl opacity-15 pointer-events-none"
                    style={{ background: 'var(--accent)' }}
                />
                <motion.div
                    animate={{ y: [10, -10, 10] }}
                    transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                    className="absolute bottom-10 left-[10%] w-24 h-24 rounded-full blur-2xl opacity-10 pointer-events-none"
                    style={{ background: '#ffffff' }}
                />

                <div className="container-custom relative z-10 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white"
                    >
                        Ready to Build Something{' '}
                        {/* orange reads 3.9:1 on the purple band — green would vanish */}
                        <span style={{ color: 'var(--orange)' }}>Great?</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-base md:text-lg max-w-xl mx-auto mb-8"
                        style={{ color: 'rgba(255,255,255,0.75)' }}
                    >
                        Let's discuss your project and find the perfect solution for your business.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <Link to="/contact">
                            <motion.button
                                whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(26,20,32,0.28)' }}
                                whileTap={{ scale: 0.98 }}
                                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold transition-all duration-300 cursor-pointer"
                                style={{
                                    background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))',
                                    color: '#ffffff',
                                }}
                            >
                                Start Your Project
                                <HiArrowRight />
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
