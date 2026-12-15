import SectionWrapper from '../../components/ui/SectionWrapper';
import SectionHeading from '../../components/ui/SectionHeading';
import AnimatedCounter from '../../components/ui/AnimatedCounter';
import { useTheme } from '../../context/ThemeContext';
import { motion } from 'framer-motion';
import {
    HiOutlineAcademicCap,
    HiOutlineRocketLaunch,
    HiOutlineUserGroup,
    HiOutlineBriefcase,
} from 'react-icons/hi2';

const stats = [
    { end: 5, suffix: '+', label: 'Years Experience', icon: <HiOutlineBriefcase /> },
    { end: 5, suffix: '+', label: 'Projects Delivered', icon: <HiOutlineRocketLaunch /> },
    { end: 30, suffix: '+', label: 'Clients Served', icon: <HiOutlineUserGroup /> },
    { end: 100, suffix: '+', label: 'Interns Trained', icon: <HiOutlineAcademicCap /> },
];

const acronymLetters = [
    { letter: 'D', word: 'igital', color: 'var(--primary)' },
    { letter: 'R', word: 'esearch', color: 'var(--accent)' },
    { letter: 'A', word: 'nalytics', color: 'var(--primary-light)' },
    { letter: 'M', word: 'anagement', color: 'var(--accent-dark)' },
    { letter: 'S', word: 'oftware', color: 'var(--primary)' },
    { letter: 'V', word: 'ision', color: 'var(--accent)' },
    { letter: 'E', word: 'ngineering', color: 'var(--primary-light)' },
];

export default function AboutSnapshot() {
    const { isLuxury } = useTheme();

    return (
        <SectionWrapper id="about-snapshot">
            <div className="relative">
                {/* Decorative background elements.
                    These sit in a clipped layer: at -right-20 / -left-20 they used to
                    stick 80px past the container, which widened the document on phones
                    and pushed the fixed navbar's menu button off-screen. */}
                <div
                    className="absolute inset-0 overflow-hidden pointer-events-none"
                    aria-hidden="true"
                >
                    <div
                        className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-10"
                        style={{ background: 'var(--primary)' }}
                    />
                    <div
                        className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full blur-3xl opacity-10"
                        style={{ background: 'var(--accent)' }}
                    />
                </div>

                {/* Section Header */}
                <SectionHeading
                    eyebrow="About DRAMSVE"
                    tone="purple"
                    title={
                        <>
                            Blueprint. Build.{' '}
                            <span style={{ color: 'var(--primary)' }}>Launch.</span>
                        </>
                    }
                    className="mb-16 relative"
                />

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-20">
                    {/* Left: Description */}
                    <div>
                        <motion.p
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-base md:text-lg leading-relaxed mb-8"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            Dramsve is  an emerging software solutions firm focused on building high-performance digital products. We specialize in SaaS platforms, web development, custom enterprise software, and mobile applications.
                        </motion.p>

                        {/* Acronym Breakdown */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="rounded-2xl p-6 md:p-8"
                            style={{
                                backgroundColor: 'var(--bg-alt)',
                                border: '1px solid var(--border)',
                            }}
                        >
                            <p
                                className="text-sm font-medium uppercase tracking-wider mb-5"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                What Does DRAMSVE stands for
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {acronymLetters.map((item, i) => (
                                    <motion.span
                                        key={item.letter + item.word}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.08 + 0.3, duration: 0.4 }}
                                        className="inline-flex items-baseline text-base md:text-lg"
                                    >
                                        <span
                                            className="font-bold text-xl md:text-2xl"
                                            style={{ color: item.color }}
                                        >
                                            {item.letter}
                                        </span>
                                        <span style={{ color: 'var(--text-secondary)' }}>
                                            {item.word}
                                        </span>
                                        {i < acronymLetters.length - 1 && (
                                            <span
                                                className="mx-1 text-xs"
                                                style={{ color: 'var(--border)' }}
                                            >
                                                ·
                                            </span>
                                        )}
                                    </motion.span>
                                ))}
                            </div>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.9 }}
                                className="text-sm mt-4"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                — the pillars of everything we build.
                            </motion.p>
                        </motion.div>
                    </div>

                    {/* Right: Stats Grid */}
                    <div className="grid grid-cols-2 gap-5 md:gap-6">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.12 + 0.2, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                                whileHover={{ y: -4, transition: { duration: 0.3 } }}
                                className="relative rounded-2xl p-6 md:p-8 text-center overflow-hidden group"
                                style={{
                                    backgroundColor: 'var(--bg-card)',
                                    border: '1px solid var(--border)',
                                    boxShadow: 'var(--shadow-card)',
                                }}
                            >
                                {/* Hover glow */}
                                <div
                                    className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl"
                                    style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))' }}
                                />
                                {/* Icon */}
                                <div
                                    className="w-10 h-10 rounded-lg flex items-center justify-center text-lg mb-4 mx-auto"
                                    style={{
                                        background: `linear-gradient(135deg, var(--primary), var(--accent))`,
                                        color: '#ffffff',
                                    }}
                                >
                                    {stat.icon}
                                </div>
                                <AnimatedCounter
                                    end={stat.end}
                                    suffix={stat.suffix}
                                    label={stat.label}
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
}
