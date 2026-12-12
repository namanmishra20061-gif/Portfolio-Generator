import React, { useRef } from 'react';
import {
  motion as Motion,
  useMotionTemplate,
  useMotionValue,
  useSpring
} from 'framer-motion';
import {
  ArrowUpRight,
  Edit,
  ExternalLink,
  Mail,
  MoveRight,
  Sparkles
} from 'lucide-react';
import { Github, Linkedin } from '../utils';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

function MagneticButton({ href, children, className, onClick }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 18, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 180, damping: 18, mass: 0.5 });

  const handleMouseMove = (event) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-colors',
        className
      )}
    >
      {children}
    </Motion.a>
  );
}

function SpotlightCard({ children, className }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const borderRadius = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(139,92,246,.85), rgba(56,189,248,.22) 45%, transparent 72%)`;
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(139,92,246,.13), transparent 65%)`;

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  return (
    <Motion.div
      onMouseMove={handleMouseMove}
      style={{ background: borderRadius }}
      className={cn('group relative rounded-2xl p-px', className)}
    >
      <div
        className="absolute inset-px rounded-[15px] pointer-events-none"
        style={{ background: `linear-gradient(180deg, rgba(24,24,27,.98), rgba(9,9,11,.98))` }}
      />
      <Motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="absolute inset-px rounded-[15px] pointer-events-none opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 h-full rounded-[15px]">{children}</div>
    </Motion.div>
  );
}

export default function ModernBuilderTheme({
  data,
  isEditMode = false,
  setIsEditMode = () => {},
  setIsPinModalOpen = () => {},
  setPinInput = () => {},
  setPinError = () => {},
}) {
  if (!data) return null;

  const { personalInfo } = data;
  const skills = data.skills || [];
  const projects = data.projects || [];
  const skillItems = skills.flatMap((group) => group.items || []);
  const firstName = personalInfo.name?.split(' ')[0] || 'I';

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const openEditMode = () => {
    if (isEditMode) {
      setIsEditMode(false);
      return;
    }
    setPinInput('');
    setPinError('');
    setIsPinModalOpen(true);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#09090b] font-sans text-zinc-100 selection:bg-violet-500/30 selection:text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,.045) 1px, transparent 0)',
          backgroundSize: '24px 24px',
          maskImage: 'linear-gradient(to bottom, black, transparent 82%)'
        }}
      />
      <Motion.div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[20%] top-[8%] z-0 h-[520px] w-[520px] rounded-full bg-violet-700/20 blur-[140px]"
        animate={{ x: [0, 180, 30, 0], y: [0, 80, -40, 0], scale: [1, 1.12, 0.96, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <Motion.div
        aria-hidden="true"
        className="pointer-events-none fixed right-[-12%] top-[35%] z-0 h-[420px] w-[420px] rounded-full bg-sky-600/10 blur-[130px]"
        animate={{ x: [0, -120, 20, 0], y: [0, -70, 60, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      <nav className="fixed inset-x-0 top-0 z-50 h-16 border-b border-white/5 bg-zinc-950/50 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-sm font-bold tracking-tight"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5">
              {firstName.charAt(0).toUpperCase()}
            </span>
            <span className="hidden text-zinc-300 sm:inline">{personalInfo.name}</span>
          </button>

          <div className="hidden items-center gap-7 md:flex">
            {[
              ['About', 'about'],
              ['Skills', 'skills'],
              ['Projects', 'projects'],
              ['Contact', 'contact']
            ].map(([label, id]) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollTo(id)}
                className="text-xs font-medium text-zinc-500 transition hover:text-zinc-100"
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={openEditMode}
            className={cn(
              'flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition',
              isEditMode
                ? 'border-violet-400/30 bg-violet-500/15 text-violet-200'
                : 'border-white/10 bg-white/5 text-zinc-300 hover:border-white/20 hover:bg-white/10'
            )}
          >
            <Edit className="h-3.5 w-3.5" />
            {isEditMode ? 'Viewing' : 'Edit'}
          </button>
        </div>
      </nav>

      <main className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <section className="flex min-h-[calc(100vh-64px)] items-center pb-12 pt-28">
          <Motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/15 bg-violet-500/5 px-3 py-1.5 text-xs font-medium text-violet-200">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400" />
              Available for new opportunities
            </div>

            <h1 className="text-5xl font-bold leading-[0.98] tracking-[-0.055em] text-zinc-100 sm:text-7xl lg:text-[6.5rem]">
              {personalInfo.name}
              <span className="mt-3 block bg-gradient-to-r from-zinc-200 via-zinc-400 to-sky-300 bg-clip-text text-transparent">
                {personalInfo.role || 'Product Builder'}
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">
              {personalInfo.heroSubtitle || personalInfo.tagline || 'I craft thoughtful digital products with precision and purpose.'}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <MagneticButton
                href="#projects"
                className="bg-gradient-to-b from-violet-500 to-violet-700 shadow-[0_12px_40px_-12px_rgba(124,58,237,.75)] hover:from-violet-400 hover:to-violet-600"
              >
                View projects
                <MoveRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>
              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3.5 text-sm font-semibold text-zinc-300 transition hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              )}
            </div>
          </Motion.div>
        </section>

        <section id="about" className="scroll-mt-24 border-t border-white/5 py-24">
          <div className="grid gap-10 lg:grid-cols-[180px_1fr]">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-400">01 / About</span>
            </div>
            <div>
              <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-zinc-100 sm:text-5xl">
                Building useful products at the intersection of engineering and design.
              </h2>
              <div className="mt-8 max-w-2xl space-y-5 text-base leading-7 text-zinc-400 sm:text-lg">
                {(personalInfo.about || personalInfo.tagline || '')
                  .split('\n')
                  .filter(Boolean)
                  .map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
              </div>
              {personalInfo.avatar && (
                <img
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  className="mt-10 h-20 w-20 rounded-2xl border border-white/10 object-cover"
                />
              )}
            </div>
          </div>
        </section>

        <section id="skills" className="scroll-mt-24 border-t border-white/5 py-24">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-400">02 / Stack</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">Tools & technologies</h2>
            </div>
          </div>
          <SpotlightCard className="min-h-52">
            <div className="p-6 sm:p-8">
              {skills.length > 0 ? (
                <div className="space-y-7">
                  {skills.map((group, groupIndex) => (
                    <div key={`${group.category}-${groupIndex}`} className="grid gap-3 sm:grid-cols-[140px_1fr]">
                      <span className="pt-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        {group.category}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {(group.items || []).map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-white/5 bg-white/5 px-3.5 py-2 text-sm text-zinc-300 transition hover:border-violet-400/20 hover:bg-violet-500/10 hover:text-white"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {skillItems.map((skill) => (
                    <span key={skill} className="rounded-full border border-white/5 bg-white/5 px-3.5 py-2 text-sm text-zinc-300">
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </SpotlightCard>
        </section>

        <section id="projects" className="scroll-mt-24 border-t border-white/5 py-24">
          <div className="mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-400">03 / Selected work</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">Projects</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project, index) => (
              <SpotlightCard key={`${project.title}-${index}`}>
                <article className="flex h-full min-h-[300px] flex-col p-6 sm:p-8">
                  <div className="mb-12 flex items-center justify-between">
                    <span className="font-mono text-xs text-zinc-600">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <Sparkles className="h-4 w-4 text-violet-400/70" />
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight text-zinc-100">{project.title}</h3>
                  <p className="mt-3 leading-7 text-zinc-400">{project.description}</p>
                  {(project.tech || []).length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {(project.tech || []).map((tech) => (
                        <span key={tech} className="font-mono text-[11px] text-zinc-500">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-auto flex items-center gap-5 pt-8">
                    {project.live && project.live !== '#' && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-300 transition hover:text-violet-300"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live
                      </a>
                    )}
                    {project.github && project.github !== '#' && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-300 transition hover:text-violet-300"
                      >
                        <Github className="h-4 w-4" />
                        Source
                      </a>
                    )}
                  </div>
                </article>
              </SpotlightCard>
            ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-white/5 py-28 text-center">
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-400">04 / Contact</p>
            <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
              Let&apos;s build something together.
            </h2>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              {personalInfo.email && (
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-zinc-300 transition hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-white hover:shadow-[0_0_32px_-8px_rgba(139,92,246,.7)]"
                >
                  <Mail className="h-4 w-4" />
                  Email
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-zinc-300 transition hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-white hover:shadow-[0_0_32px_-8px_rgba(139,92,246,.7)]"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              )}
              {personalInfo.linkedin && (
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-zinc-300 transition hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-white hover:shadow-[0_0_32px_-8px_rgba(139,92,246,.7)]"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              )}
            </div>
          </Motion.div>
          <div className="mt-24 border-t border-white/5 pt-6 text-xs text-zinc-600">
            © {new Date().getFullYear()} {personalInfo.name}
          </div>
        </section>
      </main>
    </div>
  );
}
