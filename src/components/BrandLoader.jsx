import { motion, useReducedMotion } from 'framer-motion';

/* ---------------------------------------------------------------------------
 * The animated DRAMSVE mark, shared by the first-load preloader and by the
 * route-change loader, so the site never falls back to a generic spinner.
 *
 * The logo is only available as a PNG, so nothing here redraws it: the same
 * artwork is painted several times over and each copy is clipped to one slice
 * of the original file. Every letter therefore keeps its exact shape, spacing
 * and brand colour — only the slices are animated.
 *
 * All percentages below were measured off the 634 x 234 source file:
 *   rows    0 -  83  the orange arc + its purple dot
 *   rows   89 - 178  the DRAMSVE wordmark
 *   rows  205 - 226  the SOFTWARE SOLUTIONS tagline
 *   columns 0 | 94 | 180 | 277 | 379 | 458 | 556 | 634   letter gaps
 * ------------------------------------------------------------------------- */
const LOGO_SRC = '/images/dramsve-logo-trim.png';
const LOGO_RATIO = '634 / 234';

const WORD_TOP = 35.47; // first row of the wordmark, as % of logo height
const WORD_BOTTOM = 18.8; // inset from the bottom, i.e. above the tagline

// left inset / right inset, in % of logo width — one entry per letter, in
// reading order. D and R are purple, A M S green, V and E purple again; the
// colours come from the artwork itself.
const LETTERS = [
    { id: 'D', left: 0, right: 85.17 },
    { id: 'R', left: 14.83, right: 71.61 },
    { id: 'A', left: 28.39, right: 56.31 },
    { id: 'M', left: 43.69, right: 40.22 },
    { id: 'S', left: 59.78, right: 27.76 },
    { id: 'V', left: 72.24, right: 12.3 },
    { id: 'E', left: 87.7, right: 0 },
];

const SYMBOL_CLIP = 'inset(0% 0% 64.53% 0%)';
const TAGLINE_CLIP = 'inset(81.2% 0% 0% 0%)';

// The orange arc's centre inside the logo box — used to anchor its scale-up
// and to place the glow behind it.
const SYMBOL_CENTER = { x: '80%', y: '18%' };

const EASE = [0.25, 0.46, 0.45, 0.94];

const DOT_COLORS = ['var(--primary)', 'var(--accent)', 'var(--orange)'];

/**
 * @param {string}   width   CSS width of the logo box (it keeps its own ratio).
 * @param {number}   start   Delay before the first letter, in seconds.
 * @param {number}   step    Gap between letters, in seconds.
 * @param {function} onIntroComplete  Fires when the last piece has landed.
 */
export default function BrandLoader({
    width = 'min(58vw, 240px)',
    start = 0.14,
    step = 0.1,
    onIntroComplete,
}) {
    const reduceMotion = useReducedMotion();

    const symbolDelay = start + LETTERS.length * step + 0.1;
    const taglineDelay = symbolDelay + 0.3;

    const piece = (clipPath, delay) => ({
        className: 'absolute inset-0',
        style: { clipPath, WebkitClipPath: clipPath },
        initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: '6%' },
        animate: reduceMotion ? { opacity: 1 } : { opacity: 1, y: '0%' },
        transition: {
            duration: reduceMotion ? 0.25 : 0.5,
            delay: reduceMotion ? 0 : delay,
            ease: EASE,
        },
    });

    return (
        <div className="flex flex-col items-center gap-5">
            {/* The logo box: a fixed aspect ratio, so the slices never drift
                and nothing reflows as the pieces arrive. */}
            <div className="relative" style={{ width, aspectRatio: LOGO_RATIO }}>
                {/* Glow behind the orange arc. The centring translate sits on a
                    static wrapper because Framer Motion owns the transform of
                    anything it animates. */}
                <div
                    aria-hidden="true"
                    className="absolute pointer-events-none"
                    style={{
                        left: SYMBOL_CENTER.x,
                        top: SYMBOL_CENTER.y,
                        width: '34%',
                        aspectRatio: '1 / 1',
                        transform: 'translate(-50%, -50%)',
                    }}
                >
                    <motion.div
                        className="w-full h-full rounded-full"
                        style={{
                            background:
                                'radial-gradient(circle, rgba(253,173,70,0.55), rgba(253,173,70,0) 68%)',
                            filter: 'blur(8px)',
                        }}
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={
                            reduceMotion
                                ? { opacity: 0.3, scale: 1 }
                                : { opacity: [0, 0.95, 0.38], scale: [0.6, 1.12, 1] }
                        }
                        transition={{
                            duration: reduceMotion ? 0.25 : 1,
                            delay: reduceMotion ? 0 : symbolDelay,
                            ease: EASE,
                        }}
                    />
                </div>

                {/* D · R · A · M · S · V · E — left to right */}
                {LETTERS.map((letter, i) => {
                    const clip = `inset(${WORD_TOP}% ${letter.right}% ${WORD_BOTTOM}% ${letter.left}%)`;
                    return (
                        <motion.div key={letter.id} {...piece(clip, start + i * step)}>
                            <LogoLayer />
                        </motion.div>
                    );
                })}

                {/* The orange arc and its dot, after the wordmark */}
                <motion.div
                    className="absolute inset-0"
                    style={{
                        clipPath: SYMBOL_CLIP,
                        WebkitClipPath: SYMBOL_CLIP,
                        transformOrigin: `${SYMBOL_CENTER.x} ${SYMBOL_CENTER.y}`,
                    }}
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.55 }}
                    animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                    transition={{
                        duration: reduceMotion ? 0.25 : 0.55,
                        delay: reduceMotion ? 0 : symbolDelay,
                        ease: [0.34, 1.28, 0.64, 1],
                    }}
                >
                    <LogoLayer />
                </motion.div>

                {/* SOFTWARE SOLUTIONS — the last piece to land, so it also
                    tells the caller the sequence has finished. */}
                <motion.div
                    {...piece(TAGLINE_CLIP, taglineDelay)}
                    onAnimationComplete={onIntroComplete}
                >
                    <LogoLayer />
                </motion.div>
            </div>

            {/* Loading dots */}
            <div className="flex items-center gap-2" aria-hidden="true">
                {DOT_COLORS.map((color, i) => (
                    <motion.span
                        key={color}
                        className="block w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: color }}
                        initial={{ opacity: 0.25, scale: 0.8 }}
                        animate={
                            reduceMotion
                                ? { opacity: 0.6, scale: 1 }
                                : { opacity: [0.25, 1, 0.25], scale: [0.8, 1.15, 0.8] }
                        }
                        transition={
                            reduceMotion
                                ? { duration: 0.25 }
                                : {
                                      duration: 1.1,
                                      repeat: Infinity,
                                      ease: 'easeInOut',
                                      delay: i * 0.16,
                                  }
                        }
                    />
                ))}
            </div>
        </div>
    );
}

/** One full copy of the logo; the parent decides which slice of it is shown. */
function LogoLayer() {
    return (
        <img
            src={LOGO_SRC}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="w-full h-full object-contain select-none"
        />
    );
}
