'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** A <section> marked data-idle while it is off screen: its CSS pauses the looping animations then. */
export default function IdleSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setIdle(!entry.isIntersecting); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} data-idle={idle ? '' : undefined} />;
}
