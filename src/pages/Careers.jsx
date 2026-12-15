import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionWrapper from '../components/ui/SectionWrapper';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Helmet } from 'react-helmet-async';
import { HiArrowRight, HiOutlineBriefcase, HiOutlineAcademicCap } from 'react-icons/hi2';

const openRoles = [
    { title: 'Full-Stack Developer', type: 'Full-Time', location: 'Remote / India', level: 'Junior-Mid' },
    { title: 'React Frontend Developer', type: 'Full-Time', location: 'Remote / India', level: 'Junior-Mid' },
    { title: 'Mobile App Developer (Flutter)', type: 'Full-Time', location: 'Remote', level: 'Mid' },
    { title: 'UI/UX Designer', type: 'Full-Time', location: 'Remote / India', level: 'Mid' },
    { title: 'DevOps Engineer', type: 'Full-Time', location: 'Remote', level: 'Mid-Senior' },
    { title: 'Backend Developer (Node.js)', type: 'Full-Time', location: 'Remote / India', level: 'Junior-Mid' },
];

// const careerLadder = [
//     { level: 'Intern', desc: 'Learn fundamentals, complete a capstone project', color: 'var(--accent)' },
//     { level: 'Junior Developer', desc: 'Ship features under mentorship', color: 'var(--accent)' },
//     { level: 'Developer', desc: 'Own modules, conduct code reviews', color: 'var(--accent)' },
//     { level: 'Senior Developer', desc: 'Lead architecture decisions', color: 'var(--accent)' },
//     { level: 'Team Lead', desc: 'Manage teams, drive product strategy', color: 'var(--gold)' },
// ];

export default function Careers() {
    return (
        <>
            <Helmet>
                <title>Careers — DRAMSVE Software Solutions</title>
                <meta name="description" content="Join DRAMSVE. We hire for skill, not just degrees. Open to 10th pass and above." />
            </Helmet>

            <section className="page-hero" style={{ backgroundColor: 'var(--bg)' }}>
                <div className="container-custom px-4 lg:px-8 text-center">
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-semibold uppercase tracking-widest mb-4 block" style={{ color: 'var(--accent)' }}>
                        Join Our Team
                    </motion.span>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" style={{ color: 'var(--text)' }}>
                        We Hire for <span style={{ color: 'var(--primary)' }}>Skill</span>, Not Just Degrees
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-base md:text-lg max-w-2xl mx-auto mb-6" style={{ color: 'var(--text-secondary)' }}>
                        Eligibility: 10th pass and above. We believe in talent, potential, and the drive to learn.
                    </motion.p>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-wrap justify-center gap-4">
                        <Link to="/internship"><Button variant="accent" size="lg" icon={<HiOutlineAcademicCap />}>Internship Program</Button></Link>
                    </motion.div>
                </div>
            </section>

            {/* Career Ladder */}
            {/* <SectionWrapper>
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ color: 'var(--text)' }}>Growth Path</h2>
                <div className="max-w-2xl mx-auto">
                    {careerLadder.map((step, i) => (
                        <motion.div
                            key={step.level}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-start gap-4 mb-6"
                        >
                            <div className="flex flex-col items-center">
                                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ backgroundColor: step.color }}>{i + 1}</div>
                                {i < careerLadder.length - 1 && <div className="w-px h-8 mt-1" style={{ backgroundColor: 'var(--border)' }} />}
                            </div>
                            <div className="pb-4">
                                <h4 className="font-semibold text-lg" style={{ color: 'var(--text)' }}>{step.level}</h4>
                                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{step.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </SectionWrapper> */}

            {/* Open Roles */}
            <SectionWrapper>
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: 'var(--text)' }}>Open Positions</h2>
                <p className="text-center mb-12 text-base" style={{ color: 'var(--text-secondary)' }}>Send your resume to <strong style={{ color: 'var(--accent)' }}>info@dramsve.com</strong></p>
                <div className="space-y-4 max-w-3xl mx-auto">
                    {openRoles.map((role, i) => (
                        <motion.div
                            key={role.title}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                        >
                            <Card className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6">
                                <div>
                                    <h4 className="font-semibold text-lg flex items-center gap-2" style={{ color: 'var(--text)' }}>
                                        <HiOutlineBriefcase style={{ color: 'var(--accent)' }} /> {role.title}
                                    </h4>
                                    {/* <div className="flex flex-wrap gap-3 mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                                        <span>{role.type}</span><span>·</span><span>{role.location}</span><span>·</span><span>{role.level}</span>
                                    </div> */}
                                </div>
                                <Link
                                    to="/internship"
                                    className="text-sm font-semibold flex items-center gap-1"
                                    style={{ color: 'var(--accent)' }}
                                >
                                    Apply <HiArrowRight />
                                </Link>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </SectionWrapper>
        </>
    );
}
