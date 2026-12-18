'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(useGSAP, ScrollTrigger);
export function Motion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const timelines: gsap.core.Timeline[] = [];
        for (const selector of [
          '.policy-stack',
          '.intent-table',
          '.fee-comparison',
          '.terminal',
        ]) {
          const section = ref.current?.querySelector(selector);
          if (!section) continue;
          const targets = section.querySelectorAll(
            '.status, .match, .mismatch code:last-child, .fee-comparison code, .terminal-cursor',
          );
          const timeline = gsap.timeline({
            repeat: -1,
            repeatDelay: 5,
            paused: true,
          });
          timeline.fromTo(
            targets,
            { opacity: 0.55 },
            { opacity: 1, duration: 0.6, stagger: 0.3 },
          );
          if (selector === '.terminal') {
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
                { opacity: 0.45 },
                { opacity: 1, duration: 0.7 },
                1.6,
              );
          }
          ScrollTrigger.create({
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            onToggle: (self) => {
              if (self.isActive) timeline.play();
              else timeline.pause();
            },
          });
          timelines.push(timeline);
        }
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) =>
          gsap.from(el, {
            y: 18,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 94%', once: true },
          }),
        );
        return () => timelines.forEach((timeline) => timeline.kill());
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return <div ref={ref}>{children}</div>;
}
