import HeroSection from '../sections/home/HeroSection';
import ServicesOverview from '../sections/home/ServicesOverview';
import AboutSnapshot from '../sections/home/AboutSnapshot';
import TechStackSection from '../sections/home/TechStackSection';
import CaseStudiesSection from '../sections/home/CaseStudiesSection';
import TestimonialsSection from '../sections/home/TestimonialsSection';
// Hidden while the Internship page is disabled (its only CTA points there).
// import InternshipBanner from '../sections/home/InternshipBanner';
import FinalCTA from '../sections/home/FinalCTA';

export default function Home() {
    return (
        <>
            <HeroSection />
            <TechStackSection />
            <ServicesOverview />
            <CaseStudiesSection />
            {/* <AboutSnapshot /> */}
            {/* <InternshipBanner /> */}
            <TestimonialsSection />
            <FinalCTA />
        </>
    );
}
