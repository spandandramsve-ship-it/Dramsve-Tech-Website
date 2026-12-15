import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../../components/ui/SectionWrapper';
import SectionHeading from '../../components/ui/SectionHeading';
import Avatar from '../../components/ui/Avatar';

const testimonials = [
    {
        text: 'DRAMSVE delivered our entire LMS platform in record time. The quality of code and attention to scalability was impressive. They feel like an extension of our own team.',
        name: 'Prathmesh Sanap',
        role: 'CTO, EduVerse',
    },
    {
        text: 'From concept to launch, DRAMSVE understood our retail challenges and built a SaaS solution that our 50+ stores rely on daily. Truly enterprise-grade work.',
        name: 'Khushal Nikam',
        role: 'Founder, RetailFlow',
    },
    {
        text: 'Their expertise in healthcare compliance and modern tech stack gave us confidence from day one. The unified dashboard they built has saved us hundreds of hours.',
        name: 'Aryan Sonawane',
        role: 'Director, HealthSync',
    },
    {
        text: 'The internship program at DRAMSVE was transformative. I went from basic coding to building production-ready features in just 3 months.',
        name: 'Sneha Reddy',
        role: 'Product Manager, TechStartup',
    },
    {
        text: 'DRAMSVE\'s team built us a seamless examination platform that handles thousands of concurrent users. Their technical expertise is outstanding.',
        name: 'Meera Joshi',
        role: 'CEO, MyTestCart',
    },
    {
        text: 'Working with DRAMSVE on our digital marketing website was a fantastic experience. They delivered a performant, modern site that converts visitors into clients.',
        name: 'Arjun Mehta',
        role: 'Founder, Aimers Media',
    },
    {
        text: 'The cloud infrastructure DRAMSVE set up for us reduced our deployment time by 70% and eliminated downtime. Their DevOps practice is world-class.',
        name: 'Vikram Singh',
        role: 'CTO, AgriConnect',
    },
    {
        text: 'DRAMSVE built our academy website with an intuitive design that parents and students love. The online admission system has streamlined our entire enrollment process.',
        name: 'Anjali Desai',
        role: 'Principal, New Grace Academy',
    },
    {
        text: 'Their inclusive hiring approach attracted brilliant developers to our project. The code quality and communication were consistently excellent throughout.',
        name: 'Kavita Rao',
        role: 'VP Engineering, FinTrack',
    },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

function TestimonialsColumn({ className, testimonials: items, duration = 10 }) {
    return (
        <div className={className}>
            <motion.ul
                animate={{ translateY: '-50%' }}
                transition={{
                    duration,
                    repeat: Infinity,
                    ease: 'linear',
                    repeatType: 'loop',
                }}
                className="flex flex-col gap-6 pb-6 list-none m-0 p-0"
            >
                {[0, 1].map((copy) => (
                    <React.Fragment key={copy}>
                        {items.map((item, i) => (
                            <motion.li
                                key={`${copy}-${i}`}
                                aria-hidden={copy === 1 ? 'true' : 'false'}
                                whileHover={{
                                    scale: 1.03,
                                    y: -8,
                                    transition: { type: 'spring', stiffness: 400, damping: 17 },
                                }}
                                className="p-8 md:p-10 rounded-3xl max-w-xs w-full transition-all duration-300 cursor-default select-none group"
                                style={{
                                    backgroundColor: 'var(--bg-card)',
                                    border: '1px solid var(--border)',
                                    boxShadow: 'var(--shadow-card)',
                                }}
                            >
                                <blockquote className="m-0 p-0">
                                    <p
                                        className="leading-relaxed font-normal m-0 text-sm"
                                        style={{ color: 'var(--text-secondary)' }}
                                    >
                                        "{item.text}"
                                    </p>
                                    <footer className="flex items-center gap-3 mt-6">
                                        <Avatar
                                            name={item.name}
                                            size={40}
                                            className="transition-transform duration-300 ease-in-out group-hover:scale-105"
                                        />
                                        <div className="flex flex-col">
                                            <cite
                                                className="font-semibold not-italic tracking-tight leading-5 text-sm"
                                                style={{ color: 'var(--text)' }}
                                            >
                                                {item.name}
                                            </cite>
                                            <span
                                                className="text-xs leading-5 tracking-tight mt-0.5"
                                                style={{ color: 'var(--text-secondary)' }}
                                            >
                                                {item.role}
                                            </span>
                                        </div>
                                    </footer>
                                </blockquote>
                            </motion.li>
                        ))}
                    </React.Fragment>
                ))}
            </motion.ul>
        </div>
    );
}

export default function TestimonialsSection() {
    return (
        <SectionWrapper id="testimonials">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
                <SectionHeading
                    eyebrow="Testimonials"
                    title={
                        <>
                            What Our <span style={{ color: 'var(--primary)' }}>Clients</span> Say
                        </>
                    }
                    description="Trusted by startups and enterprises to deliver software that makes a difference."
                    className="mb-14"
                />

                {/* 3-Column Scrolling Testimonials */}
                <div
                    className="flex justify-center gap-6 mt-10 max-h-[740px] overflow-hidden"
                    style={{
                        maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
                        WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
                    }}
                    role="region"
                    aria-label="Scrolling Testimonials"
                >
                    <TestimonialsColumn testimonials={firstColumn} duration={15} />
                    <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
                    <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
                </div>
            </motion.div>
        </SectionWrapper>
    );
}
