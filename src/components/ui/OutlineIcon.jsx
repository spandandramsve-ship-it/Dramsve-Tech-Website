/**
 * Brand outline icon — stroke-only SVG in purple or green, with no background
 * tile. Replaces the old gradient-filled icon squares across the site.
 *
 * Pass any react-icons outline element as children; it is scaled to `size`.
 * tone: 'purple' | 'green' | 'white' (white only for icons on dark purple bands)
 */
const tones = {
    purple: 'var(--primary)',
    green: 'var(--accent)',
    white: '#ffffff',
};

export default function OutlineIcon({ children, tone = 'purple', size = '2.5rem', className = '' }) {
    return (
        <span
            aria-hidden="true"
            className={`inline-flex items-center justify-center shrink-0 [&>svg]:w-full [&>svg]:h-full ${className}`}
            style={{ color: tones[tone] ?? tones.purple, width: size, height: size }}
        >
            {children}
        </span>
    );
}
