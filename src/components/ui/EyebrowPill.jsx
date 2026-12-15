import { motion } from 'framer-motion';

/**
 * The soft tinted badge from the hero ("Innovate · Build · Grow"), reused as the
 * eyebrow above every section heading.
 *
 * tone: 'green' (default) | 'purple' | 'orange'
 */
const tones = {
    green: {
        bg: 'var(--accent-soft)',
        border: 'rgba(103,158,0,0.22)',
        dot: 'var(--accent-light)',
        text: 'var(--accent)',
    },
    purple: {
        bg: 'var(--primary-soft)',
        border: 'rgba(117,64,143,0.20)',
        dot: 'var(--primary-light)',
        text: 'var(--primary)',
    },
    orange: {
        bg: 'var(--orange-soft)',
        border: 'rgba(253,173,70,0.38)',
        dot: 'var(--orange)',
        text: 'var(--gold)',
    },
};

export default function EyebrowPill({ children, tone = 'green', className = '' }) {
    const t = tones[tone] ?? tones.green;

    return (
        <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${className}`}
            style={{ backgroundColor: t.bg, border: `1px solid ${t.border}`, color: t.text }}
        >
            <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: t.dot }}
            />
            {children}
        </motion.span>
    );
}
