import SectionWrapper from '../../components/ui/SectionWrapper';
import SectionHeading from '../../components/ui/SectionHeading';
import TechGrid from '../../components/ui/TechGrid';

export default function TechStackSection() {
    return (
        <SectionWrapper id="tech-stack">
            <SectionHeading
                // eyebrow="Our Technology Stack"
                // tone="orange"
                title={
                    <>
                        Next-gen Tools.{' '}
                        <span style={{ color: 'var(--primary)' }}>Real-world Results.</span>
                    </>
                }
                description="Building on a foundation of industry-leading tech to deliver robust, enterprise-grade solutions."
                className="mb-16"
            />
            <TechGrid />
        </SectionWrapper>
    );
}
