import { motion } from 'framer-motion';

export default function Card({
    children,
    className = '',
    hover = true,
    glass = false,
    onClick,
}) {
    return (
        <motion.div
            whileHover={hover ? { y: -4, scale: 1.01 } : {}}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={onClick}
            className={`rounded-2xl p-6 transition-all duration-300 ${glass ? 'glass' : ''} ${onClick ? 'cursor-pointer' : ''} ${className}`}
            style={{
                backgroundColor: glass ? undefined : 'var(--bg-card)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-card)',
            }}
        >
            {children}
        </motion.div>
    );
}
