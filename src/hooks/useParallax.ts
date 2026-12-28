import { useEffect, useState } from 'react';

export function useScrollProgress(): { scrollY: number; progress: number } {
  const [state, setState] = useState({ scrollY: 0, progress: 0 });

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const y = window.scrollY || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      setState({ scrollY: y, progress });
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return state;
}

export function useRevealSections(enabled: boolean): void {
  useEffect(() => {
    if (!enabled) return;

    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal-section'));
    if (nodes.length === 0) return;

    if (typeof IntersectionObserver === 'undefined') {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    nodes.forEach((n) => {
      const rect = n.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        n.classList.add('is-visible');
      } else {
        observer.observe(n);
      }
    });

    return () => observer.disconnect();
  }, [enabled]);
}
