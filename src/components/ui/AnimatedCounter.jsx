import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export default function AnimatedCounter({
    end,
    duration = 2,
    suffix = '',
    prefix = '',
    label,
    color,
    labelColor,
}) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;

        let startTime;
        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [isInView, end, duration]);

    return (
        <motion.div
            ref={ref}
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
        >
            <div
                className="text-4xl md:text-5xl font-bold mb-2"
                style={{ color: color || 'var(--accent)' }}
            >
                {prefix}{count}{suffix}
            </div>
            {label && (
                <div
                    className="text-sm md:text-base font-medium uppercase tracking-wider"
                    style={{ color: labelColor || 'var(--text-secondary)' }}
                >
                    {label}
                </div>
            )}
        </motion.div>
    );
}
