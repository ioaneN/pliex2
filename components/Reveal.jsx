'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Client wrapper that fades / slides / scales its children into view the
 * first time they enter the viewport. Uses IntersectionObserver and
 * respects `prefers-reduced-motion` via CSS (`.pliex-reveal`).
 *
 * @param {Object} props
 * @param {import('react').ReactNode} props.children
 * @param {number} [props.delay=0] - Delay in ms before the reveal transition starts.
 * @param {'up' | 'fade' | 'scale'} [props.variant='up'] - Reveal style.
 * @param {string} [props.className] - Extra classes applied to the wrapper.
 * @param {number} [props.threshold=0.12] - IntersectionObserver visibility threshold.
 * @returns {JSX.Element}
 */
export default function Reveal({
  children,
  delay = 0,
  variant = 'up',
  className = '',
  threshold = 0.12,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    // Server-rendered fallback for environments without IntersectionObserver.
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      data-reveal-variant={variant}
      data-reveal-visible={visible}
      style={{ transitionDelay: `${delay}ms` }}
      className={`pliex-reveal ${className}`}
    >
      {children}
    </div>
  );
}
