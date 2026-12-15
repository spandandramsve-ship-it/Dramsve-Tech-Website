import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/ui/SectionWrapper';
import { Helmet } from 'react-helmet-async';
import { HiArrowLeft } from 'react-icons/hi2';

const blogData = {
    'future-of-ai-in-enterprise': {
        title: 'The Future of AI in Enterprise Software',
        category: 'AI Updates', date: 'Feb 15, 2024', readTime: '8 min read',
        content: `Artificial intelligence is no longer a buzzword — it's a foundational layer in modern enterprise software. From intelligent automation to predictive analytics, AI is reshaping how companies build, deploy, and maintain their technology stack.\n\n## Key Trends\n\n**1. AI-Powered Code Generation** — Tools like GitHub Copilot and Cursor are accelerating developer productivity by 40-60%. Enterprise teams adopting AI-assisted development ship features faster with fewer bugs.\n\n**2. Predictive Maintenance** — ML models can predict system failures before they happen, reducing downtime by up to 70%. This is especially critical for SaaS platforms serving thousands of concurrent users.\n\n**3. Intelligent Customer Support** — AI chatbots powered by large language models are handling 80%+ of tier-1 support tickets, freeing human agents for complex issues.\n\n## What This Means for Businesses\n\nCompanies that invest in AI-native architecture today will have a significant competitive advantage. At DRAMSVE, we help enterprises integrate AI capabilities into their existing systems without the complexity of building from scratch.\n\nThe future isn't about replacing humans with AI — it's about augmenting human capabilities with intelligent systems that learn and adapt.`,
        related: ['building-scalable-saas', 'devops-best-practices-2024'],
    },
    'building-scalable-saas': {
        title: 'Building Scalable SaaS: Architecture Patterns',
        category: 'Tech Trends', date: 'Feb 10, 2024', readTime: '12 min read',
        content: `Building a SaaS platform that scales from 10 to 10 million users requires deliberate architecture decisions from day one.\n\n## Core Patterns\n\n**1. Multi-Tenancy** — Choose between database-per-tenant, schema-per-tenant, or shared database with row-level isolation.\n\n**2. Event-Driven Architecture** — Decouple services using message queues to handle spikes without cascading failures.\n\n**3. Horizontal Scaling** — Design stateless services that can be replicated behind load balancers.\n\n## Our Approach at DRAMSVE\n\nWe follow a "scale-ready" approach — building for today's needs while ensuring the architecture can handle 100x growth without rewriting.`,
        related: ['future-of-ai-in-enterprise', 'react-performance-optimization'],
    },
    'react-performance-optimization': {
        title: 'React Performance: Beyond the Basics',
        category: 'Development Tutorials', date: 'Feb 5, 2024', readTime: '10 min read',
        content: `React applications can become sluggish as they grow. Here are advanced techniques we use at DRAMSVE to keep our apps blazing fast.\n\n## Techniques\n\n**1. Code Splitting with React.lazy** — Only load the code users need for their current view.\n\n**2. Virtual Scrolling** — Render only visible items in long lists using react-window or virtuoso.\n\n**3. useMemo and useCallback** — Prevent unnecessary recalculations and re-renders.\n\n**4. Image Optimization** — Use next-gen formats (WebP, AVIF) with responsive srcsets.\n\nThese optimizations helped us achieve Lighthouse performance scores of 95+ across all our client projects.`,
        related: ['building-scalable-saas', 'devops-best-practices-2024'],
    },
    'skill-based-hiring-future': {
        title: 'Why Skill-Based Hiring is the Future',
        category: 'Industry Insights', date: 'Jan 28, 2024', readTime: '6 min read',
        content: `Traditional hiring is broken. Requiring 4-year degrees eliminates talented candidates who learned through bootcamps, self-study, or hands-on experience.\n\n## The DRAMSVE Approach\n\nAt DRAMSVE, we hire based on what you can build — not where you studied. Our internship program is open to 10th pass and above because we believe skills matter more than credentials.\n\nThis approach has helped us discover exceptional talent that traditional hiring processes would have overlooked entirely.`,
        related: ['future-of-ai-in-enterprise'],
    },
    'devops-best-practices-2024': {
        title: 'DevOps Best Practices for 2024',
        category: 'Tech Trends', date: 'Jan 20, 2024', readTime: '9 min read',
        content: `Modern DevOps is about more than CI/CD pipelines. Here are the practices every engineering team should adopt in 2024.\n\n## Essentials\n\n**1. Infrastructure as Code** — Terraform and Pulumi for reproducible environments.\n\n**2. GitOps** — Use Git as the single source of truth for infrastructure state.\n\n**3. Observability** — Logs, metrics, and traces with tools like Datadog and Grafana.\n\n**4. Security Shifting Left** — Integrate SAST/DAST tools into your CI pipeline.`,
        related: ['building-scalable-saas'],
    },
    'edtech-case-study-deep-dive': {
        title: 'How We Built EduVerse: An EdTech Case Study',
        category: 'Case Studies', date: 'Jan 15, 2024', readTime: '15 min read',
        content: `EduVerse is our flagship education platform serving 10,000+ concurrent learners. Here's a deep dive into the technical decisions behind it.\n\n## Architecture\n\nWe chose a microservices architecture with event-driven communication. Core services include Authentication, Course Management, Video Streaming, Analytics, and Notifications.\n\n## Key Challenges\n\n- Real-time collaboration for 10,000+ users\n- Video streaming with adaptive bitrate\n- Multi-language support\n- SCORM compliance\n\n## Results\n\n99.9% uptime, 3x engagement increase, and 45% faster content delivery compared to the previous platform.`,
        related: ['building-scalable-saas', 'react-performance-optimization'],
    },
};

export default function BlogPost() {
    const { slug } = useParams();
    const post = blogData[slug];

    if (!post) {
        return (
            <SectionWrapper>
                <div className="text-center py-20">
                    <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text)' }}>Post Not Found</h2>
                    <Link to="/blog" className="font-medium" style={{ color: 'var(--accent)' }}>← Back to Blog</Link>
                </div>
            </SectionWrapper>
        );
    }

    return (
        <>
            <Helmet>
                <title>{post.title} — DRAMSVE Blog</title>
                <meta name="description" content={post.content.substring(0, 160)} />
            </Helmet>

            <section className="page-hero" style={{ backgroundColor: 'var(--bg)' }}>
                <div className="container-custom px-4 lg:px-8">
                    <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-medium mb-8" style={{ color: 'var(--accent)' }}>
                        <HiArrowLeft /> Back to Blog
                    </Link>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full inline-block mb-4" style={{ backgroundColor: 'var(--bg-alt)', color: 'var(--accent)', border: '1px solid var(--border)' }}>
                            {post.category}
                        </span>
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ color: 'var(--text)' }}>{post.title}</h1>
                        <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                            <span>{post.date}</span><span>·</span><span>{post.readTime}</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            <SectionWrapper>
                <div className="max-w-3xl mx-auto">
                    <div className="prose-custom" style={{ color: 'var(--text-secondary)' }}>
                        {post.content.split('\n\n').map((para, i) => {
                            if (para.startsWith('## ')) {
                                return <h2 key={i} className="text-2xl font-bold mt-10 mb-4" style={{ color: 'var(--text)' }}>{para.replace('## ', '')}</h2>;
                            }
                            if (para.startsWith('**')) {
                                return <p key={i} className="mb-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: para.replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--text)">$1</strong>') }} />;
                            }
                            if (para.startsWith('- ')) {
                                return (
                                    <ul key={i} className="list-disc pl-6 mb-4 space-y-2">
                                        {para.split('\n').map((item, j) => (
                                            <li key={j}>{item.replace('- ', '')}</li>
                                        ))}
                                    </ul>
                                );
                            }
                            return <p key={i} className="mb-4 leading-relaxed">{para}</p>;
                        })}
                    </div>

                    {post.related && post.related.length > 0 && (
                        <div className="mt-16 pt-8" style={{ borderTop: '1px solid var(--border)' }}>
                            <h3 className="text-xl font-bold mb-6" style={{ color: 'var(--text)' }}>Related Articles</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {post.related.map((slug) => {
                                    const rel = blogData[slug];
                                    if (!rel) return null;
                                    return (
                                        <Link key={slug} to={`/blog/${slug}`} className="p-4 rounded-xl transition-all duration-300" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-card)' }}>
                                            <h4 className="font-semibold mb-1" style={{ color: 'var(--text)' }}>{rel.title}</h4>
                                            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{rel.readTime}</span>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </SectionWrapper>
        </>
    );
}
