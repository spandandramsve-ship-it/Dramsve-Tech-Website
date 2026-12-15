import { motion } from 'framer-motion';
import {
    SiReact, SiNodedotjs, SiMongodb, SiFlutter,
    SiDocker, SiTypescript, SiPython,
    SiTailwindcss, SiFigma, SiGooglecloud, SiGit,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';

// Each logo keeps its official brand colour. Where a brand publishes a darker
// light-background variant (React, Tailwind, AWS), that one is used so the
// icon stays legible on the white/off-white card.
const techs = [
    { name: 'React', icon: SiReact, color: '#087EA4' },
    { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'Flutter', icon: SiFlutter, color: '#02569B' },
    { name: 'AWS', icon: FaAws, color: '#D97706' },
    { name: 'Docker', icon: SiDocker, color: '#2496ED' },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    { name: 'Python', icon: SiPython, color: '#3776AB' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#0EA5E9' },
    { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
    { name: 'Google Cloud', icon: SiGooglecloud, color: '#4285F4' },
    { name: 'Git', icon: SiGit, color: '#F05032' },
];

const row1 = techs.slice(0, 6);
const row2 = techs.slice(6);

function TechItem({ tech }) {
    return (
        <div
            className="flex-shrink-0 flex flex-col items-center gap-3 p-4 md:p-5 rounded-xl cursor-default group transition-all duration-300 hover:scale-105 mx-3"
            style={{
                backgroundColor: 'var(--bg-alt)',
                border: '1px solid var(--border)',
                minWidth: '120px',
            }}
        >
            <tech.icon
                className="text-3xl md:text-4xl transition-all duration-300 group-hover:scale-110"
                style={{ color: tech.color }}
            />
            <span
                className="text-xs md:text-sm font-medium text-center whitespace-nowrap"
                style={{ color: 'var(--text-secondary)' }}
            >
                {tech.name}
            </span>
        </div>
    );
}

function ScrollRow({ items, direction = 'left', duration = 25 }) {
    // Duplicate items for seamless loop
    const duplicated = [...items, ...items, ...items];
    const animationName = direction === 'left' ? 'scrollLeft' : 'scrollRight';

    return (
        <div className="overflow-hidden relative">
            {/* Edge fade masks */}
            <div
                className="absolute left-0 top-0 bottom-0 w-16 md:w-24 z-10 pointer-events-none"
                style={{
                    background: 'linear-gradient(to right, var(--bg), transparent)',
                }}
            />
            <div
                className="absolute right-0 top-0 bottom-0 w-16 md:w-24 z-10 pointer-events-none"
                style={{
                    background: 'linear-gradient(to left, var(--bg), transparent)',
                }}
            />
            <div
                className="flex"
                style={{
                    animation: `${animationName} ${duration}s linear infinite`,
                    width: 'max-content',
                }}
            >
                {duplicated.map((tech, i) => (
                    <TechItem key={`${tech.name}-${i}`} tech={tech} />
                ))}
            </div>
        </div>
    );
}

export default function TechGrid() {
    return (
        <>
            <style>{`
                @keyframes scrollLeft {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-33.333%); }
                }
                @keyframes scrollRight {
                    0% { transform: translateX(-33.333%); }
                    100% { transform: translateX(0); }
                }
            `}</style>
            <div className="flex flex-col gap-6">
                <ScrollRow items={row1} direction="left" duration={28} />
                <ScrollRow items={row2} direction="right" duration={28} />
            </div>
        </>
    );
}
