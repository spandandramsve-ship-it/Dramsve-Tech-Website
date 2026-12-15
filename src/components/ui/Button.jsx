import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const variants = {
    primary: 'primary',
    secondary: 'secondary',
    ghost: 'ghost',
    accent: 'accent',
};

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    href,
    onClick,
    className = '',
    icon,
    ...props
}) {
    const { isLuxury } = useTheme();

    // Pill shape, matching the hero CTAs.
    const baseStyles = `
    inline-flex items-center justify-center gap-2 font-semibold rounded-full
    transition-all duration-300 cursor-pointer relative overflow-hidden
    focus:outline-none focus:ring-2 focus:ring-offset-2
  `;

    const sizeStyles = {
        sm: 'px-5 py-2.5 text-sm',
        md: 'px-7 py-3.5 text-base',
        lg: 'px-8 py-4 text-base md:text-lg',
    };

    const variantStyles = {
        primary: `
      text-white
      focus:ring-[var(--accent)]
    `,
        secondary: `
      border-2
      focus:ring-[var(--primary)]
    `,
        ghost: `
      bg-transparent hover:bg-[var(--bg-alt)]
      focus:ring-[var(--primary)]
    `,
        accent: `
      text-white
      focus:ring-[var(--accent)]
    `,
    };

    const getVariantInlineStyle = () => {
        switch (variant) {
            case 'primary':
                return {
                    background: `linear-gradient(135deg, var(--primary), var(--primary-dark))`,
                };
            case 'secondary':
                return {
                    borderColor: 'var(--primary)',
                    color: 'var(--primary)',
                    background: 'var(--bg)',
                };
            case 'accent':
                return {
                    background: `linear-gradient(135deg, var(--accent), var(--accent-dark))`,
                };
            default:
                return { color: 'var(--text)' };
        }
    };

    const Component = href ? 'a' : 'button';
    const linkProps = href ? { href } : {};

    return (
        <motion.div
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-block"
        >
            <Component
                onClick={onClick}
                className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
                style={{
                    ...getVariantInlineStyle(),
                    boxShadow: variant === 'primary'
                        ? '0 2px 6px rgba(117,64,143,0.18), 0 8px 20px rgba(117,64,143,0.22)'
                        : variant === 'accent'
                            ? '0 2px 6px rgba(79,122,0,0.18), 0 8px 20px rgba(79,122,0,0.22)'
                            : 'none',
                }}
                {...linkProps}
                {...props}
            >
                {icon && <span className="text-lg">{icon}</span>}
                {children}
            </Component>
        </motion.div>
    );
}
