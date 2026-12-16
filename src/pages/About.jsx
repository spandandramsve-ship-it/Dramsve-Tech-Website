import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import SectionHeading from '../components/ui/SectionHeading';
import BrandRule from '../components/ui/BrandRule';
import OutlineIcon from '../components/ui/OutlineIcon';
import { toneFor } from '../components/ui/iconTone';
import {
    HiArrowRight,
    HiOutlineCodeBracket,
    HiOutlineGlobeAlt,
    HiOutlineDevicePhoneMobile,
    HiOutlineCube,
    HiOutlinePaintBrush,
    HiOutlineCloud,
    HiOutlineRocketLaunch,
    HiOutlineEye,
    HiOutlineLightBulb,
    HiOutlineBuildingOffice2,
    HiOutlineAcademicCap,
    HiOutlineBuildingLibrary,
    HiOutlineSparkles,
    HiOutlineMagnifyingGlass,
    HiOutlineShieldCheck,
    HiOutlineArrowPath,
    HiOutlineUserGroup,
    HiOutlineHeart,
    HiOutlineUser,
} from 'react-icons/hi2';

/* ============================================================================
 * PAGE CONTENT
 * Everything editable lives here. Text in [square brackets] is placeholder
 * copy — replace it with your own.
 * ========================================================================== */

const hero = {
    titleStart: 'We turn ideas into',
    titleAccent: 'software that works.',
    lead: 'Dramsve Software Solutions designs and builds custom software, web and mobile apps, SaaS platforms and cloud systems for education and enterprise — skills first.',
};

const story = {
    paragraphs: [
        '[Dramsve started with a simple frustration: too many schools and growing businesses were stuck with software that didn’t fit the way they actually work.]',
        '[Off-the-shelf tools forced teams to bend their processes around the software. We wanted to flip that — build products shaped around the people who use them.]',
        '[Today that idea still drives everything we do. We listen first, design with care and engineer for the long run.]',
    ],
    problem: '[Generic software that forces teams to change how they work, and is hard to grow with.]',
    solution: '[Software built around your process — clear to use, easy to scale and supported as you grow.]',
};

// Mission and vision text is taken from the existing site.
const missionVision = [
    {
        title: 'Our Mission',
        icon: <HiOutlineRocketLaunch />,
        tone: 'green',
        text: 'To deliver world-class software solutions that empower businesses to scale, while creating meaningful career pathways for talent regardless of formal education.',
    },
    {
        title: 'Our Vision',
        icon: <HiOutlineEye />,
        tone: 'purple',
        text: 'To become a globally recognized software engineering company known for technical excellence, inclusive hiring, and products that redefine industry standards.',
    },
];

// Service descriptions are condensed from the existing Services section.
// const offerings = [
//     { icon: <HiOutlineCodeBracket />, title: 'Custom Software', desc: 'Software designed around your purpose — never a pre-made product your business has to squeeze into.' },
//     { icon: <HiOutlineGlobeAlt />, title: 'Web Development', desc: 'Fast, modern web applications built to boost SEO and keep users engaged.' },
//     { icon: <HiOutlineDevicePhoneMobile />, title: 'Mobile Apps', desc: 'Apps that feel native to the device, with offline reliability across platforms.' },
//     { icon: <HiOutlineCube />, title: 'SaaS Products', desc: 'The architectural backbone — multi-tenancy, subscriptions and more — that lets a platform grow.' },
//     { icon: <HiOutlinePaintBrush />, title: 'UI/UX & Product Design', desc: 'Interfaces that blend cognitive psychology with modern aesthetics: easy to use, hard to forget.' },
//     { icon: <HiOutlineCloud />, title: 'Cloud & DevOps', desc: 'Resilient cloud environments and automated pipelines that keep products running smoothly.' },
// ];

const audiences = [
    { icon: <HiOutlineLightBulb />, title: 'Startups & Founders', desc: '[Turning an early idea into a product people can actually use and pay for.]' },
    { icon: <HiOutlineBuildingOffice2 />, title: 'Growing Businesses', desc: '[Replacing spreadsheets and patchwork tools with one system that fits the way the team works.]' },
    { icon: <HiOutlineAcademicCap />, title: 'Schools & Education', desc: '[Admissions, learning and administration brought together in platforms students, parents and staff enjoy using.]' },
    { icon: <HiOutlineBuildingLibrary />, title: 'Enterprises', desc: '[Modernising legacy systems and building secure, scalable software for complex organisations.]' },
    { icon: <HiOutlineSparkles />, title: 'Curious Learners', desc: '[Developers and students who want practical insight into how real software gets built.]' },
];

const founder = {
    // Set `photo` to an image path (e.g. '/images/founder.jpg') to replace the placeholder.
    photo: null,
    name: '[Founder Name]',
    role: '[Founder & Lead Engineer]',
    bio: [
        '[Write a short, friendly introduction here — what you build, and why you love building it.]',
        '[Add a line about your background and what drives the way Dramsve works with clients.]',
    ],
};

const trust = [
    {
        icon: <HiOutlineMagnifyingGlass />,
        title: 'Researched first',
        desc: '[Every project and article starts with understanding the real problem — your users, your goals and the right technology for the job.]',
    },
    {
        icon: <HiOutlineShieldCheck />,
        title: 'Reviewed & tested',
        desc: '[Code is peer-reviewed and tested before it ships, and content is checked for accuracy before it is published.]',
    },
    {
        icon: <HiOutlineArrowPath />,
        title: 'Kept up to date',
        desc: '[We maintain what we build and revisit our guides as tools and best practices change.]',
    },
];

// Values are taken from the existing site.
const values = [
    { icon: <HiOutlineLightBulb />, title: 'Innovation', desc: 'We push boundaries and explore new solutions.' },
    { icon: <HiOutlineShieldCheck />, title: 'Integrity', desc: 'Transparency and honesty in every engagement.' },
    { icon: <HiOutlineUserGroup />, title: 'Collaboration', desc: 'Great software is built by great teams together.' },
    { icon: <HiOutlineRocketLaunch />, title: 'Excellence', desc: 'We deliver nothing less than enterprise-grade quality.' },
    { icon: <HiOutlineHeart />, title: 'Inclusivity', desc: 'Skills matter — not degrees, backgrounds, or labels.' },
    { icon: <HiOutlineEye />, title: 'Vision', desc: 'We build for the future, not just the present.' },
];

/* ============================================================================
 * SHARED BITS
 * ========================================================================== */

const ease = [0.25, 0.46, 0.45, 0.94];

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.6, delay, ease },
});

const cardStyle = {
    backgroundColor: 'var(--bg-card)',
    border: '1px solid var(--border)',
    boxShadow: 'var(--shadow-card)',
};

function PillLink({ to, children, variant = 'primary' }) {
    const primary = variant === 'primary';
    return (
        <Link
            to={to}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-transform duration-300 hover:-translate-y-0.5"
            style={
                primary
                    ? {
                        color: '#ffffff',
                        background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                        boxShadow: '0 8px 22px rgba(117,64,143,0.28)',
                    }
                    : { color: 'var(--primary)', border: '2px solid var(--primary)', backgroundColor: 'var(--bg)' }
            }
        >
            {children}
        </Link>
    );
}

/** A simple, lightweight code-window visual for the hero. */
function CodeWindow() {
    const lines = [
        { indent: 0, parts: [['const', 'primary'], [' product', 'text'], [' = ', 'muted'], ['build', 'accent'], ['({', 'muted']] },
        { indent: 1, parts: [['idea', 'text'], [': ', 'muted'], ["'yours'", 'orange'], [',', 'muted']] },
        { indent: 1, parts: [['design', 'text'], [': ', 'muted'], ["'human-first'", 'orange'], [',', 'muted']] },
        { indent: 1, parts: [['scale', 'text'], [': ', 'muted'], ['true', 'primary'], [',', 'muted']] },
        { indent: 1, parts: [['skills', 'text'], [': ', 'muted'], ["'first'", 'orange']] },
        { indent: 0, parts: [['});', 'muted']] },
    ];
    const colour = {
        primary: '#C9A6DD',
        accent: '#A6D45A',
        orange: '#FDAD46',
        text: '#F3EEF8',
        muted: '#9C90AA',
    };

    return (
        <div className="relative w-full max-w-[520px] mx-auto">
            {/* soft ambient glow */}
            <div
                aria-hidden="true"
                className="absolute -inset-8 rounded-full pointer-events-none"
                style={{
                    background:
                        'radial-gradient(ellipse at center, rgba(146,86,175,0.22), rgba(146,86,175,0.06) 50%, transparent 72%)',
                    filter: 'blur(10px)',
                }}
            />

            <motion.div
                role="img"
                aria-label="Illustration of a code editor window showing a product being built"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="relative rounded-3xl overflow-hidden"
                style={{
                    background: 'linear-gradient(160deg, #2A1F3A, #1A1420)',
                    boxShadow: '0 24px 60px rgba(117,64,143,0.30)',
                    border: '1px solid rgba(255,255,255,0.08)',
                }}
            >
                {/* window chrome */}
                <div
                    className="flex items-center gap-2 px-5 py-4"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
                >
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--primary-light)' }} />
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--accent-light)' }} />
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--orange)' }} />
                    <span className="ml-3 text-xs font-medium" style={{ color: '#9C90AA' }}>
                        dramsve.js
                    </span>
                </div>

                {/* code */}
                <pre
                    className="px-6 py-6 text-sm sm:text-[15px] leading-7 overflow-hidden"
                    style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' }}
                >
                    {lines.map((line, i) => (
                        <div key={i} style={{ paddingLeft: `${line.indent * 1.5}rem` }}>
                            {line.parts.map(([t, c], j) => (
                                <span key={j} style={{ color: colour[c] }}>
                                    {t}
                                </span>
                            ))}
                        </div>
                    ))}
                    <motion.span
                        aria-hidden="true"
                        className="inline-block w-2 h-5 align-middle mt-1"
                        style={{ backgroundColor: 'var(--accent-light)' }}
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 1.1, repeat: Infinity }}
                    />
                </pre>
            </motion.div>

            {/* floating outline badges */}
            <motion.div
                aria-hidden="true"
                className="absolute -left-3 sm:-left-8 -bottom-6 rounded-2xl px-4 py-3 flex items-center gap-2"
                style={cardStyle}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            >
                <OutlineIcon tone="green" size="1.6rem"><HiOutlineCloud /></OutlineIcon>
                <span className="text-sm font-semibold" style={{ color: 'var(--text)' }}>Cloud-ready</span>
            </motion.div>
            <motion.div
                aria-hidden="true"
                className="absolute -right-3 sm:-right-6 -top-5 rounded-2xl px-4 py-3 flex items-center gap-2"
                style={cardStyle}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
            >
                <OutlineIcon tone="purple" size="1.6rem"><HiOutlineDevicePhoneMobile /></OutlineIcon>
                <span className="text-sm font-semibold" style={{ color: 'var(--text)' }}>Any device</span>
            </motion.div>
        </div>
    );
}

/** Wrapper for the page's in-flow sections. */
function Section({ children, alt = false, className = '' }) {
    return (
        <section
            className={`py-20 md:py-24 lg:py-28 px-4 lg:px-8 ${className}`}
            style={{ backgroundColor: alt ? 'var(--bg-alt)' : 'var(--bg)' }}
        >
            <div className="container-custom">{children}</div>
        </section>
    );
}

/* ============================================================================
 * PAGE
 * ========================================================================== */

export default function About() {
    return (
        <>
            <Helmet>
                <title>About — DRAMSVE Software Solutions</title>
                <meta
                    name="description"
                    content="Who we are, why Dramsve exists, and how we design and build custom software, web and mobile apps, SaaS and cloud systems."
                />
            </Helmet>

            {/* ---------------- Hero ---------------- */}
            <section className="page-hero relative overflow-hidden" style={{ backgroundColor: 'var(--bg)' }}>
                <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            'radial-gradient(60% 60% at 80% 40%, rgba(146,86,175,0.10), transparent 70%)',
                    }}
                />
                <div className="container-custom relative grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-12 items-center">
                    <div className="text-center lg:text-left">
                        <motion.h1
                            {...reveal(0)}
                            className="font-bold tracking-tight leading-[1.1] text-4xl sm:text-5xl lg:text-[3.4rem] mb-6"
                            style={{ color: 'var(--text)' }}
                        >
                            {hero.titleStart}{' '}
                            <span style={{ color: 'var(--primary)' }}>{hero.titleAccent}</span>
                        </motion.h1>
                        <BrandRule align="responsive" className="mb-6" />
                        <motion.p
                            {...reveal(0.1)}
                            className="text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-9"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            {hero.lead}
                        </motion.p>
                        <motion.div
                            {...reveal(0.2)}
                            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                        >
                            <PillLink to="/services">
                                Explore Our Services <HiArrowRight />
                            </PillLink>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.15, ease }}
                        className="px-4 sm:px-10 lg:px-4"
                    >
                        <CodeWindow />
                    </motion.div>
                </div>
            </section>

            {/* ---------------- Our Story ---------------- */}
            <Section alt>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <div>
                        <SectionHeading
                            align="left"
                            title={
                                <>
                                    Our <span style={{ color: 'var(--primary)' }}>Story</span>
                                </>
                            }
                            className="mb-2"
                        />
                        <div className="space-y-5 text-center lg:text-left">
                            {story.paragraphs.map((p, i) => (
                                <motion.p
                                    key={i}
                                    {...reveal(0.08 * i)}
                                    className="text-base md:text-lg leading-relaxed"
                                    style={{ color: 'var(--text-secondary)' }}
                                >
                                    {p}
                                </motion.p>
                            ))}
                        </div>
                    </div>

                    {/* Problem → solution */}
                    <motion.div {...reveal(0.1)} className="rounded-3xl p-7 md:p-9" style={cardStyle}>
                        <div className="flex gap-4 items-start">
                            <OutlineIcon tone="purple" size="2.25rem"><HiOutlineMagnifyingGlass /></OutlineIcon>
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-[0.16em] mb-2" style={{ color: 'var(--primary)' }}>
                                    The problem
                                </h3>
                                <p className="leading-relaxed" style={{ color: 'var(--text)' }}>{story.problem}</p>
                            </div>
                        </div>
                        <div className="my-7 flex items-center gap-3" aria-hidden="true">
                            <span className="h-px flex-1" style={{ backgroundColor: 'var(--border)' }} />
                            <HiArrowRight className="rotate-90 text-lg" style={{ color: 'var(--text-secondary)' }} />
                            <span className="h-px flex-1" style={{ backgroundColor: 'var(--border)' }} />
                        </div>
                        <div className="flex gap-4 items-start">
                            <OutlineIcon tone="green" size="2.25rem"><HiOutlineLightBulb /></OutlineIcon>
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-[0.16em] mb-2" style={{ color: 'var(--accent)' }}>
                                    How we solve it
                                </h3>
                                <p className="leading-relaxed" style={{ color: 'var(--text)' }}>{story.solution}</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </Section>

            {/* ---------------- Mission & Vision ---------------- */}
            <Section>
                <SectionHeading
                    title={
                        <>
                            Mission <span style={{ color: 'var(--primary)' }}>&amp; Vision</span>
                        </>
                    }
                    description="What we do every day, and where we’re heading."
                    className="mb-14"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
                    {missionVision.map((item, i) => (
                        <motion.article
                            key={item.title}
                            {...reveal(0.1 * i)}
                            whileHover={{ y: -6 }}
                            className="relative rounded-3xl p-8 md:p-10 overflow-hidden"
                            style={cardStyle}
                        >
                            <span
                                aria-hidden="true"
                                className="absolute left-0 top-0 h-full w-1.5"
                                style={{ backgroundColor: item.tone === 'green' ? 'var(--accent)' : 'var(--primary)' }}
                            />
                            <OutlineIcon tone={item.tone} size="2.75rem" className="mb-6">
                                {item.icon}
                            </OutlineIcon>
                            <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--text)' }}>
                                {item.title}
                            </h3>
                            <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                {item.text}
                            </p>
                        </motion.article>
                    ))}
                </div>
            </Section>

            {/* ---------------- What You'll Find Here ---------------- */}
            {/* <Section alt>
                <SectionHeading
                    title={
                        <>
                            What You’ll <span style={{ color: 'var(--primary)' }}>Find Here</span>
                        </>
                    }
                    description="The services at the heart of everything we build."
                    className="mb-14"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {offerings.map((o, i) => (
                        <motion.article
                            key={o.title}
                            {...reveal(0.06 * i)}
                            whileHover={{ y: -6 }}
                            className="rounded-3xl p-7 md:p-8"
                            style={cardStyle}
                        >
                            <OutlineIcon tone={toneFor(i)} size="2.75rem" className="mb-5">
                                {o.icon}
                            </OutlineIcon>
                            <h3 className="text-xl font-semibold mb-2.5" style={{ color: 'var(--text)' }}>
                                {o.title}
                            </h3>
                            <p className="text-sm md:text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                {o.desc}
                            </p>
                        </motion.article>
                    ))}
                </div>
                <motion.div {...reveal(0.2)} className="text-center mt-12">
                    <Link
                        to="/services"
                        className="inline-flex items-center gap-2 font-semibold transition-all duration-300 hover:gap-3"
                        style={{ color: 'var(--primary)' }}
                    >
                        See all services <HiArrowRight />
                    </Link>
                </motion.div>
            </Section> */}

            {/* ---------------- Who It's For ---------------- */}
            <Section>
                <SectionHeading
                    title={
                        <>
                            Who It’s <span style={{ color: 'var(--primary)' }}>For</span>
                        </>
                    }
                    description="The people and teams we love building with."
                    className="mb-14"
                />
                <div className="flex flex-wrap justify-center gap-6">
                    {audiences.map((a, i) => (
                        <motion.article
                            key={a.title}
                            {...reveal(0.06 * i)}
                            whileHover={{ y: -6 }}
                            className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] rounded-3xl p-7 flex gap-5 items-start"
                            style={cardStyle}
                        >
                            <OutlineIcon tone={toneFor(i)} size="2.5rem">{a.icon}</OutlineIcon>
                            <div>
                                <h3 className="text-lg font-semibold mb-1.5" style={{ color: 'var(--text)' }}>
                                    {a.title}
                                </h3>
                                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    {a.desc}
                                </p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </Section>

            {/* ---------------- Behind the Website ---------------- */}
            <Section alt>
                <SectionHeading
                    title={
                        <>
                            Behind the <span style={{ color: 'var(--primary)' }}>Website</span>
                        </>
                    }
                    className="mb-14"
                />
                <motion.div
                    {...reveal(0.05)}
                    className="max-w-4xl mx-auto rounded-3xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center"
                    style={cardStyle}
                >
                    <div className="mx-auto">
                        {founder.photo ? (
                            <img
                                src={founder.photo}
                                alt={`Portrait of ${founder.name}, ${founder.role}`}
                                className="w-44 h-44 md:w-52 md:h-52 rounded-3xl object-cover"
                                loading="lazy"
                            />
                        ) : (
                            <div
                                role="img"
                                aria-label="Photo placeholder — replace with a portrait"
                                className="w-44 h-44 md:w-52 md:h-52 rounded-3xl flex flex-col items-center justify-center gap-2"
                                style={{
                                    backgroundColor: 'var(--primary-soft)',
                                    border: '2px dashed rgba(117,64,143,0.35)',
                                }}
                            >
                                <OutlineIcon tone="purple" size="3.5rem"><HiOutlineUser /></OutlineIcon>
                                <span className="text-xs font-semibold" style={{ color: 'var(--primary)' }}>
                                    [Your photo]
                                </span>
                            </div>
                        )}
                    </div>
                    <div className="text-center md:text-left">
                        <h3 className="text-2xl md:text-3xl font-bold" style={{ color: 'var(--text)' }}>
                            {founder.name}
                        </h3>
                        <p className="font-semibold mt-1 mb-5" style={{ color: 'var(--accent)' }}>
                            {founder.role}
                        </p>
                        <div className="space-y-4">
                            {founder.bio.map((p, i) => (
                                <p key={i} className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    {p}
                                </p>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </Section>

            {/* ---------------- Why Trust Us ---------------- */}
            <Section>
                <SectionHeading
                    title={
                        <>
                            Why <span style={{ color: 'var(--primary)' }}>Trust Us</span>
                        </>
                    }
                    description="How we research, check and maintain everything we put our name on."
                    className="mb-14"
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {trust.map((t, i) => (
                        <motion.article
                            key={t.title}
                            {...reveal(0.1 * i)}
                            whileHover={{ y: -6 }}
                            className="rounded-3xl p-8 text-center"
                            style={cardStyle}
                        >
                            <OutlineIcon tone={toneFor(i)} size="3rem" className="mb-5 mx-auto">
                                {t.icon}
                            </OutlineIcon>
                            <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--text)' }}>
                                {t.title}
                            </h3>
                            <p className="text-sm md:text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                {t.desc}
                            </p>
                        </motion.article>
                    ))}
                </div>
            </Section>

            {/* ---------------- What We Stand For ---------------- */}
            <Section alt>
                <SectionHeading
                    title={
                        <>
                            What We <span style={{ color: 'var(--primary)' }}>Stand For</span>
                        </>
                    }
                    description="The principles that guide every decision we make."
                    className="mb-14"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 max-w-5xl mx-auto">
                    {values.map((v, i) => (
                        <motion.div key={v.title} {...reveal(0.05 * i)} className="flex gap-4 items-start group">
                            <OutlineIcon
                                tone={toneFor(i)}
                                size="2.5rem"
                                className="transition-transform duration-300 group-hover:scale-110"
                            >
                                {v.icon}
                            </OutlineIcon>
                            <div>
                                <h3 className="text-lg font-semibold mb-1" style={{ color: 'var(--text)' }}>
                                    {v.title}
                                </h3>
                                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    {v.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Section>

            {/* ---------------- Closing CTA ---------------- */}
            <Section>
                <motion.div
                    {...reveal(0)}
                    className="relative overflow-hidden rounded-[2rem] px-6 py-14 md:px-14 md:py-20 text-center"
                    style={{
                        backgroundColor: 'var(--primary-soft)',
                        border: '1px solid rgba(117,64,143,0.16)',
                    }}
                >
                    <div
                        aria-hidden="true"
                        className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-40 pointer-events-none"
                        style={{ backgroundColor: 'rgba(146,86,175,0.35)' }}
                    />
                    <div
                        aria-hidden="true"
                        className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full blur-3xl opacity-30 pointer-events-none"
                        style={{ backgroundColor: 'rgba(103,158,0,0.30)' }}
                    />
                    <div className="relative">
                        <h2
                            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-5"
                            style={{ color: 'var(--text)' }}
                        >
                            Ready to see what we <span style={{ color: 'var(--primary)' }}>build?</span>
                        </h2>
                        <BrandRule className="mb-6" />
                        <p
                            className="text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-9"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            Explore our services, or dive into the blog for ideas, guides and insights from our team.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <PillLink to="/services">
                                Explore Our Services <HiArrowRight />
                            </PillLink>
                            <PillLink to="/blog" variant="secondary">
                                Read the Blog
                            </PillLink>
                        </div>
                    </div>
                </motion.div>
            </Section>
        </>
    );
}
