import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import Button from '../../components/ui/Button';
import BrandRule from '../../components/ui/BrandRule';
import { HiArrowRight } from 'react-icons/hi2';

export default function FinalCTA() {
    const { isLuxury } = useTheme();

    return (
        <section className="section-padding relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0">
                <div
                    className="absolute inset-0"
                    style={{
                        background: isLuxury
                            ? 'linear-gradient(180deg, var(--bg), var(--bg-alt))'
                            : 'linear-gradient(180deg, var(--bg-alt), var(--bg))',
                    }}
                />
                <motion.div
                    animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl"
                    style={{ backgroundColor: 'var(--accent)' }}
                />
            </div>

            <div className="container-custom relative z-10 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 tracking-tight"
                    style={{ color: 'var(--text)' }}
                >
                    Let’s talk{' '}
                    <span style={{ color: 'var(--primary)' }}>vision.</span>{' '}
                    Let’s talk scale.
                </motion.h2>
                <BrandRule className="mb-6" />
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-base md:text-lg max-w-2xl mx-auto mb-10"
                    style={{ color: 'var(--text-secondary)' }}
                >
                    Ready to transform your business with enterprise-grade software?
                    Let's discuss your project & discover what's possible.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Link to="/contact">
                        <Button variant="accent" size="lg" icon={<HiArrowRight />}>
                            Book a Consultation
                        </Button>
                    </Link>
                    {/* Pointed at /portfolio before that page was disabled */}
                    <Link to="/services">
                        <Button variant="secondary" size="lg">
                            Explore Our Services
                        </Button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
