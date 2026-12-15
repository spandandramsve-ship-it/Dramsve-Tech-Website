import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiXMark, HiArrowTopRightOnSquare, HiCheckCircle } from 'react-icons/hi2';
import { getProjectIcon } from '../../data/portfolioProjects';

export default function ProjectModal({ project, onClose }) {
    const panelRef = useRef(null);
    const closeRef = useRef(null);

    // Close on Escape, and keep the page behind from scrolling.
    useEffect(() => {
        if (!project) return undefined;

        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', onKeyDown);

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();

        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [project, onClose]);

    /* Rendered into <body>: this modal is `position: fixed`, and the section it
       is called from animates a transform, which would otherwise become the
       containing block and pin the overlay inside that section. */
    if (typeof document === 'undefined') return null;

    return createPortal(
        <AnimatePresence>
            {project && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
                    style={{ backgroundColor: 'rgba(26,20,32,0.55)', backdropFilter: 'blur(6px)' }}
                    onClick={(e) => {
                        if (!panelRef.current?.contains(e.target)) onClose();
                    }}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="project-modal-title"
                >
                    <motion.div
                        ref={panelRef}
                        initial={{ opacity: 0, y: 28, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.98 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl"
                        style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border)',
                            boxShadow: 'var(--shadow-lg)',
                        }}
                    >
                        {/* Close */}
                        <button
                            ref={closeRef}
                            onClick={onClose}
                            aria-label="Close project details"
                            className="absolute top-4 right-4 z-10 p-2.5 rounded-full cursor-pointer transition-transform duration-200 hover:scale-110"
                            style={{
                                backgroundColor: 'rgba(255,255,255,0.92)',
                                color: 'var(--text)',
                                border: '1px solid var(--border)',
                                boxShadow: 'var(--shadow-card)',
                            }}
                        >
                            <HiXMark className="text-xl" />
                        </button>

                        {/* Cover */}
                        <div className="relative aspect-[16/9] overflow-hidden rounded-t-3xl">
                            <img
                                src={project.image}
                                alt={project.client}
                                className="w-full h-full object-cover object-top"
                            />
                            <div
                                className="absolute bottom-0 left-0 right-0 h-1.5"
                                style={{ background: project.gradient }}
                            />
                        </div>

                        <div className="p-6 md:p-9">
                            {/* Title row */}
                            <div className="flex items-center gap-3 mb-4 flex-wrap">
                                <div
                                    className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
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
                                id="project-modal-title"
                                className="text-2xl md:text-3xl font-bold mb-2"
                                style={{ color: 'var(--text)' }}
                            >
                                {project.client}
                            </h3>
                            <p
                                className="text-base md:text-lg font-medium mb-5"
                                style={{ color: 'var(--primary)' }}
                            >
                                {project.tagline}
                            </p>

                            <p
                                className="text-sm md:text-base leading-relaxed mb-7"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                {project.description}
                            </p>

                            {/* Highlights */}
                            {project.results?.length > 0 && (
                                <div className="mb-7">
                                    <h4
                                        className="text-xs font-bold uppercase tracking-[0.18em] mb-3"
                                        style={{ color: 'var(--text)' }}
                                    >
                                        Highlights
                                    </h4>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                        {project.results.map((r) => (
                                            <div
                                                key={r}
                                                className="flex items-center gap-2.5 text-sm px-3.5 py-2.5 rounded-xl"
                                                style={{
                                                    backgroundColor: 'var(--bg-alt)',
                                                    border: '1px solid var(--border)',
                                                    color: 'var(--text)',
                                                }}
                                            >
                                                <HiCheckCircle
                                                    className="text-base shrink-0"
                                                    style={{ color: 'var(--accent)' }}
                                                />
                                                {r}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Tech */}
                            {project.tech?.length > 0 && (
                                <div className="mb-8">
                                    <h4
                                        className="text-xs font-bold uppercase tracking-[0.18em] mb-3"
                                        style={{ color: 'var(--text)' }}
                                    >
                                        Built With
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((t) => (
                                            <span
                                                key={t}
                                                className="text-xs font-medium px-3 py-1.5 rounded-full"
                                                style={{
                                                    backgroundColor: 'var(--accent-soft)',
                                                    border: '1px solid rgba(103,158,0,0.22)',
                                                    color: 'var(--accent)',
                                                }}
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Actions */}
                            <div className="flex flex-col sm:flex-row gap-3">
                                <motion.a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.03, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-white text-base cursor-pointer"
                                    style={{
                                        background:
                                            'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                                        boxShadow: '0 8px 22px rgba(117,64,143,0.28)',
                                    }}
                                >
                                    Visit Website
                                    <HiArrowTopRightOnSquare />
                                </motion.a>
                                <motion.button
                                    onClick={onClose}
                                    whileHover={{ scale: 1.03, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="flex items-center justify-center px-7 py-3.5 rounded-full font-semibold text-base cursor-pointer"
                                    style={{
                                        color: 'var(--primary)',
                                        border: '2px solid var(--primary)',
                                        backgroundColor: 'var(--bg)',
                                    }}
                                >
                                    Close
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}
