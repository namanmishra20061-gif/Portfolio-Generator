import React, { useEffect, useRef } from 'react';
import { ReactLenis } from 'lenis/react';
import {
  motion as Motion,
  useSpring,
  useMotionValue,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Mail, Loader, Lock, X } from 'lucide-react';
import { Github, Linkedin } from '../utils';
import About from './monolith/About';
import SplashCursor from './monolith/SplashCursor';
import SelectedWorks from './monolith/SelectedWorks';
import VectorBridge from './monolith/VectorBridge';
import SkillsPhilosophy from './monolith/SkillsPhilosophy';
import Contact from './monolith/Contact';
import Footer from './monolith/Footer';
import Navigation from './monolith/Navigation';

const t = (str) => str;

const CursorFollower = () => {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springConfig = { damping: 20, stiffness: 100, mass: 0.8 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX - 12);
      mouseY.set(e.clientY - 12);
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [mouseX, mouseY]);

  return (
    <Motion.div
      className="fixed top-0 left-0 w-6 h-6 bg-gray-400/50 rounded-full pointer-events-none z-[9999] hidden lg:block backdrop-blur-[1px]"
      style={{ x, y }}
    />
  );
};

const BrandLogo = ({ name }) => {
  const firstName = (name || 'PORTFOLIO').split(' ')[0].toUpperCase();
  return (
    <div className="fixed top-6 left-6 md:top-8 md:left-10 z-50 mix-blend-difference pointer-events-none select-none">
      <h1 className="font-sans font-black text-2xl md:text-4xl tracking-tighter text-white flex items-start">
        {firstName}
        <span className="text-xs md:text-lg font-medium ml-1 -mt-1 md:-mt-2">®</span>
      </h1>
    </div>
  );
};

const AvailabilityBadge = () => (
  <Motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, ease: 'easeOut' }}
    className="absolute z-10 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2 pointer-events-none"
    style={{ top: '2.25rem' }}
  >
    <span className="relative flex h-1.5 w-1.5">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400" />
    </span>
    <span className="font-sans font-black text-[9px] tracking-[0.25em] uppercase text-white">
      Available for work
    </span>
  </Motion.div>
);

const SocialStrip = ({ personalInfo }) => {
  const socials = [
    personalInfo?.github ? { label: 'GitHub', href: personalInfo.github } : null,
    personalInfo?.linkedin ? { label: 'LinkedIn', href: personalInfo.linkedin } : null,
    personalInfo?.email ? { label: 'Email', href: `mailto:${personalInfo.email}` } : null,
  ].filter(Boolean);

  return (
    <Motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="absolute z-20 hidden md:flex flex-col items-center"
      style={{ right: '64px', top: '112px', bottom: '194px', justifyContent: 'center', gap: '1rem' }}
    >
      <span className="w-[1px] h-8 bg-white/30 flex-shrink-0" />
      {socials.map(({ label, href }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith('mailto') ? '_self' : '_blank'}
          rel="noopener noreferrer"
          title={label}
          className="group flex-shrink-0"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          <span className="font-sans font-black text-[10px] tracking-[0.22em] uppercase text-white group-hover:opacity-100 transition-opacity duration-300">
            {label}
          </span>
        </a>
      ))}
      <span className="w-[1px] h-8 bg-white/30 flex-shrink-0" />
    </Motion.div>
  );
};

const SpinningCTA = () => (
  <Motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    className="absolute md:z-30 lg:z-10 hidden md:flex items-center justify-center"
    style={{ bottom: '4rem', right: '4rem' }}
  >
    <style>{`
      @keyframes ctaSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      .cta-ring { animation: ctaSpin var(--cta-spin-duration, 10s) linear infinite; transform-origin: center; }
      .cta-wrap:hover .cta-ring { --cta-spin-duration: 3s; }
      .cta-wrap { transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
      .cta-wrap:hover { transform: scale(1.08); }
    `}</style>
    <a
      href="#contact"
      onClick={(e) => {
        e.preventDefault();
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }}
      className="cta-wrap group relative flex items-center justify-center w-[130px] h-[130px]"
      aria-label="Get in touch"
    >
      <svg viewBox="0 0 130 130" className="absolute inset-0 w-full h-full pointer-events-none">
        <circle cx="65" cy="65" r="62" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
      </svg>
      <svg viewBox="0 0 130 130" className="cta-ring absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <path id="cta-circle-path" d="M65,65 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
        </defs>
        <text fill="rgba(255,255,255,1)" fontSize="8.5" fontFamily="'Inter', sans-serif" fontWeight="900" letterSpacing="4">
          <textPath href="#cta-circle-path">GET IN TOUCH · GET IN TOUCH · GET IN TOUCH ·&nbsp;</textPath>
        </text>
      </svg>
      <span
        className="absolute inset-4 rounded-full bg-white scale-0 group-hover:scale-100 transition-transform duration-500 ease-in-out"
        style={{ transformOrigin: 'center' }}
      />
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        className="relative z-10 w-6 h-6 text-white group-hover:text-black"
        style={{ transition: 'color 0.3s ease' }}
      >
        <path d="M7 17L17 7M17 7H7M17 7v10" />
      </svg>
    </a>
  </Motion.div>
);

const MobileSocialStrip = ({ personalInfo }) => {
  const socials = [
    personalInfo?.github ? { label: 'Github', icon: Github, href: personalInfo.github } : null,
    personalInfo?.linkedin ? { label: 'LinkedIn', icon: Linkedin, href: personalInfo.linkedin } : null,
    personalInfo?.email ? { label: 'Email', icon: Mail, href: `mailto:${personalInfo.email}` } : null,
  ].filter(Boolean);

  return (
    <Motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.6, ease: 'easeOut' }}
      className="flex flex-col items-center gap-6"
    >
      {socials.map((item) => {
        const SocialIcon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith('mailto') ? '_self' : '_blank'}
            rel="noopener noreferrer"
            className="text-white hover:opacity-75 transition-opacity duration-300 block"
          >
            <SocialIcon size={18} strokeWidth={2.5} />
          </a>
        );
      })}
    </Motion.div>
  );
};

export default function MonolithLogicTheme({
  data,
  isEditMode = false,
  setIsEditMode = () => {},
  isPinModalOpen = false,
  setIsPinModalOpen = () => {},
  pinInput = '',
  setPinInput = () => {},
  pinError = '',
  setPinError = () => {},
  editableSkills = [],
  setEditableSkills = () => {},
  editableProjects = [],
  setEditableProjects = () => {},
  editableExperience = [],
  setEditableExperience = () => {},
  isSaving = false,
  handleVerifyPin = () => {},
  handleDiscardChanges = () => {},
  handleSaveChanges = () => {},
  hasChanges = false,
}) {
  const footerContainerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: footerContainerRef,
    offset: ['start end', 'end end'],
  });

  const footerY = useTransform(scrollYProgress, [0, 1], ['-50%', '0%']);

  if (!data) return null;

  const { personalInfo } = data;
  const currentSkills =
    editableSkills && editableSkills.length > 0 ? editableSkills : data.skills || [];
  const currentProjects =
    editableProjects && editableProjects.length > 0
      ? editableProjects
      : data.projects || [];
  const currentExperience =
    editableExperience && editableExperience.length > 0
      ? editableExperience
      : data.experience || [];

  const handleToggleEdit = () => {
    if (isEditMode) {
      setIsEditMode(false);
    } else {
      setPinInput('');
      setPinError('');
      setIsPinModalOpen(true);
    }
  };

  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        smoothWheel: true,
        duration: 1.2,
        wheelMultiplier: 0.9,
        easing: (val) => Math.min(1, 1.001 - Math.pow(2, -10 * val)),
        syncTouch: true,
        syncTouchLerp: 0.15,
        touchMultiplier: 1.2,
        touchInertiaExponent: 1.55,
      }}
    >
      <style>{`
        html, body {
          overflow-x: clip !important;
          background-color: #000000 !important;
        }
      `}</style>
      <div className="min-h-screen relative bg-black selection:bg-white selection:text-black font-sans">
        <BrandLogo name={personalInfo.name} />
        <CursorFollower />
        <Navigation
          personalInfo={personalInfo}
          isEditMode={isEditMode}
          onToggleEdit={handleToggleEdit}
        />

        {/* Fixed background About section revealed as Hero scrolls away */}
        <div className="fixed inset-0 z-0 bg-white text-black">
          <About personalInfo={personalInfo} skills={currentSkills} />
        </div>

        {/* Hero */}
        <section className="relative h-screen bg-black flex flex-col px-6 py-12 md:px-16 md:py-16 z-20 overflow-hidden">
          <AvailabilityBadge />
          <SocialStrip personalInfo={personalInfo} />
          <SpinningCTA />
          <div className="hidden lg:block">
            <SplashCursor />
          </div>

          <div className="h-[32px] w-full md:hidden" />

          <div className="flex-1 flex flex-col items-end justify-center md:hidden pr-0 z-10 pointer-events-none">
            <div className="pointer-events-auto">
              <MobileSocialStrip personalInfo={personalInfo} />
            </div>
          </div>

          <div className="z-10 mt-auto mb-6 md:mb-8">
            <Motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-fit"
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group relative overflow-hidden border border-white/30 px-5 py-3 flex items-center gap-3 hover:border-white transition-colors duration-500 w-fit mb-6 md:hidden"
              >
                <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-in-out" />
                <span className="relative font-sans font-black text-[10px] tracking-[0.25em] uppercase text-white group-hover:text-black transition-colors duration-300 z-10">
                  Get in touch
                </span>
                <svg
                  className="relative w-3 h-3 text-white group-hover:text-black transition-colors duration-300 z-10"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M1 6h10M6 1l5 5-5 5" />
                </svg>
              </a>
              <h1 className="font-sans font-bold text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] xl:text-[11rem] leading-[0.85] tracking-tighter text-white uppercase text-left max-w-6xl">
                {personalInfo.heroSubtitle || 'Driven by logic'}
              </h1>
            </Motion.div>
          </div>

          <div className="z-10 grid grid-cols-1 md:grid-cols-12 w-full gap-4 mb-8 md:mb-0">
            <Motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
              className="col-span-1 md:col-span-5 lg:col-span-4"
            >
              <div className="w-12 h-[2px] bg-white mb-6 md:hidden" />
              <p className="font-sans text-xs md:text-sm font-medium text-white leading-relaxed tracking-wide uppercase text-left">
                {personalInfo.tagline}
              </p>
            </Motion.div>
          </div>
        </section>

        {/* Content stack: About -> Featured Project -> Experience -> Skills -> Contact */}
        <div className="relative z-20 w-full bg-transparent">
          {/* 01. About (Fixed White Backdrop Window) */}
          <div id="about" className="h-screen w-full pointer-events-none" />

          {/* 02. Featured Project (Black Canvas) */}
          <div id="work" className="bg-black text-white relative z-20">
            <SelectedWorks
              projects={currentProjects}
              isEditMode={isEditMode}
              setEditableProjects={setEditableProjects}
            />
          </div>

          {/* 03. Experience (White Canvas via VectorBridge Portal) */}
          <div className="bg-white text-black relative z-20">
            <VectorBridge
              personalInfo={personalInfo}
              experience={currentExperience}
              projectsCount={currentProjects.length}
              skillsCount={currentSkills.length}
              isEditMode={isEditMode}
              setEditableExperience={setEditableExperience}
            />
          </div>

          {/* 04. Skills (Black Canvas + FlowingMenu) */}
          <div id="skills" className="bg-black text-white relative z-20">
            <SkillsPhilosophy
              skills={currentSkills}
              isEditMode={isEditMode}
              setEditableSkills={setEditableSkills}
            />
          </div>

          {/* 05. Contact (White Canvas) */}
          <div id="contact" className="relative z-20 bg-white text-black">
            <Contact personalInfo={personalInfo} />
          </div>
        </div>

        {/* Parallax Footer Reveal Stack */}
        <div
          ref={footerContainerRef}
          className="relative z-0 h-screen w-full overflow-hidden bg-black text-white"
        >
          <Motion.div style={{ y: footerY }} className="h-full w-full">
            <Footer personalInfo={personalInfo} />
          </Motion.div>
        </div>

        {/* Security PIN Modal */}
        {isPinModalOpen && (
          <div className="fixed inset-0 z-[250] flex items-center justify-center backdrop-blur-md bg-black/80">
            <div className="bg-black border border-white/25 p-8 rounded-2xl max-w-sm w-full mx-4 shadow-2xl relative text-white">
              <button
                type="button"
                onClick={() => setIsPinModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/10 text-white/60"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="text-center space-y-3 mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-white/25">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-tight">
                  {t('Security Verification')}
                </h3>
                <p className="text-xs text-white/60">
                  {t('Enter your 4-digit Security PIN to edit this portfolio.')}
                </p>
              </div>
              <div className="space-y-4">
                <input
                  type="password"
                  maxLength={4}
                  value={pinInput}
                  onChange={(e) => {
                    setPinError('');
                    setPinInput(e.target.value.replace(/\D/g, '').slice(0, 4));
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleVerifyPin();
                  }}
                  placeholder="••••"
                  className="bg-white/5 border border-white/25 p-3 rounded-lg w-full text-center tracking-[1.5em] text-lg font-bold outline-none focus:border-white"
                  autoFocus
                />
                {pinError && <p className="text-xs text-red-400 text-center">{pinError}</p>}
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsPinModalOpen(false)}
                    className="flex-1 px-4 py-2.5 rounded-lg border border-white/25 text-white/70 hover:text-white text-xs font-bold uppercase tracking-widest"
                  >
                    {t('Cancel')}
                  </button>
                  <button
                    type="button"
                    onClick={handleVerifyPin}
                    className="flex-1 px-4 py-2.5 rounded-lg bg-white text-black hover:bg-white/90 text-xs font-bold uppercase tracking-widest"
                  >
                    {t('Verify')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Floating Save Bar */}
        {isEditMode && hasChanges && (
          <div className="fixed bottom-6 left-0 right-0 z-[250] flex justify-center px-4">
            <div className="bg-black border border-white/30 p-4 rounded-2xl shadow-2xl flex items-center justify-between gap-6 max-w-lg w-full">
              <div className="flex flex-col text-left">
                <span className="text-sm font-bold text-white uppercase tracking-wider">
                  {t('Unsaved Changes')}
                </span>
                <span className="text-xs text-white/60">
                  {t('You have modified your skills or projects.')}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDiscardChanges}
                  disabled={isSaving}
                  className="px-4 py-2 rounded-lg border border-white/25 text-white text-xs font-bold uppercase tracking-wider disabled:opacity-50"
                >
                  {t('Discard')}
                </button>
                <button
                  type="button"
                  onClick={handleSaveChanges}
                  disabled={isSaving}
                  className="px-4 py-2 rounded-lg bg-white text-black text-xs font-bold uppercase tracking-wider flex items-center gap-2 disabled:opacity-50"
                >
                  {isSaving && <Loader className="w-3.5 h-3.5 animate-spin" />}
                  {t('Save Changes')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ReactLenis>
  );
}
