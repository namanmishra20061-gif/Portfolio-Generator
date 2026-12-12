import React, { useEffect, useState } from 'react';
import { motion as Motion, useScroll, useTransform } from 'framer-motion';

export default function About({ personalInfo, skills = [] }) {
  const [vh, setVh] = useState(
    typeof window !== 'undefined' ? window.innerHeight : 800
  );

  useEffect(() => {
    const updateVh = () => setVh(window.innerHeight);
    updateVh();
    window.addEventListener('resize', updateVh);
    return () => window.removeEventListener('resize', updateVh);
  }, []);

  const { scrollY } = useScroll();

  const y1 = useTransform(scrollY, [0, vh * 0.4], [80, 0]);
  const opacity1 = useTransform(scrollY, [0, vh * 0.3], [0, 1]);

  const y2 = useTransform(scrollY, [vh * 0.1, vh * 0.5], [80, 0]);
  const opacity2 = useTransform(scrollY, [vh * 0.1, vh * 0.4], [0, 1]);

  const y3 = useTransform(scrollY, [vh * 0.2, vh * 0.6], [80, 0]);
  const opacity3 = useTransform(scrollY, [vh * 0.2, vh * 0.5], [0, 1]);

  const y4 = useTransform(scrollY, [vh * 0.3, vh * 0.7], [80, 0]);
  const opacity4 = useTransform(scrollY, [vh * 0.3, vh * 0.6], [0, 1]);

  const focusList =
    skills.slice(0, 2).length > 0
      ? skills.slice(0, 2).map((s) => s.category)
      : [
          'Software Engineering Architecture',
          'Artificial Intelligence & Process Automation',
        ];

  return (
    <section className="h-screen w-full bg-white text-black font-sans px-6 md:px-12 lg:px-16 overflow-hidden flex items-center justify-center relative">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-x-12 w-full max-w-[1600px] mx-auto">
        {/* Left Column: Context Label + Optional Monochrome Portrait */}
        <Motion.div
          className="md:col-span-3 lg:col-span-3 pt-2 flex flex-col gap-6"
          style={{ y: y1, opacity: opacity1 }}
        >
          <h2 className="font-sans text-xs md:text-sm font-bold uppercase tracking-widest">
            Background &amp; Data
          </h2>
          {personalInfo?.avatar && (
            <div className="hidden md:block w-44 h-56 overflow-hidden border border-black/20 bg-neutral-100">
              <img
                src={personalInfo.avatar}
                alt={personalInfo.name}
                className="w-full h-full object-cover grayscale"
              />
            </div>
          )}
        </Motion.div>

        {/* Right Column: The Data List */}
        <div className="md:col-span-9 lg:col-span-9 flex flex-col gap-8 md:gap-12">
          {/* 01. ROLE & IDENTITY */}
          <Motion.div style={{ y: y2, opacity: opacity2 }} className="flex flex-col gap-2">
            <h3 className="font-sans text-xs md:text-sm font-bold uppercase tracking-wide opacity-100 mb-1">
              01. Profile
            </h3>
            <div className="flex flex-col">
              <p className="font-sans text-xl md:text-2xl lg:text-3xl font-bold leading-tight tracking-tight">
                {personalInfo?.name}
              </p>
              <p className="font-sans text-xl md:text-2xl lg:text-3xl font-normal text-black/70 leading-tight tracking-tight">
                {personalInfo?.role}
              </p>
            </div>
          </Motion.div>

          {/* 02. BACKGROUND */}
          <Motion.div style={{ y: y3, opacity: opacity3 }} className="flex flex-col gap-2">
            <h3 className="font-sans text-xs md:text-sm font-bold uppercase tracking-wide opacity-100 mb-1">
              02. Background
            </h3>
            <div className="flex flex-col gap-4 max-w-4xl">
              <p className="font-sans text-lg md:text-2xl lg:text-3xl font-bold leading-snug tracking-tight line-clamp-4">
                {personalInfo?.about}
              </p>
              {personalInfo?.aboutSecondary && (
                <p className="font-sans text-base md:text-xl font-normal text-black/70 leading-snug tracking-tight line-clamp-2">
                  {personalInfo.aboutSecondary}
                </p>
              )}
            </div>
          </Motion.div>

          {/* 03. FOCUS */}
          <Motion.div style={{ y: y4, opacity: opacity4 }} className="flex flex-col gap-2">
            <h3 className="font-sans text-xs md:text-sm font-bold uppercase tracking-wide opacity-100 mb-1">
              03. Focus
            </h3>
            <ul className="flex flex-col">
              {focusList.map((focus, idx) => (
                <li
                  key={idx}
                  className="font-sans text-xl md:text-2xl lg:text-3xl font-bold leading-tight tracking-tight"
                >
                  {focus}
                </li>
              ))}
            </ul>
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
