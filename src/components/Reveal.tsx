"use client";

import { useEffect, useRef } from "react";

/**
 * Wipes its content in once, when scrolled to. The hidden state is only applied
 * by JS and only to content still below the fold.
 */
export const Reveal = ({
  children,
  className,
  style,
  delay = 0,
}: {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || node.getBoundingClientRect().top < window.innerHeight) return;
    node.dataset.state = "hidden";

    // Watch the parent: a fully clipped element never reports as intersecting.
    const target = node.parentElement ?? node;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.dataset.state = "shown";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal="wipe"
      className={className}
      style={{ ...style, "--delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
};
