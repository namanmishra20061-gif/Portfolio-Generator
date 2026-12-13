import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Edit } from 'lucide-react';

const ease = [0.76, 0, 0.24, 1];
const easeOut = [0.16, 1, 0.3, 1];

const overlayVariants = {
  closed: {
    clipPath: 'inset(0% 0% 100% 0%)',
    transition: { duration: 1.0, ease },
  },
  open: {
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: { duration: 1.0, ease },
  },
};

const itemVariants = {
  closed: {
    y: 40,
    opacity: 0,
    transition: { duration: 0.8, ease },
  },
  open: (i) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 1.0,
      delay: 0.4 + i * 0.1,
      ease: easeOut,
    },
  }),
};

const socialVariants = {
  closed: {
    opacity: 0,
    y: 10,
    transition: { duration: 0.6, ease },
  },
  open: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.6 + i * 0.08,
      ease: 'easeOut',
    },
  }),
};

const navItems = [
  { label: 'About', href: '#about', number: '01' },
  { label: 'Featured Project', href: '#work', number: '02' },
  { label: 'Experience', href: '#experience', number: '03' },
  { label: 'Skills', href: '#skills', number: '04' },
  { label: 'Contact', href: '#contact', number: '05' },
];

export default function Navigation({
  personalInfo,
  isEditMode,
  onToggleEdit,
}) {
  const [open, setOpen] = useState(false);

  const firstName = (personalInfo?.name || 'PORTFOLIO').split(' ')[0].toUpperCase();
  const year = new Date().getFullYear();

  const socialItems = [
    personalInfo?.github ? { label: 'GitHub', href: personalInfo.github } : null,
    personalInfo?.linkedin ? { label: 'LinkedIn', href: personalInfo.linkedin } : null,
    personalInfo?.email ? { label: 'Email', href: `mailto:${personalInfo.email}` } : null,
  ].filter(Boolean);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [open]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top-Right Controls: Edit Pill + Hamburger Button */}
      <div
        className="fixed top-6 right-6 md:top-8 md:right-10 z-[200] flex items-center gap-3"
        style={{ transform: 'translateZ(0)', willChange: 'transform' }}
      >
        {onToggleEdit && (
          <button
            type="button"
            onClick={onToggleEdit}
            className={`px-3.5 py-2 rounded-full text-[11px] font-black uppercase tracking-widest flex items-center gap-1.5 transition border ${
              isEditMode
                ? 'bg-emerald-500 border-emerald-400 text-black'
                : 'bg-black/80 backdrop-blur-md border-white/50 text-white hover:bg-white hover:text-black'
            }`}
          >
            <Edit className="w-3.5 h-3.5" />
            <span>{isEditMode ? 'Viewing' : 'Edit'}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col items-center justify-center gap-[5px] w-14 h-14 md:w-16 md:h-16 rounded-full bg-black transition-colors duration-300 relative"
          style={{
            boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.6)',
            WebkitFontSmoothing: 'antialiased',
          }}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <Motion.span
            animate={open ? { rotate: 45, y: 6.5, scaleX: 0.8 } : { rotate: 0, y: 0, scaleX: 1 }}
            transition={{ duration: 0.6, ease }}
            className="absolute block h-[1.5px] w-[22px] bg-white origin-center"
            style={{ top: '35%' }}
          />
          <Motion.span
            animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.4, ease }}
            className="absolute block h-[1.5px] w-[22px] bg-white origin-center"
            style={{ top: '50%', marginTop: '-0.75px' }}
          />
          <Motion.span
            animate={open ? { rotate: -45, y: -6.5, scaleX: 0.8 } : { rotate: 0, y: 0, scaleX: 1 }}
            transition={{ duration: 0.6, ease }}
            className="absolute block h-[1.5px] w-[22px] bg-white origin-center"
            style={{ bottom: '35%' }}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <Motion.div
            key="menu"
            variants={overlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-[100] bg-black flex flex-col justify-between px-8 md:px-16 pt-16 pb-10 md:pt-20 md:pb-14"
          >
            {/* Socials row */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-4 pt-10 md:pt-0">
              <p className="text-sm text-white/70 uppercase tracking-widest font-mono mr-2">
                Socials
              </p>
              {socialItems.map((item, i) => (
                <Motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('mailto') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  custom={i}
                  variants={socialVariants}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  className="text-base md:text-lg font-medium text-white hover:opacity-40"
                >
                  {item.label}
                </Motion.a>
              ))}
            </div>

            {/* Nav Links */}
            <nav className="flex flex-col gap-0">
              {navItems.map((item, i) => (
                <div
                  key={item.label}
                  className="overflow-hidden border-b border-white/25 py-3 md:py-4"
                >
                  <Motion.a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    custom={i}
                    variants={itemVariants}
                    initial="closed"
                    animate="open"
                    exit="closed"
                    className="flex items-baseline justify-between group cursor-pointer"
                  >
                    <span className="text-5xl md:text-7xl lg:text-8xl font-semibold text-white uppercase tracking-tight leading-none group-hover:translate-x-3 transition-transform duration-300 ease-out">
                      {item.label}
                    </span>
                    <span className="text-xs text-white/55 font-mono tracking-widest self-start mt-2">
                      {item.number}
                    </span>
                  </Motion.a>
                </div>
              ))}
            </nav>

            {/* Bottom copyright */}
            <Motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 1.2, duration: 0.8 } }}
              exit={{ opacity: 0, transition: { duration: 0.6 } }}
              className="text-xs text-white/20 font-mono tracking-widest mt-8 md:mt-0 md:self-end"
            >
              &copy; {year} {firstName}
            </Motion.p>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
