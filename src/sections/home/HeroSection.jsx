import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi2';
// Replaced by the laptop illustration asset below. The old CSS/SVG build of the
// orbiting cards is still in ./HeroIllustration.jsx if it is ever needed again.
// import HeroIllustration from './HeroIllustration';


const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
};

export default function HeroSection() {
    return (
        <section
            className="relative overflow-hidden lg:min-h-[100svh] lg:flex lg:items-center"
            style={{ backgroundColor: 'var(--bg)' }}
        >
            {/* ===== Background decoration ===== */}

            {/* Soft lavender wash behind the illustration side */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        'radial-gradient(70% 60% at 78% 32%, rgba(146,86,175,0.10), transparent 70%), radial-gradient(50% 50% at 8% 8%, rgba(146,86,175,0.06), transparent 70%)',
                }}
            />

            {/* Dot grid — top right */}
            <div
                className="absolute pointer-events-none hidden md:block"
                style={{
                    top: '11%',
                    right: '2.5%',
                    width: '150px',
                    height: '105px',
                    backgroundImage:
                        'radial-gradient(circle, rgba(117,64,143,0.30) 1.7px, transparent 1.7px)',
                    backgroundSize: '19px 19px',
                    maskImage: 'linear-gradient(225deg, #000, transparent 88%)',
                    WebkitMaskImage: 'linear-gradient(225deg, #000, transparent 88%)',
                }}
            />

            {/* Dot grid — bottom left */}
            <div
                className="absolute pointer-events-none hidden md:block"
                style={{
                    bottom: '6%',
                    left: '1.5%',
                    width: '120px',
                    height: '95px',
                    backgroundImage:
                        'radial-gradient(circle, rgba(117,64,143,0.26) 1.7px, transparent 1.7px)',
                    backgroundSize: '19px 19px',
                    maskImage: 'linear-gradient(45deg, #000, transparent 88%)',
                    WebkitMaskImage: 'linear-gradient(45deg, #000, transparent 88%)',
                }}
            />

            {/* Flowing brand waves — bottom right */}
            <svg
                className="absolute bottom-0 right-0 pointer-events-none w-[72%] md:w-[52%] lg:w-[44%]"
                viewBox="0 0 640 320"
                style={{ aspectRatio: '640 / 320' }}
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="heroWaveA" x1="0" y1="1" x2="1" y2="0">
                        <stop offset="0%" stopColor="#9256AF" stopOpacity="0.16" />
                        <stop offset="100%" stopColor="#75408F" stopOpacity="0.42" />
                    </linearGradient>
                    <linearGradient id="heroWaveB" x1="0" y1="1" x2="1" y2="0">
                        <stop offset="0%" stopColor="#679E00" stopOpacity="0.55" />
                        <stop offset="100%" stopColor="#8FBE2E" stopOpacity="0.85" />
                    </linearGradient>
                    <linearGradient id="heroWaveC" x1="0" y1="1" x2="1" y2="0">
                        <stop offset="0%" stopColor="#75408F" stopOpacity="0.55" />
                        <stop offset="100%" stopColor="#9256AF" stopOpacity="0.9" />
                    </linearGradient>
                </defs>
                <path d="M0,320 C160,318 255,150 640,66 L640,320 Z" fill="url(#heroWaveA)" />
                <path
                    d="M168,320 C318,310 408,198 640,136 L640,214 C420,264 330,320 252,320 Z"
                    fill="url(#heroWaveB)"
                />
                <path d="M330,320 C442,306 520,250 640,219 L640,320 Z" fill="url(#heroWaveC)" />
            </svg>

            {/* ===== Content ===== */}
            <div className="container-custom relative z-10 w-full px-4 lg:px-8 pt-28 md:pt-32 lg:pt-[104px] pb-16 md:pb-20 lg:pb-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                    {/* ---------- Left: copy ---------- */}
                    <div className="text-center lg:text-left">
                        {/* Eyebrow pill */}
                        {/* <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate="show"
                            custom={0}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-semibold"
                            style={{
                                backgroundColor: 'var(--accent-soft)',
                                border: '1px solid rgba(103,158,0,0.22)',
                            }}
                        >
                            <span
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: 'var(--accent-light)' }}
                            />
                            <span style={{ color: 'var(--accent)' }}>Innovate</span>
                            <span style={{ color: 'var(--accent-light)' }}>·</span>
                            <span style={{ color: 'var(--text)' }}>Build</span>
                            <span style={{ color: 'var(--accent-light)' }}>·</span>
                            <span style={{ color: 'var(--accent)' }}>Grow</span>
                        </motion.div> */}

                        {/* Headline */}
                        <motion.h1
                            variants={fadeUp}
                            initial="hidden"
                            animate="show"
                            custom={1}
                            className="font-bold leading-[1.08] tracking-tight mb-6 lg:mb-[2.6vh] text-4xl sm:text-5xl lg:text-[min(4.3vw,7.2vh,3.45rem)]"
                            style={{ color: 'var(--text)' }}
                        >
                            Where Vision Meets
                            <br />
                            <span style={{ color: 'var(--primary)' }}>Engineering</span>
                            <br />
                            <span
                                className="font-semibold text-3xl sm:text-4xl lg:text-[min(3.2vw,5.4vh,2.55rem)]"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                Crafted Digital Products
                            </span>
                        </motion.h1>

                        {/* Three-tone brand rule */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate="show"
                            custom={2}
                            className="flex items-center gap-1.5 mb-7 lg:mb-[3vh] justify-center lg:justify-start"
                        >
                            <span
                                className="h-[5px] w-[62px] rounded-full"
                                style={{ backgroundColor: 'var(--primary)' }}
                            />
                            <span
                                className="h-[5px] w-[44px] rounded-full"
                                style={{ backgroundColor: 'var(--accent-light)' }}
                            />
                            <span
                                className="h-[5px] w-[34px] rounded-full"
                                style={{ backgroundColor: 'var(--orange)' }}
                            />
                        </motion.div>

                        {/* Sub-copy */}
                        <motion.p
                            variants={fadeUp}
                            initial="hidden"
                            animate="show"
                            custom={3}
                            className="text-base md:text-lg lg:text-[min(1.2vw,2.3vh,1.2rem)] leading-relaxed mb-9 lg:mb-[4vh] max-w-xl mx-auto lg:mx-0"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            Dramsve ‘s product ecosystem ranges from scalable SaaS platforms to
                            custom software for education and enterprise —{' '}
                            <strong style={{ color: 'var(--primary)' }}>skills first.</strong>
                        </motion.p>

                        {/* CTAs */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate="show"
                            custom={4}
                            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 justify-center lg:justify-start"
                        >
                            <Link to="/services" className="inline-block">
                                <motion.span
                                    whileHover={{ scale: 1.04, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white text-base cursor-pointer"
                                    style={{
                                        background:
                                            'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                                        boxShadow: '0 8px 22px rgba(117,64,143,0.28)',
                                    }}
                                >
                                    Explore Our Work
                                    <HiArrowRight />
                                </motion.span>
                            </Link>
                            <Link to="/about" className="inline-block">
                                <motion.span
                                    whileHover={{ scale: 1.04, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="flex items-center justify-center px-8 py-4 rounded-full font-semibold text-base cursor-pointer"
                                    style={{
                                        color: 'var(--primary)',
                                        border: '2px solid var(--primary)',
                                        backgroundColor: 'var(--bg)',
                                    }}
                                >
                                    Learn More
                                </motion.span>
                            </Link>
                        </motion.div>
                    </div>

                    {/* ---------- Right: laptop illustration ---------- */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="relative w-full px-2 sm:px-6 lg:px-0"
                    >
                        {/* Ambient purple glow, breathing softly behind the artwork so it
                            sits in the page rather than on top of it. */}
                        <motion.div
                            aria-hidden="true"
                            className="absolute inset-[6%] rounded-full pointer-events-none"
                            style={{
                                background:
                                    'radial-gradient(ellipse at 50% 52%, rgba(146,86,175,0.26), rgba(146,86,175,0.09) 46%, rgba(146,86,175,0) 72%)',
                                filter: 'blur(14px)',
                            }}
                            animate={{ opacity: [0.65, 1, 0.65], scale: [0.96, 1.05, 0.96] }}
                            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                        />

                        {/* The artwork itself — never stretched: intrinsic ratio is locked
                            and object-contain guarantees it letterboxes rather than distorts. */}
                        <motion.div
                            className="relative"
                            animate={{ y: [0, -12, 0] }}
                            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <picture>
                                <source srcSet="/images/hero-laptop-new.webp" type="image/webp" />
                                <img
                                    src="/images/hero-laptop-new.png"
                                    alt="Laptop showing code, surrounded by Web Development, Cloud Solutions, AI Solutions and App Development service cards"
                                    width={1446}
                                    height={925}
                                    fetchPriority="high"
                                    decoding="async"
                                    draggable={false}
                                    className="block w-full h-auto max-w-[720px] lg:max-h-[calc(100svh-150px)] mx-auto select-none object-contain"
                                    style={{ aspectRatio: '1446 / 925' }}
                                />
                            </picture>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
