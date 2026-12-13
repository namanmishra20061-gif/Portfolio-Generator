import React, { useEffect, useRef, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';

function SwissCounter({ value, suffix, label }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const animate = () => {
      const duration = 1100;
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
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="border-t border-black/15 pt-4">
      <div className="font-sans text-4xl md:text-5xl font-black tracking-tight leading-none text-black">
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="mt-2 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-black/60">
        {label}
      </div>
    </div>
  );
}

function buildDefaultExperience(personalInfo, projects = [], skills = []) {
  const role = personalInfo?.role || 'Full-Stack Developer';
  const topTech = skills
    .slice(0, 2)
    .flatMap((g) => (g.items || []).slice(0, 2))
    .join(', ');

  return [
    {
      role,
      company: personalInfo?.name ? `${personalInfo.name} Studio` : 'Independent Engineering',
      period: 'Present',
      summary:
        personalInfo?.about ||
        `Architecting full-stack web applications, scalable APIs, and modern interfaces${
          topTech ? ` using ${topTech}` : ''
        }.`,
    },
    {
      role: 'Systems & Product Architecture',
      company: `${Math.max(projects.length, 3)}+ Shipped Builds`,
      period: 'Selected Engineering',
      summary:
        personalInfo?.tagline ||
        'Designing resilient software with predictable behavior, clean abstractions, and high-craft user experiences.',
    },
  ];
}

export default function ExperienceSection({
  personalInfo,
  experience = [],
  projectsCount = 0,
  skillsCount = 0,
  isEditMode = false,
  setEditableExperience = () => {},
}) {
  const items =
    experience && experience.length > 0
      ? experience
      : buildDefaultExperience(personalInfo, Array(projectsCount).fill({}), []);

  return (
    <section className="min-h-screen w-full bg-white text-black font-sans px-6 md:px-12 lg:px-16 py-24 md:py-28 flex items-center justify-center relative">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-12 w-full max-w-[1600px] mx-auto items-start">
        {/* Left Column: Context Label + Swiss Metrics */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="md:col-span-4 lg:col-span-4 space-y-10"
        >
          <div>
            <h2 className="font-sans text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-black">
              Experience
            </h2>
            <p className="mt-4 text-sm text-black/60 max-w-xs leading-relaxed">
              Engineering judgment refined through real-world architecture and delivery.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-4">
            <SwissCounter
              value={Math.max(projectsCount, 4)}
              suffix="+"
              label="Projects Built"
            />
            <SwissCounter
              value={Math.max(skillsCount, 3)}
              suffix="+"
              label="Tech Domains"
            />
            <SwissCounter value={500} suffix="+" label="Build Hours" />
            <SwissCounter value={1} suffix="st" label="Systems First" />
          </div>
        </Motion.div>

        {/* Right Column: Experience Timeline */}
        <div className="md:col-span-8 lg:col-span-8 flex flex-col">
          {items.map((item, idx) => (
            <Motion.div
              key={idx}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="border-t border-black/15 py-8 first:pt-0 last:border-b last:border-black/15"
            >
              {isEditMode ? (
                <div className="space-y-3 bg-black/[0.03] border border-black/15 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-black/60">
                      Experience #{String(idx + 1).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setEditableExperience(items.filter((_, i) => i !== idx))
                      }
                      className="text-red-600 hover:text-red-800 text-xs font-bold flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={item.role}
                      placeholder="Role / Title"
                      onChange={(e) =>
                        setEditableExperience(
                          items.map((entry, i) =>
                            i === idx ? { ...entry, role: e.target.value } : entry
                          )
                        )
                      }
                      className="w-full border border-black/25 bg-white px-3 py-2 text-sm font-bold text-black outline-none focus:border-black"
                    />
                    <input
                      type="text"
                      value={item.company}
                      placeholder="Company / Organization"
                      onChange={(e) =>
                        setEditableExperience(
                          items.map((entry, i) =>
                            i === idx ? { ...entry, company: e.target.value } : entry
                          )
                        )
                      }
                      className="w-full border border-black/25 bg-white px-3 py-2 text-sm font-medium text-black outline-none focus:border-black"
                    />
                  </div>
                  <input
                    type="text"
                    value={item.period}
                    placeholder="Duration (e.g. May 2025 – Present)"
                    onChange={(e) =>
                      setEditableExperience(
                        items.map((entry, i) =>
                          i === idx ? { ...entry, period: e.target.value } : entry
                        )
                      )
                    }
                    className="w-full border border-black/25 bg-white px-3 py-2 text-xs font-mono uppercase tracking-wider text-black outline-none focus:border-black"
                  />
                  <textarea
                    rows={2}
                    value={item.summary}
                    placeholder="Key responsibilities & impact"
                    onChange={(e) =>
                      setEditableExperience(
                        items.map((entry, i) =>
                          i === idx ? { ...entry, summary: e.target.value } : entry
                        )
                      )
                    }
                    className="w-full border border-black/25 bg-white px-3 py-2 text-sm text-black outline-none focus:border-black resize-none"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline">
                  <div className="lg:col-span-4">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-black/45 block mb-1">
                      {String(idx + 1).padStart(2, '0')} / {item.period}
                    </span>
                    <p className="font-sans text-sm font-bold uppercase tracking-wide text-black/80">
                      {item.company}
                    </p>
                  </div>
                  <div className="lg:col-span-8 space-y-2">
                    <h3 className="font-sans text-2xl md:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-black">
                      {item.role}
                    </h3>
                    <p className="font-sans text-base md:text-lg text-black/70 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>
              )}
            </Motion.div>
          ))}

          {isEditMode && (
            <div className="pt-6">
              <button
                type="button"
                onClick={() =>
                  setEditableExperience([
                    ...items,
                    {
                      role: 'Software Engineer',
                      company: 'Company Name',
                      period: '2025 – Present',
                      summary: 'Built scalable products and end-to-end engineering systems.',
                    },
                  ])
                }
                className="px-5 py-2.5 border border-black text-black hover:bg-black hover:text-white text-xs font-bold uppercase tracking-widest transition inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> Add Experience
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
