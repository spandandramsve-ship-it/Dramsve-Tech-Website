import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandLoader from './BrandLoader';

const LOGO_SRC = '/images/dramsve-logo-trim.png';
const EASE = [0.25, 0.46, 0.45, 0.94];

// Safety net only: window.load can stall behind a third-party embed (the map on
// the contact page, for example). This is not a staged delay — it is the point
// at which we stop waiting for a signal that may never arrive.
const MAX_WAIT_MS = 5000;

/**
 * Full-screen branded loader shown while the app boots — on first visit and on
 * every refresh, so the browser's blank frame is never what the visitor sees.
 */
export default function Preloader({ onReveal }) {
    const [visible, setVisible] = useState(true);

    /* --- Leave once the reveal has played and the app is up --------------
     * Both signals are external (a browser event, an animation callback), so
     * they are tracked on a ref and the overlay is dismissed from whichever
     * one lands second — no render pass just to notice they both arrived. */
    const progress = useRef({ appReady: false, introDone: false, gone: false });

    const exitIfReady = useCallback(() => {
        const p = progress.current;
        if (p.gone || !p.appReady || !p.introDone) return;
        p.gone = true;
        setVisible(false);
        onReveal?.();
    }, [onReveal]);

    const markIntroDone = useCallback(() => {
        progress.current.introDone = true;
        exitIfReady();
    }, [exitIfReady]);

    /* --- Is the app actually ready? ------------------------------------- */
    useEffect(() => {
        let cancelled = false;
        const markReady = () => {
            if (cancelled) return;
            progress.current.appReady = true;
            exitIfReady();
        };

        // The logo is the one asset the preloader itself depends on.
        const logo = new Image();
        logo.src = LOGO_SRC;
        const logoReady =
            typeof logo.decode === 'function'
                ? logo.decode().catch(() => undefined)
                : Promise.resolve();

        const whenLoaded = () => logoReady.then(markReady);

        if (document.readyState === 'complete') whenLoaded();
        else window.addEventListener('load', whenLoaded);

        const guard = window.setTimeout(markReady, MAX_WAIT_MS);

        return () => {
            cancelled = true;
            window.removeEventListener('load', whenLoaded);
            window.clearTimeout(guard);
        };
    }, [exitIfReady]);

    /* --- Hold the page still while the overlay is up --------------------- */
    useEffect(() => {
        if (!visible) return undefined;

        const html = document.documentElement;
        const { body } = document;
        const prevHtml = html.style.overflowY;
        const prevBody = body.style.overflowY;

        // index.css reserves the scrollbar gutter, so locking here costs no
        // reflow when the lock is released.
        html.style.overflowY = 'hidden';
        body.style.overflowY = 'hidden';

        return () => {
            html.style.overflowY = prevHtml;
            body.style.overflowY = prevBody;
        };
    }, [visible]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    key="preloader"
                    role="status"
                    aria-live="polite"
                    aria-label="Loading DRAMSVE Software Solutions"
                    className="fixed inset-0 z-[9999] flex items-center justify-center px-6"
                    style={{ backgroundColor: 'var(--bg)' }}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                >
                    <BrandLoader onIntroComplete={markIntroDone} />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
