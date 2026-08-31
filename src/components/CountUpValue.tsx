import { useEffect, useRef, useState } from "react";

interface CountUpValueProps {
    end: number;
    duration?: number;
    prefix?: string;
    suffix?: string;
    decimals?: number;
}

// Build-time prerendering loads every route with ?prerender=1 so that crawlers
// (and the static HTML in dist/) see the final figures instead of a page of zeroes.
const isPrerender =
    typeof window !== "undefined" && window.location.search.includes("prerender");

const CountUpValue = ({
    end,
    duration = 1400,
    prefix = "",
    suffix = "",
    decimals = 0,
}: CountUpValueProps) => {
    const ref = useRef<HTMLSpanElement | null>(null);
    const [value, setValue] = useState(isPrerender ? end : 0);
    const [hasStarted, setHasStarted] = useState(false);

    useEffect(() => {
        const node = ref.current;

        if (!node || hasStarted || isPrerender) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) {
                    return;
                }

                setHasStarted(true);
                observer.disconnect();
            },
            { threshold: 0.35 },
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, [hasStarted]);

    useEffect(() => {
        if (!hasStarted || isPrerender) {
            return;
        }

        let frame = 0;
        const start = performance.now();

        const tick = (time: number) => {
            const progress = Math.min((time - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            setValue(end * eased);

            if (progress < 1) {
                frame = window.requestAnimationFrame(tick);
            }
        };

        frame = window.requestAnimationFrame(tick);

        return () => window.cancelAnimationFrame(frame);
    }, [duration, end, hasStarted]);

    const formatted = new Intl.NumberFormat("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    }).format(value);

    return (
        <span ref={ref}>
            {prefix}
            {formatted}
            {suffix}
        </span>
    );
};

export default CountUpValue;
