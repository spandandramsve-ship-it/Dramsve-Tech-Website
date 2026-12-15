import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiChevronDown } from 'react-icons/hi2';

export default function Accordion({ items }) {
    const [openIndex, setOpenIndex] = useState(null);

    const toggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="space-y-4">
            {items.map((item, index) => (
                <div
                    key={index}
                    className="rounded-xl overflow-hidden transition-all duration-300"
                    style={{
                        backgroundColor: 'var(--bg-card)',
                        border: '1px solid var(--border)',
                        boxShadow: 'var(--shadow-card)',
                    }}
                >
                    <button
                        onClick={() => toggle(index)}
                        className="w-full flex items-center justify-between p-6 text-left cursor-pointer"
                        style={{ color: 'var(--text)' }}
                    >
                        <div className="flex items-center gap-4">
                            {item.icon && (
                                <span
                                    className="text-2xl"
                                    style={{ color: 'var(--accent)' }}
                                >
                                    {item.icon}
                                </span>
                            )}
                            <span className="text-lg font-semibold">{item.title}</span>
                        </div>
                        <motion.span
                            animate={{ rotate: openIndex === index ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <HiChevronDown className="text-xl" />
                        </motion.span>
                    </button>

                    <AnimatePresence>
                        {openIndex === index && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: 'easeInOut' }}
                                className="overflow-hidden"
                            >
                                <div
                                    className="px-6 pb-6"
                                    style={{ color: 'var(--text-secondary)' }}
                                >
                                    {item.content}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            ))}
        </div>
    );
}
