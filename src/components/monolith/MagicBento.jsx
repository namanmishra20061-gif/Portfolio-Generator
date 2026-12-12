import React, { useEffect, useRef, useState } from 'react';

function SwissItem({ value, suffix, label, description }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const animate = () => {
      const duration = 1200;
      const startTime = performance.now();

      const update = (time) => {
        const progress = Math.min((time - startTime) / duration, 1);
        setCount(Math.floor(progress * value));
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          setCount(value);
        }
      };

      requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          animate();
        }
      },
      { threshold: 0.4 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="flex flex-col items-start">
      <span className="mb-4 font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-white">
        {label}
      </span>

      <h3 className="mb-6 font-sans text-8xl md:text-9xl font-bold tracking-tight leading-none">
        {count.toLocaleString()}
        {suffix}
      </h3>

      <p className="max-w-sm font-sans text-base leading-6 text-white/65">
        {description}
      </p>
    </div>
  );
}

export default function MagicBento({ projectsCount = 4, skillsCount = 3 }) {
  return (
    <section className="w-full bg-black text-white py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-24">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em]">
            More About Me
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-40">
          <SwissItem
            value={Math.max(projectsCount, 4)}
            suffix="+"
            label="Projects Completed"
            description="Completed multiple projects from concept to final implementation."
          />

          <SwissItem
            value={Math.max(skillsCount, 2)}
            suffix="+"
            label="Technical Domains"
            description="Building software with architectural intent and predictable system behavior."
          />

          <SwissItem
            value={500}
            suffix="+"
            label="Engineering Hours"
            description="Engineering judgment refined through real-world constraints."
          />

          <SwissItem
            value={1}
            suffix="st"
            label="Systems First"
            description="Architecture precedes interface. Structure defines outcome."
          />
        </div>
      </div>
    </section>
  );
}
