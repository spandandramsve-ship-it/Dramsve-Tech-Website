import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionWrapper from '../components/ui/SectionWrapper';
import Card from '../components/ui/Card';
import SectionHeading from '../components/ui/SectionHeading';
import { Helmet } from 'react-helmet-async';
import { HiOutlineMagnifyingGlass, HiArrowRight } from 'react-icons/hi2';

const blogPosts = [
    { slug: 'future-of-ai-in-enterprise', title: 'The Future of AI in Enterprise Software', excerpt: 'How artificial intelligence is reshaping enterprise software at scale.', category: 'AI Updates', date: 'Feb 15, 2024', readTime: '8 min', featured: true },
    { slug: 'building-scalable-saas', title: 'Building Scalable SaaS: Architecture Patterns', excerpt: 'Key architecture decisions for serving 10 users or 10 million.', category: 'Tech Trends', date: 'Feb 10, 2024', readTime: '12 min' },
    { slug: 'react-performance-optimization', title: 'React Performance: Beyond the Basics', excerpt: 'Advanced techniques for optimizing React apps — lazy loading, memoization, virtualization.', category: 'Development Tutorials', date: 'Feb 5, 2024', readTime: '10 min' },
    { slug: 'skill-based-hiring-future', title: 'Why Skill-Based Hiring is the Future', excerpt: 'Moving beyond degrees to focus on what candidates can actually do.', category: 'Industry Insights', date: 'Jan 28, 2024', readTime: '6 min' },
    { slug: 'devops-best-practices-2024', title: 'DevOps Best Practices for 2024', excerpt: 'CI/CD, containerization, and infrastructure-as-code patterns for every team.', category: 'Tech Trends', date: 'Jan 20, 2024', readTime: '9 min' },
    { slug: 'edtech-case-study-deep-dive', title: 'How We Built EduVerse: An EdTech Case Study', excerpt: 'Architecture, challenges, and solutions behind our largest education platform.', category: 'Case Studies', date: 'Jan 15, 2024', readTime: '15 min' },
];

const categories = ['All', 'Tech Trends', 'AI Updates', 'Development Tutorials', 'Case Studies', 'Industry Insights'];

export default function Blog() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [search, setSearch] = useState('');

    const filtered = useMemo(() => {
        return blogPosts.filter((post) => {
            const matchCat = activeCategory === 'All' || post.category === activeCategory;
            const matchSearch = post.title.toLowerCase().includes(search.toLowerCase()) || post.excerpt.toLowerCase().includes(search.toLowerCase());
            return matchCat && matchSearch;
        });
    }, [activeCategory, search]);

    const featured = blogPosts.find((p) => p.featured);

    return (
        <>
            <Helmet>
                <title>Blog — DRAMSVE Software Solutions</title>
                <meta name="description" content="Insights on technology, AI, development, and industry trends from DRAMSVE." />
            </Helmet>

            <section className="page-hero" style={{ backgroundColor: 'var(--bg)' }}>
                <div className="container-custom px-4 lg:px-8">
                    <SectionHeading
                        as="h1"
                        eyebrow="Blog & Insights"
                        tone="orange"
                        title={
                            <>
                                Ideas & <span style={{ color: 'var(--primary)' }}>Insights</span>
                            </>
                        }
                        description="Engineering notes, product thinking and lessons from the work we ship."
                    />
                </div>
            </section>

            <SectionWrapper>
                {/* Featured */}
                {featured && activeCategory === 'All' && !search && (
                    <Link to={`/blog/${featured.slug}`}>
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl p-8 md:p-12 mb-12 group cursor-pointer transition-all duration-300" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-card)' }} whileHover={{ y: -4 }}>
                            <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4 inline-block" style={{ backgroundColor: 'var(--bg-alt)', color: 'var(--accent)', border: '1px solid var(--border)' }}>Featured — {featured.category}</span>
                            <h2 className="text-2xl md:text-3xl font-bold mt-4 mb-4" style={{ color: 'var(--text)' }}>{featured.title}</h2>
                            <p className="text-base mb-4 max-w-2xl" style={{ color: 'var(--text-secondary)' }}>{featured.excerpt}</p>
                            <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                                <span>{featured.date}</span><span>·</span><span>{featured.readTime}</span>
                            </div>
                        </motion.div>
                    </Link>
                )}

                {/* Filters + Search */}
                <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
                    <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <button key={cat} onClick={() => setActiveCategory(cat)} className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer" style={{ backgroundColor: activeCategory === cat ? 'var(--accent)' : 'var(--bg-alt)', color: activeCategory === cat ? '#fff' : 'var(--text-secondary)', border: `1px solid ${activeCategory === cat ? 'var(--accent)' : 'var(--border)'}` }}>
                                {cat}
                            </button>
                        ))}
                    </div>
                    <div className="relative">
                        <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} />
                        <input type="text" placeholder="Search articles..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 pr-4 py-2.5 rounded-xl text-sm w-full md:w-64 outline-none" style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text)', border: '1px solid var(--border)' }} />
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((post, i) => (
                        <motion.div key={post.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                            <Link to={`/blog/${post.slug}`}>
                                <Card className="h-full group cursor-pointer">
                                    <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full inline-block mb-4" style={{ backgroundColor: 'var(--bg-alt)', color: 'var(--accent)', border: '1px solid var(--border)' }}>{post.category}</span>
                                    <h3 className="text-lg font-bold mb-3" style={{ color: 'var(--text)' }}>{post.title}</h3>
                                    <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>{post.excerpt}</p>
                                    <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-secondary)' }}>
                                        <span>{post.date}</span>
                                        <span className="flex items-center gap-1" style={{ color: 'var(--accent)' }}>Read more <HiArrowRight /></span>
                                    </div>
                                </Card>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div className="text-center py-16">
                        <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>No articles found.</p>
                    </div>
                )}
            </SectionWrapper>
        </>
    );
}
