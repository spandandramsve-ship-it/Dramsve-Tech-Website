import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import Button from '../../components/ui/Button';
import { HiAcademicCap } from 'react-icons/hi2';

export default function InternshipBanner() {
    const { isLuxury } = useTheme();

    return (
        <section className="section-padding">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative rounded-3xl overflow-hidden p-8 md:p-12 lg:p-16"
                    style={{
                        background: isLuxury
                            ? 'linear-gradient(135deg, var(--primary), var(--primary-light))'
                            : 'linear-gradient(135deg, var(--primary), var(--primary-light))',
                    }}
                >
                    {/* Background decoration */}
                    <div
                        className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20"
                        style={{ backgroundColor: 'var(--accent)' }}
                    />
                    <div
                        className="absolute bottom-0 left-0 w-48 h-48 rounded-full blur-3xl opacity-15"
                        style={{ backgroundColor: isLuxury ? 'var(--gold)' : 'var(--accent)' }}
                    />

                    <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                        <div className="flex-1 text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 mb-6">
                                <HiAcademicCap className="text-white text-lg" />
                                <span className="text-white text-sm font-medium">
                                    Internship Program
                                </span>
                            </div>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                                Open to All Tech Students
                            </h2>
                            <p className="text-white/80 text-base md:text-lg max-w-xl">
                                Skills Matter — Not Just Degrees. Join our structured 3-month internship
                                program with live projects, mentorship, and career opportunities.
                            </p>
                        </div>
                        <div className="flex-shrink-0">
                            <Link to="/internship">
                                <Button variant="accent" size="lg" icon={<HiAcademicCap />}>
                                    Apply for Internship
                                </Button>
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
