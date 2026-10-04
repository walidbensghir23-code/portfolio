import { useEffect, useRef, useState } from 'react';

/**
 * useInView — lightweight IntersectionObserver hook.
 * Returns a ref to attach to the target element and a boolean `inView`.
 * Once the element enters the viewport, `inView` stays true (triggerOnce behavior).
 *
 * @param {number} threshold — 0 to 1, fraction of element visible before triggering
 */
export function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el); // trigger once
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}
