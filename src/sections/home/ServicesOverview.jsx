import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import SectionWrapper from '../../components/ui/SectionWrapper';
import SectionHeading from '../../components/ui/SectionHeading';
import OutlineIcon from '../../components/ui/OutlineIcon';
import { toneFor } from '../../components/ui/iconTone';
import {
    HiOutlineCodeBracket,
    HiOutlineGlobeAlt,
    HiOutlineDevicePhoneMobile,
    HiOutlineCube,
    HiOutlinePaintBrush,
    HiOutlineCloud,
} from 'react-icons/hi2';

const services = [
    {
        icon: <HiOutlineCodeBracket />,
        title: 'Custom Software Development',
        description: 'We do not force your business into pre-made software; We build custom software designed specifically for your purpose.',
        gradient: 'linear-gradient(135deg, var(--primary), var(--primary-light))',
    },
    {
        icon: <HiOutlineGlobeAlt />,
        title: 'Web Development',
        description: 'Your website is the living proof of your business. We build high-performance web applications using modern frameworks to maximize speed, boost SEO, and drive deep user engagement.',
        gradient: 'linear-gradient(135deg, var(--accent), var(--accent-dark))',
    },
    {
        icon: <HiOutlineDevicePhoneMobile />,
        title: 'Mobile App Development',
        description: 'We build apps that feel like a natural extension of the device. By leveraging modern frameworks, we deliver native-level speed and offline reliability that keeps your audience engaged cross-platform.',
        gradient: 'linear-gradient(135deg, var(--primary-light), var(--accent))',
    },
    {
        icon: <HiOutlineCube />,
        title: 'SaaS Product Development',
        description: 'SaaS is more than code. From multi-tenancy to subscription logic, we build the architectural backbone that scales your platform from ten users to ten thousands.',
        gradient: 'linear-gradient(135deg, var(--accent-dark), var(--primary))',
    },
    {
        icon: <HiOutlinePaintBrush />,
        title: 'UI/UX & Product Design',
        description: 'We blend cognitive psychology with modern aesthetics to build product interfaces that are not just easy to use, they are impossible to forget.',
        gradient: 'linear-gradient(135deg, var(--gold), var(--accent))',
    },
    {
        icon: <HiOutlineCloud />,
        title: 'Cloud & DevOps',
        description: 'We forge resilient cloud environments and automated DevOps pipelines that eliminate downtime.',
        gradient: 'linear-gradient(135deg, var(--primary), var(--accent-dark))',
    },
];

// Hover treatment per icon tone, so the border and lift-shadow pick up the same
// brand colour the card's outline icon already uses.
const hoverTone = {
    purple: {
        border: 'var(--primary)',
        shadow: '0 18px 38px -12px rgba(117,64,143,0.38), 0 4px 12px rgba(117,64,143,0.10)',
    },
    green: {
        border: 'var(--accent)',
        shadow: '0 18px 38px -12px rgba(79,122,0,0.34), 0 4px 12px rgba(79,122,0,0.10)',
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            delay: i * 0.12,
            duration: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94],
        },
    }),
};

export default function ServicesOverview() {
    const { isLuxury } = useTheme();

    return (
        <SectionWrapper id="services-overview">
            {/* Header */}
            <div className="relative mb-16">
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full blur-3xl opacity-20 pointer-events-none"
                    style={{ background: 'var(--primary-light)' }}
                />
                <SectionHeading
                    title={
                        <>
                            Your Vision,{' '}
                            <span style={{ color: 'var(--primary)' }}>Engineered.</span>
                        </>
                    }
                    description="From blueprint to launch, we build the architectural foundation for your business software."
                    className="relative"
                />
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {services.map((service, index) => {
                    const tone = toneFor(index);
                    const hover = hoverTone[tone];

                    return (
                    <motion.div
                        key={service.title}
                        custom={index}
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-40px' }}
                        whileHover={{ y: -8, transition: { duration: 0.3 } }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = hover.border;
                            e.currentTarget.style.boxShadow = hover.shadow;
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'var(--border)';
                            e.currentTarget.style.boxShadow = 'var(--shadow-card)';
                        }}
                        className="group relative rounded-2xl p-6 md:p-8 overflow-hidden transition-[border-color,box-shadow] duration-400"
                        style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border)',
                            boxShadow: 'var(--shadow-card)',
                        }}
                    >
                        {/* Gradient Accent Line - top */}
                        <div
                            className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                            style={{ background: service.gradient }}
                        />

                        {/* Hover Glow Effect */}
                        <div
                            className="absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-700"
                            style={{ background: service.gradient }}
                        />

                        {/* Icon */}
                        <OutlineIcon
                            tone={tone}
                            size="3rem"
                            className="mb-6 transition-transform duration-500 group-hover:scale-110"
                        >
                            {service.icon}
                        </OutlineIcon>

                        {/* Title */}
                        <h3
                            className="text-xl font-semibold mb-3 transition-colors duration-300"
                            style={{ color: 'var(--text)' }}
                        >
                            {service.title}
                        </h3>

                        {/* Description */}
                        <p
                            className="text-sm leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            {service.description}
                        </p>

                        {/* Bottom accent dot */}
                        <motion.div
                            className="mt-6 flex items-center gap-2"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.12 + 0.4 }}
                        >
                            <div
                                className="w-2 h-2 rounded-full"
                                style={{ background: service.gradient }}
                            />
                        </motion.div>
                    </motion.div>
                    );
                })}
            </div>
        </SectionWrapper>
    );
}
