'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);
export function Motion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const timelines = new Map<Element, gsap.core.Timeline>();
        const revealed = new Set<Element>();
        const observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              const section = entry.target;
              if (section.hasAttribute('data-reveal')) {
                if (entry.isIntersecting && !revealed.has(section)) {
                  revealed.add(section);
                  gsap.fromTo(
                    section,
                    { y: 12 },
                    { y: 0, duration: 0.65, ease: 'power2.out' },
                  );
                }
                continue;
              }
              let timeline = timelines.get(section);
              if (entry.isIntersecting && !timeline) {
                timeline = gsap.timeline({
                  repeat: -1,
                  repeatDelay: 6,
                  paused: true,
                });
                timeline.fromTo(
                  section.querySelectorAll(
                    '.status,.match,.mismatch code:last-child,code,.terminal-cursor',
                  ),
                  { opacity: 0.85 },
                  { opacity: 1, duration: 0.6, stagger: 0.18 },
                );
                if (section.matches('.terminal')) {
                  timeline
                    .fromTo(
                      section.querySelector('.terminal-command'),
                      { clipPath: 'inset(0 100% 0 0)' },
                      {
                        clipPath: 'inset(0 0% 0 0)',
                        duration: 1.6,
                        ease: 'steps(35)',
                      },
                      0,
                    )
                    .fromTo(
                      section.querySelector('.terminal-output'),
                      { opacity: 0.85 },
                      { opacity: 1, duration: 0.7 },
                      1.6,
                    );
                }
                timelines.set(section, timeline);
              }
              if (entry.isIntersecting) timeline?.play();
              else timeline?.pause();
            }
          },
          { rootMargin: '30px' },
        );
        ref.current
          ?.querySelectorAll(
            '[data-reveal],.policy-stack,.intent-table,.fee-comparison,.terminal',
          )
          .forEach((el) => observer.observe(el));
        return () => {
          observer.disconnect();
          timelines.forEach((t) => t.kill());
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return <div ref={ref}>{children}</div>;
}
