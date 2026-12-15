import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../../components/ui/SectionWrapper';
import SectionHeading from '../../components/ui/SectionHeading';
import ProjectModal from '../../components/ui/ProjectModal';
import portfolioProjects, { getProjectIcon } from '../../data/portfolioProjects';
import { HiArrowRight } from 'react-icons/hi2';

export default function CaseStudiesSection() {
    const [activeProject, setActiveProject] = useState(null);

    return (
        <SectionWrapper id="case-studies">
            <SectionHeading
                eyebrow="Our Work"
                tone="purple"
                title={
                    <>
                        Client <span style={{ color: 'var(--primary)' }}>Projects</span>
                    </>
                }
                description="Transforming the landscapes of Education, Media, and Enterprise."
                className="mb-14"
            />

            {/* Static grid — the cards are interactive, so they must not drift */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9 max-w-5xl mx-auto">
                {portfolioProjects.map((project, i) => (
                    <motion.button
                        key={project.id}
                        type="button"
                        onClick={() => setActiveProject(project)}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{
                            duration: 0.6,
                            delay: i * 0.12,
                            ease: [0.25, 0.46, 0.45, 0.94],
                        }}
                        whileHover={{ y: -8 }}
                        className="group text-left rounded-3xl overflow-hidden cursor-pointer w-full"
                        style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border)',
                            boxShadow: 'var(--shadow-card)',
                        }}
                        aria-label={`View details for ${project.client}`}
                    >
                        {/* Cover */}
                        <div className="relative aspect-[16/10] overflow-hidden">
                            <img
                                src={project.image}
                                alt={project.client}
                                loading="lazy"
                                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                            />
                            {/* Hover veil + affordance */}
                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center"
                                style={{ background: 'rgba(26,20,32,0.45)' }}
                            >
                                <span
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm text-white"
                                    style={{
                                        background:
                                            'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                                        boxShadow: '0 8px 22px rgba(26,20,32,0.35)',
                                    }}
                                >
                                    View Details <HiArrowRight />
                                </span>
                            </div>
                            <div
                                className="absolute bottom-0 left-0 right-0 h-1.5"
                                style={{ background: project.gradient }}
                            />
                        </div>

                        {/* Body */}
                        <div className="p-6 md:p-7">
                            <div className="flex items-center gap-2.5 mb-3.5">
                                <div
                                    className="w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0"
                                    style={{ background: project.gradient, color: '#ffffff' }}
                                >
                                    {getProjectIcon(project.iconName)}
                                </div>
                                <span
                                    className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
                                    style={{
                                        backgroundColor: 'var(--primary-soft)',
                                        border: '1px solid rgba(117,64,143,0.20)',
                                        color: 'var(--primary)',
                                    }}
                                >
                                    {project.industry}
                                </span>
                            </div>

                            <h3
                                className="text-xl md:text-2xl font-bold mb-1.5"
                                style={{ color: 'var(--text)' }}
                            >
                                {project.client}
                            </h3>
                            <p
                                className="text-sm leading-relaxed mb-5"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                {project.tagline}
                            </p>

                            {/* Tech pills */}
                            <div className="flex flex-wrap gap-1.5 mb-5">
                                {project.tech.slice(0, 4).map((t) => (
                                    <span
                                        key={t}
                                        className="text-[11px] px-2.5 py-1 rounded-full font-medium"
                                        style={{
                                            backgroundColor: 'var(--bg-alt)',
                                            color: 'var(--text-secondary)',
                                            border: '1px solid var(--border)',
                                        }}
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <span
                                className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3"
                                style={{ color: 'var(--primary)' }}
                            >
                                View Details <HiArrowRight />
                            </span>
                        </div>
                    </motion.button>
                ))}
            </div>

            <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
        </SectionWrapper>
    );
}
