import { useId } from 'react';

/**
 * Faceless avatar — a head-and-shoulders silhouette on a brand-tinted disc.
 * No facial features, no photography, nothing to attribute to a real person.
 *
 * The colourway is picked deterministically from the name, so the same person
 * always gets the same avatar across renders without storing anything.
 */
const palette = [
    { bg: '#F3ECF7', fg: '#75408F' }, // purple
    { bg: '#EEF4E2', fg: '#4F7A00' }, // green
    { bg: '#FFF1DC', fg: '#A85F00' }, // amber
    { bg: '#EDE4F4', fg: '#5A2F70' }, // deep purple
    { bg: '#E9F1DC', fg: '#3E6000' }, // deep green
];

function pickTone(seed = '') {
    let hash = 0;
    for (let i = 0; i < seed.length; i += 1) {
        hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
    }
    return palette[hash % palette.length];
}

export default function Avatar({ name = '', size = 40, className = '', style }) {
    const id = useId();
    const clipId = `avatar-clip-${id.replace(/:/g, '')}`;
    const tone = pickTone(name);

    return (
        <svg
            viewBox="0 0 64 64"
            width={size}
            height={size}
            className={`shrink-0 rounded-full ${className}`}
            style={style}
            role="img"
            aria-label={name ? `${name} avatar` : 'Avatar'}
        >
            <defs>
                <clipPath id={clipId}>
                    <circle cx="32" cy="32" r="32" />
                </clipPath>
            </defs>
            <g clipPath={`url(#${clipId})`}>
                <rect width="64" height="64" fill={tone.bg} />
                {/* head */}
                <circle cx="32" cy="24.5" r="10.5" fill={tone.fg} opacity="0.92" />
                {/* shoulders */}
                <ellipse cx="32" cy="58" rx="18.5" ry="15" fill={tone.fg} opacity="0.92" />
            </g>
            <circle
                cx="32"
                cy="32"
                r="31.25"
                fill="none"
                stroke={tone.fg}
                strokeOpacity="0.18"
                strokeWidth="1.5"
            />
        </svg>
    );
}
