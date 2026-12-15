import { motion } from 'framer-motion';
import {
    HiOutlineCloudArrowUp,
    HiOutlineWindow,
    HiOutlineDevicePhoneMobile,
    HiOutlineCircleStack,
} from 'react-icons/hi2';
import { FaBrain } from 'react-icons/fa';

/* ---------------------------------------------------------------------------
 * Orbit geometry, expressed in the 0–100 coordinate space of the illustration.
 * Each string is a complete ellipse centred on (50,50); the tilt is baked into
 * the arc's x-axis-rotation parameter so that <animateMotion path="..."> can
 * follow the same curve that is painted on screen.
 * ------------------------------------------------------------------------- */
const ORBIT_OUTER =
    'M 10.39 55.57 A 40 29 -8 1 1 89.61 44.43 A 40 29 -8 1 1 10.39 55.57';
const ORBIT_INNER =
    'M 18.05 38.37 A 34 33 20 1 1 81.95 61.63 A 34 33 20 1 1 18.05 38.37';

/* Service cards: x/y are percentages of the box, measured to the card centre. */
const cards = [
    {
        id: 'cloud',
        lines: ['Cloud', 'Solutions'],
        Icon: HiOutlineCloudArrowUp,
        color: 'var(--accent-light)',
        x: 14,
        y: 30,
        float: 5.5,
        delay: 0,
    },
    {
        id: 'web',
        lines: ['Web', 'Development'],
        Icon: HiOutlineWindow,
        color: 'var(--primary)',
        x: 48.5,
        y: 11,
        float: 6.5,
        delay: 0.8,
    },
    {
        id: 'ai',
        lines: ['AI Solutions'],
        Icon: FaBrain,
        color: 'var(--accent-light)',
        x: 87,
        y: 31,
        float: 5,
        delay: 1.5,
    },
    {
        id: 'app',
        lines: ['App', 'Development'],
        Icon: HiOutlineDevicePhoneMobile,
        color: 'var(--orange)',
        x: 22,
        y: 69,
        float: 6,
        delay: 0.4,
    },
    {
        id: 'data',
        lines: ['Data &', 'Analytics'],
        Icon: HiOutlineCircleStack,
        color: 'var(--primary)',
        x: 77,
        y: 72,
        float: 7,
        delay: 1.1,
    },
];

export default function HeroIllustration() {
    return (
        /* container-type lets every child size itself in `cqw`, so the whole
           composition scales as one piece at any breakpoint. */
        <div
            className="relative w-full mx-auto"
            style={{ containerType: 'inline-size', aspectRatio: '1 / 1', maxWidth: '620px' }}
        >
            {/* Soft lavender wash behind the whole scene */}
            <div
                className="absolute rounded-full pointer-events-none"
                style={{
                    inset: '6%',
                    background:
                        'radial-gradient(circle at 50% 45%, rgba(146,86,175,0.13), rgba(146,86,175,0.04) 55%, transparent 72%)',
                }}
            />

            {/* ---------- Orbit paths + travelling connection nodes ---------- */}
            <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 w-full h-full overflow-visible"
                fill="none"
                aria-hidden="true"
            >
                <g className="hero-orbit">
                    <animateTransform
                        attributeName="transform"
                        type="rotate"
                        from="0 50 50"
                        to="360 50 50"
                        dur="90s"
                        repeatCount="indefinite"
                    />
                    <path
                        d={ORBIT_OUTER}
                        stroke="var(--primary-light)"
                        strokeOpacity="0.45"
                        strokeWidth="0.22"
                    />
                    <circle r="1.1" fill="var(--primary)">
                        <animateMotion dur="17s" repeatCount="indefinite" path={ORBIT_OUTER} />
                    </circle>
                    <circle r="0.85" fill="var(--orange)">
                        <animateMotion
                            dur="17s"
                            begin="-8.5s"
                            repeatCount="indefinite"
                            path={ORBIT_OUTER}
                        />
                    </circle>
                </g>

                <g className="hero-orbit">
                    <animateTransform
                        attributeName="transform"
                        type="rotate"
                        from="360 50 50"
                        to="0 50 50"
                        dur="120s"
                        repeatCount="indefinite"
                    />
                    <path
                        d={ORBIT_INNER}
                        stroke="var(--accent-light)"
                        strokeOpacity="0.4"
                        strokeWidth="0.22"
                    />
                    <circle r="1" fill="var(--accent-light)">
                        <animateMotion dur="21s" repeatCount="indefinite" path={ORBIT_INNER} />
                    </circle>
                    <circle r="0.8" fill="var(--primary-light)">
                        <animateMotion
                            dur="21s"
                            begin="-13s"
                            repeatCount="indefinite"
                            path={ORBIT_INNER}
                        />
                    </circle>
                </g>
            </svg>

            {/* ---------- Central software stack ---------- */}
            <div
                className="absolute"
                style={{
                    left: '50%',
                    top: '47%',
                    width: '33cqw',
                    height: '33cqw',
                    transform: 'translate(-50%, -50%)',
                }}
            >
                {/* Pulsing glow */}
                <motion.div
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        inset: '-45%',
                        background:
                            'radial-gradient(circle, rgba(146,86,175,0.30), rgba(146,86,175,0.08) 52%, transparent 70%)',
                    }}
                    animate={{ opacity: [0.65, 1, 0.65], scale: [0.94, 1.06, 0.94] }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* Floating isometric plates */}
                <motion.div
                    className="relative w-full h-full"
                    style={{ perspective: '85cqw' }}
                    animate={{ y: ['0%', '-6%', '0%'] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <div
                        className="relative w-full h-full"
                        style={{
                            transformStyle: 'preserve-3d',
                            transform: 'rotateX(52deg) rotateZ(-42deg)',
                        }}
                    >
                        <div
                            style={{
                                position: 'absolute',
                                inset: 0,
                                borderRadius: '20%',
                                transform: 'translateZ(-6.5cqw)',
                                background: 'linear-gradient(135deg, #C8AED7, #A179BC)',
                                opacity: 0.42,
                            }}
                        />
                        <div
                            style={{
                                position: 'absolute',
                                inset: '5%',
                                borderRadius: '20%',
                                transform: 'translateZ(-3.2cqw)',
                                background: 'linear-gradient(135deg, #DCC8E9, #B089CB)',
                                opacity: 0.72,
                            }}
                        />
                        <div
                            style={{
                                position: 'absolute',
                                inset: '10%',
                                borderRadius: '20%',
                                background: 'linear-gradient(135deg, #F6EFFA, #D8C2E7)',
                                boxShadow: '0 2cqw 4cqw rgba(117,64,143,0.30)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <span
                                style={{
                                    /* counter-rotate Z only, so the glyph reads
                                       horizontally while still lying on the plate */
                                    transform: 'rotateZ(42deg)',
                                    color: 'var(--primary)',
                                    fontWeight: 800,
                                    letterSpacing: '-0.05em',
                                    fontSize: 'clamp(26px, 8.5cqw, 62px)',
                                    lineHeight: 1,
                                }}
                            >
                                &lt;/&gt;
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* ---------- Service cards ---------- */}
            {cards.map((card) => {
                const { id, lines, color, x, y, float, delay } = card;
                const Icon = card.Icon;
                return (
                /* Outer div owns the centring transform. Framer Motion rebuilds
                   `transform` from its own values, so the float animation has to
                   live on a separate element or it would wipe the translate. */
                <div
                    key={id}
                    className="absolute group cursor-default"
                    style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        width: '19.5cqw',
                        minWidth: '72px',
                        transform: 'translate(-50%, -50%)',
                    }}
                >
                    <motion.div
                        animate={{ y: [0, -float, 0] }}
                        transition={{
                            duration: 4.5 + float * 0.25,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay,
                        }}
                    >
                        <motion.div
                            whileHover={{ scale: 1.08, y: -4 }}
                            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                            className="flex flex-col items-center justify-center text-center rounded-[18%]"
                            style={{
                                padding: 'clamp(8px, 2.4cqw, 18px) clamp(4px, 1.4cqw, 10px)',
                                gap: 'clamp(4px, 1.1cqw, 9px)',
                                backgroundColor: '#FFFFFF',
                                border: '1px solid var(--border)',
                                boxShadow: '0 1.2cqw 3cqw rgba(117,64,143,0.13)',
                            }}
                        >
                            <Icon
                                style={{
                                    color,
                                    fontSize: 'clamp(18px, 5.4cqw, 38px)',
                                }}
                                className="transition-transform duration-300 group-hover:scale-110"
                            />
                            <div
                                style={{
                                    color: 'var(--text)',
                                    fontWeight: 700,
                                    lineHeight: 1.25,
                                    fontSize: 'clamp(9px, 2.5cqw, 15px)',
                                }}
                            >
                                {lines.map((line) => (
                                    <div key={line}>{line}</div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
                );
            })}
        </div>
    );
}
