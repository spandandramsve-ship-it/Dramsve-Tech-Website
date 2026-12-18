import BrandLoader from './BrandLoader';

/**
 * Shown while a lazily-loaded page chunk arrives. It is the same branded mark
 * as the boot preloader, just smaller and quicker, so switching pages never
 * drops back to a generic spinner.
 */
export default function RouteLoader() {
    return (
        <div
            role="status"
            aria-live="polite"
            aria-label="Loading"
            className="min-h-[70vh] flex items-center justify-center px-6"
            style={{ backgroundColor: 'var(--bg)' }}
        >
            <BrandLoader width="min(50vw, 190px)" start={0.04} step={0.06} />
        </div>
    );
}
