import { motion } from 'framer-motion';
import EyebrowPill from './EyebrowPill';
import BrandRule from './BrandRule';

/**
 * Shared section header, styled to match the hero: tinted eyebrow pill, a
 * headline whose accent word is solid brand purple, the three-tone brand rule,
 * then the supporting copy.
 *
 * `as` switches between <h1> (page heroes) and <h2> (in-page sections).
 */
export default function SectionHeading({
    eyebrow,
    tone = 'green',
    title,
    description,
    as = 'h2',
    align = 'center',
    className = '',
}) {
    const Title = as;
    const isCenter = align === 'center';
    const isHero = as === 'h1';

    return (
        <div
            className={`${isCenter ? 'text-center items-center' : 'text-center lg:text-left items-center lg:items-start'} flex flex-col ${className}`}
        >
            {eyebrow && (
                <EyebrowPill tone={tone} className="mb-5">
                    {eyebrow}
                </EyebrowPill>
            )}

            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={isCenter ? 'w-full' : 'w-full'}
            >
                <Title
                    className={`font-bold tracking-tight mb-5 ${isHero
                            ? 'text-4xl md:text-5xl lg:text-6xl'
                            : 'text-3xl md:text-4xl lg:text-5xl'
                        }`}
                    style={{ color: 'var(--text)' }}
                >
                    {title}
                </Title>
            </motion.div>

            <BrandRule align={isCenter ? 'center' : 'responsive'} className="mb-6" />

            {description && (
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className={`text-base md:text-lg leading-relaxed max-w-2xl ${isCenter ? 'mx-auto' : 'mx-auto lg:mx-0'
                        }`}
                    style={{ color: 'var(--text-secondary)' }}
                >
                    {description}
                </motion.p>
            )}
        </div>
    );
}
