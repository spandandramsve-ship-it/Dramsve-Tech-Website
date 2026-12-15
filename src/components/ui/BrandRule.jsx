/**
 * The three-tone purple / green / orange rule introduced in the hero.
 * Used as a section-heading underline so every section shares the same motif.
 */
export default function BrandRule({ align = 'center', className = '' }) {
    const justify =
        align === 'left'
            ? 'justify-start'
            : align === 'responsive'
                ? 'justify-center lg:justify-start'
                : 'justify-center';

    return (
        <div className={`flex items-center gap-1.5 ${justify} ${className}`} aria-hidden="true">
            <span
                className="h-[5px] w-[62px] rounded-full"
                style={{ backgroundColor: 'var(--primary)' }}
            />
            <span
                className="h-[5px] w-[44px] rounded-full"
                style={{ backgroundColor: 'var(--accent-light)' }}
            />
            <span
                className="h-[5px] w-[34px] rounded-full"
                style={{ backgroundColor: 'var(--orange)' }}
            />
        </div>
    );
}
