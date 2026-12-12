import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code, ArrowLeft, ExternalLink, 
  Loader, Send, Edit, Plus, Trash2, Save, X, Lock,
  ArrowRight, Mail, Sparkles, ChevronRight
} from 'lucide-react';
import { getIcon, getCategoryIcon, Github, Linkedin } from '../utils';

const t = (str) => str;

// --- Animation Variants ---
const textReveal = {
  hidden: { opacity: 0, x: -40 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const imageReveal = {
  hidden: { opacity: 0, scale: 1.05 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.2 },
  },
};

// --- Vertically Rotated Social Link ---
function VerticalLink({ href, label }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group relative select-none py-1"
      style={{ writingMode: 'vertical-lr', textOrientation: 'mixed' }}
    >
      <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400 group-hover:text-blue-600 transition-colors duration-200">
        {label}
      </span>
    </a>
  );
}

export default function EditorialMagazineTheme({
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
  isSaving = false,
  handleVerifyPin = () => {},
  handleDiscardChanges = () => {},
  handleSaveChanges = () => {},
  hasChanges = false
}) {
  const [activeSection, setActiveSection] = useState('about');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  if (!data) return null;

  const { personalInfo } = data;
  const currentSkills = editableSkills && editableSkills.length > 0 ? editableSkills : (data.skills || []);
  const currentProjects = editableProjects && editableProjects.length > 0 ? editableProjects : (data.projects || []);
  const totalProjects = currentProjects.length;

  const navItems = [
    { id: 'about', label: 'About', num: '01' },
    { id: 'skills', label: 'Skills', num: '02' },
    { id: 'projects', label: 'Projects', num: '03' },
    { id: 'contact', label: 'Contact', num: '04' },
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  const initialChar = personalInfo.name ? personalInfo.name.charAt(0).toLowerCase() : 'a';

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 relative selection:bg-blue-600 selection:text-white">
      {/* ── Fixed Cobalt Blue Vertical Sidebar on far left (Desktop) ── */}
      <div className="fixed top-0 bottom-0 left-0 w-16 md:w-20 lg:w-24 bg-blue-600 z-50 flex flex-col items-center justify-between py-8 text-white select-none shadow-xl">
        <div className="w-2 h-2 rounded-full bg-white/40" />
        
        {/* Large stylized monogram */}
        <div className="relative flex items-center justify-center">
          <span className="font-serif font-black text-6xl md:text-7xl lg:text-8xl tracking-tighter leading-none lowercase text-white opacity-95">
            {initialChar}
          </span>
          <span className="absolute -bottom-1 text-xs font-mono font-bold text-blue-200">
            ~
          </span>
        </div>

        <div className="w-px h-12 bg-white/20" />
      </div>

      {/* ── Faint Vertical Grid Lines ── */}
      <div className="fixed inset-0 pointer-events-none z-0 flex pl-16 md:pl-20 lg:pl-24">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex-1 border-r border-gray-100 last:border-r-0" />
        ))}
      </div>

      {/* ── Vertical Social Sidebar (Left edge of white canvas) ── */}
      <div className="fixed left-20 md:left-24 lg:left-28 bottom-12 z-40 hidden sm:flex flex-col gap-5 items-center">
        <VerticalLink href={personalInfo.github} label="GitHub" />
        <VerticalLink href={personalInfo.linkedin} label="LinkedIn" />
        {personalInfo.email && (
          <VerticalLink href={`mailto:${personalInfo.email}`} label="Email" />
        )}
        <div className="w-px bg-gray-200 h-10 mt-1" />
        <div className="text-[9px] font-mono uppercase text-gray-400 tracking-widest" style={{ writingMode: 'vertical-lr' }}>
          Scroll &darr;
        </div>
      </div>

      {/* ── Top Navigation Bar ── */}
      <nav className="fixed top-0 left-0 right-0 h-20 bg-white/90 backdrop-blur-md border-b border-gray-100 z-40 pl-20 md:pl-24 lg:pl-32 pr-6 md:pr-12 flex items-center justify-between">
        {/* Small monogram logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="font-serif font-black text-2xl text-gray-900 tracking-tighter leading-none">
            {initialChar}<span className="text-blue-600">.</span>
          </span>
          <span className="font-bold text-xs uppercase tracking-widest text-gray-400 hidden sm:inline group-hover:text-gray-900 transition-colors">
            {personalInfo.name}
          </span>
        </a>

        {/* Center / Right Links */}
        <div className="flex items-center gap-6 md:gap-10">
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-xs font-bold uppercase tracking-widest transition-colors ${
                  activeSection === item.id ? 'text-blue-600' : 'text-gray-400 hover:text-gray-900'
                }`}
              >
                <span className="text-blue-600 font-mono text-[10px] mr-1.5">{item.num}</span>
                {t(item.label)}
              </button>
            ))}
          </div>

          {/* Edit Mode Toggle Button */}
          <button 
            onClick={() => {
              if (isEditMode) {
                setIsEditMode(false);
              } else {
                setPinInput('');
                setPinError('');
                setIsPinModalOpen(true);
              }
            }} 
            className={`p-2 px-3.5 flex items-center gap-2 rounded-lg transition text-xs font-bold border ${
              isEditMode 
                ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20' 
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Edit className="w-3.5 h-3.5" />
            <span>{isEditMode ? t('Viewing') : t('Edit')}</span>
          </button>
        </div>
      </nav>

      {/* ── Content Container (Offset by blue sidebar) ── */}
      <div className="pl-16 md:pl-20 lg:pl-24 pt-20 relative z-10">
        
        {/* ═══════════════════════════════════════════
            HERO SECTION
        ═══════════════════════════════════════════ */}
        <section className="min-h-[calc(100vh-80px)] flex items-center px-6 md:px-12 lg:px-16 py-12 relative">
          <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Typography */}
            <div className="lg:col-span-7 relative z-10 pl-0 sm:pl-6">
              {/* Giant faint counter number */}
              <div className="absolute -left-2 sm:-left-8 -top-10 select-none pointer-events-none hidden md:block">
                <span className="text-[8rem] lg:text-[10rem] font-black text-gray-100 leading-none">
                  1
                </span>
                <span className="text-3xl lg:text-4xl font-black text-gray-200 leading-none ml-1">
                  /{totalProjects || 4}
                </span>
              </div>

              <div className="relative z-10 space-y-4">
                <motion.div
                  variants={textReveal}
                  custom={0}
                  initial="hidden"
                  animate="visible"
                  className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest"
                >
                  {t('Hi, my name is')}
                </motion.div>

                <motion.h1
                  variants={textReveal}
                  custom={1}
                  initial="hidden"
                  animate="visible"
                  className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-gray-900 leading-[0.95] tracking-tight"
                >
                  {personalInfo.name}.
                </motion.h1>

                <motion.h2
                  variants={textReveal}
                  custom={2}
                  initial="hidden"
                  animate="visible"
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-400 leading-[1.05] tracking-tight"
                >
                  {personalInfo.heroSubtitle}
                </motion.h2>

                <motion.p
                  variants={textReveal}
                  custom={3}
                  initial="hidden"
                  animate="visible"
                  className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-lg font-normal pt-2"
                >
                  {personalInfo.tagline}
                </motion.p>

                {/* Editorial Buttons & Links */}
                <motion.div
                  variants={textReveal}
                  custom={4}
                  initial="hidden"
                  animate="visible"
                  className="pt-6 flex flex-wrap items-center gap-6"
                >
                  <button
                    onClick={() => scrollTo('projects')}
                    className="inline-flex items-center gap-3 text-sm font-bold text-gray-900 hover:text-blue-600 transition-colors group"
                  >
                    <span className="w-8 h-0.5 bg-gray-900 group-hover:w-12 group-hover:bg-blue-600 transition-all duration-300"></span>
                    <span>{t('Check out my work')}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  {personalInfo.github && (
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-blue-600 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                  )}

                  {personalInfo.linkedin && (
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-blue-600 transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      LinkedIn
                    </a>
                  )}
                </motion.div>
              </div>
            </div>

            {/* Right Column: Grayscale Portrait */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
              {personalInfo.avatar ? (
                <motion.div
                  variants={imageReveal}
                  initial="hidden"
                  animate="visible"
                  className="relative w-full max-w-md h-[420px] sm:h-[500px] lg:h-[560px] rounded-lg overflow-hidden group shadow-2xl bg-gray-50 border border-gray-100"
                >
                  <img
                    src={personalInfo.avatar}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  {/* Bottom badge */}
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-sm border border-gray-200 text-[10px] font-bold uppercase tracking-widest text-gray-600 shadow-sm flex items-center gap-2">
                    <span className="text-blue-600 font-black tracking-tighter">||||</span> {t('All projects')}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  variants={imageReveal}
                  initial="hidden"
                  animate="visible"
                  className="w-full max-w-md h-[400px] rounded-lg bg-gray-50 border border-gray-200 flex flex-col items-center justify-center text-gray-300 p-8 text-center"
                >
                  <span className="font-serif font-black text-8xl text-gray-200 mb-2">
                    {initialChar.toUpperCase()}
                  </span>
                  <p className="text-xs font-mono uppercase tracking-widest text-gray-400">
                    {t('Editorial Portfolio')}
                  </p>
                </motion.div>
              )}
            </div>

          </div>
        </section>

        {/* ═══════════════════════════════════════════
            01. ABOUT ME SECTION
        ═══════════════════════════════════════════ */}
        <section id="about" className="py-24 px-6 md:px-12 lg:px-16 border-t border-gray-100 bg-gray-50/50">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            <div className={personalInfo.avatar ? "lg:col-span-8 space-y-8" : "lg:col-span-12 space-y-8"}>
              <div className="flex items-center gap-4 mb-4">
                <h2 className="text-3xl font-black text-gray-900 flex items-center gap-3">
                  <span className="text-blue-600 font-mono text-xl">{t('01.')}</span> {t('About Me')}
                </h2>
                <div className="h-px bg-gray-200 flex-grow"></div>
              </div>
              
              <div className="space-y-6 text-gray-600 leading-relaxed text-base sm:text-lg max-w-3xl">
                <p className="font-normal text-gray-800 text-lg sm:text-xl leading-relaxed border-l-4 border-blue-600 pl-4 py-1">
                  {personalInfo.about}
                </p>
                {personalInfo.aboutSecondary && (
                  <p className="text-gray-600">
                    {personalInfo.aboutSecondary}
                  </p>
                )}
              </div>

              {/* Bio Highlights / Meta */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs font-mono">
                <div className="p-4 rounded border border-gray-200 bg-white">
                  <span className="text-gray-400 uppercase tracking-widest block mb-1">{t('Role')}</span>
                  <span className="font-bold text-gray-900 text-sm">{personalInfo.role}</span>
                </div>
                <div className="p-4 rounded border border-gray-200 bg-white">
                  <span className="text-gray-400 uppercase tracking-widest block mb-1">{t('Contact')}</span>
                  <span className="font-bold text-gray-900 text-sm truncate block">{personalInfo.email}</span>
                </div>
              </div>
            </div>

            {personalInfo.avatar && (
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative group w-64 h-80 rounded-lg overflow-hidden border border-gray-200 shadow-xl bg-white">
                  <img 
                    src={personalInfo.avatar} 
                    alt={personalInfo.name} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-500"
                  />
                  <div className="absolute inset-0 border-2 border-blue-600/10 pointer-events-none rounded-lg" />
                </div>
              </div>
            )}

          </div>
        </section>

        {/* ═══════════════════════════════════════════
            02. TECHNICAL ARSENAL (SKILLS)
        ═══════════════════════════════════════════ */}
        <section id="skills" className="py-24 px-6 md:px-12 lg:px-16 border-t border-gray-100 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-14">
              <h2 className="text-3xl font-black text-gray-900 flex items-center gap-3">
                <span className="text-blue-600 font-mono text-xl">{t('02.')}</span> {t('Technical Arsenal')}
              </h2>
              <div className="h-px bg-gray-200 flex-grow max-w-sm"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {currentSkills.map((skillGroup, idx) => (
                <div 
                  key={idx} 
                  className="border border-gray-200 bg-gray-50/50 hover:bg-white hover:border-blue-600/60 p-6 rounded-xl transition-all duration-300 group relative shadow-sm hover:shadow-md"
                >
                  {isEditMode && (
                    <button 
                      onClick={() => {
                        setEditableSkills(currentSkills.filter((_, groupIdx) => groupIdx !== idx));
                      }}
                      className="absolute top-4 right-4 text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50 transition"
                      title={t("Delete Category")}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}

                  <div className="flex flex-col items-start gap-3 mb-5">
                    <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      {getIcon(skillGroup.icon)}
                    </div>
                    {isEditMode ? (
                      <input 
                        type="text" 
                        value={skillGroup.category} 
                        onChange={(e) => {
                          const categoryName = e.target.value;
                          const detectedIcon = getCategoryIcon(categoryName);
                          const newSkills = currentSkills.map((group, groupIdx) => 
                            groupIdx === idx 
                              ? { ...group, category: categoryName, icon: detectedIcon } 
                              : group
                          );
                          setEditableSkills(newSkills);
                        }}
                        className="text-base font-bold bg-transparent border-b border-gray-300 outline-none w-full py-1 focus:border-blue-600 text-gray-900"
                      />
                    ) : (
                      <h3 className="text-lg font-black text-gray-900 tracking-tight">{skillGroup.category}</h3>
                    )}
                  </div>

                  <ul className="space-y-2.5">
                    {skillGroup.items.map((item, i) => (
                      <li key={i} className={`flex items-center gap-2.5 text-sm text-gray-600 ${isEditMode ? 'justify-between bg-white p-1.5 rounded border border-gray-100' : ''}`}>
                        <span className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                          {item}
                        </span>
                        {isEditMode && (
                          <button 
                            onClick={() => {
                              const newSkills = currentSkills.map((group, groupIdx) => 
                                groupIdx === idx 
                                  ? { ...group, items: group.items.filter((_, itemIdx) => itemIdx !== i) } 
                                  : group
                              );
                              setEditableSkills(newSkills);
                            }}
                            className="text-red-500 hover:text-red-700 p-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>

                  {isEditMode && (
                    <div className="mt-4 pt-3 border-t border-gray-200">
                      <input 
                        type="text" 
                        placeholder={t("Add skill (Enter)...")}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && e.target.value.trim()) {
                            const newSkills = currentSkills.map((group, groupIdx) => 
                              groupIdx === idx 
                                ? { ...group, items: [...group.items, e.target.value.trim()] } 
                                : group
                            );
                            setEditableSkills(newSkills);
                            e.target.value = '';
                          }
                        }}
                        className="text-xs px-2.5 py-1.5 rounded border border-gray-300 w-full outline-none focus:border-blue-600"
                      />
                    </div>
                  )}
                </div>
              ))}

              {isEditMode && (
                <button 
                  onClick={() => {
                    setEditableSkills([
                      ...currentSkills, 
                      { category: t("New Category"), icon: "Zap", items: [] }
                    ]);
                  }} 
                  className="border-2 border-dashed border-gray-300 p-6 rounded-xl flex flex-col items-center justify-center gap-3 text-gray-500 hover:border-blue-600 hover:text-blue-600 transition cursor-pointer min-h-[180px]"
                >
                  <Plus className="w-6 h-6" />
                  <span className="font-bold text-sm">{t("Add Category")}</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            03. PROJECTS ("SOME THINGS I'VE BUILT")
        ═══════════════════════════════════════════ */}
        <section id="projects" className="py-28 px-6 md:px-12 lg:px-16 border-t border-gray-100 bg-gray-50/40">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-16">
              <h2 className="text-3xl font-black text-gray-900 flex items-center gap-3">
                <span className="text-blue-600 font-mono text-xl">{t('03.')}</span> {t("Some Things I've Built")}
              </h2>
              <div className="h-px bg-gray-200 flex-grow max-w-sm"></div>
            </div>

            <div className="space-y-24">
              {currentProjects.map((proj, idx) => {
                const techList = Array.isArray(proj.tech) ? proj.tech : (proj.tech ? proj.tech.split(',').map(s => s.trim()) : []);

                return (
                  <div key={idx} className="relative">
                    {isEditMode ? (
                      <div className="border border-gray-200 bg-white p-6 rounded-2xl shadow-xl space-y-4 max-w-3xl mx-auto">
                        <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                          <h4 className="text-sm font-mono font-bold text-blue-600">{t('Edit Project')} #{idx + 1}</h4>
                          <button 
                            onClick={() => {
                              setEditableProjects(currentProjects.filter((_, i) => i !== idx));
                            }} 
                            className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50"
                            title={t('Delete Project')}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-gray-500">{t('Project Title')}</label>
                            <input 
                              type="text" 
                              value={proj.title} 
                              onChange={(e) => {
                                const newProj = currentProjects.map((p, i) => 
                                  i === idx ? { ...p, title: e.target.value } : p
                                );
                                setEditableProjects(newProj);
                              }}
                              className="border border-gray-200 p-2.5 rounded-lg w-full text-base font-bold text-gray-900 outline-none focus:border-blue-600"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-gray-500">{t('Description')}</label>
                            <textarea 
                              rows={3}
                              value={proj.description} 
                              onChange={(e) => {
                                const newProj = currentProjects.map((p, i) => 
                                  i === idx ? { ...p, description: e.target.value } : p
                                );
                                setEditableProjects(newProj);
                              }}
                              className="border border-gray-200 p-2.5 rounded-lg w-full text-sm text-gray-700 outline-none focus:border-blue-600 resize-none"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-gray-500">{t('Tech Stack (Comma-separated)')}</label>
                            <input 
                              type="text" 
                              value={techList.join(', ')} 
                              onChange={(e) => {
                                const newProj = currentProjects.map((p, i) => 
                                  i === idx ? { ...p, tech: e.target.value.split(',').map(s => s.trim()) } : p
                                );
                                setEditableProjects(newProj);
                              }}
                              className="border border-gray-200 p-2.5 rounded-lg w-full text-xs font-mono text-gray-800 outline-none focus:border-blue-600"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <label className="text-xs font-semibold text-gray-500">{t('Live Link')}</label>
                              <input 
                                type="text" 
                                value={proj.live || ''} 
                                onChange={(e) => {
                                  const newProj = currentProjects.map((p, i) => 
                                    i === idx ? { ...p, live: e.target.value } : p
                                  );
                                  setEditableProjects(newProj);
                                }}
                                className="border border-gray-200 p-2.5 rounded-lg w-full text-xs text-gray-800 outline-none focus:border-blue-600"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-xs font-semibold text-gray-500">{t('GitHub Link')}</label>
                              <input 
                                type="text" 
                                value={proj.github || ''} 
                                onChange={(e) => {
                                  const newProj = currentProjects.map((p, i) => 
                                    i === idx ? { ...p, github: e.target.value } : p
                                  );
                                  setEditableProjects(newProj);
                                }}
                                className="border border-gray-200 p-2.5 rounded-lg w-full text-xs text-gray-800 outline-none focus:border-blue-600"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Editorial Project Showcase Card */
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-gray-200 pt-10">
                        {/* Number Index */}
                        <div className="lg:col-span-1 hidden lg:block">
                          <span className="font-serif font-black text-6xl text-gray-200 select-none">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>

                        {/* Project Info */}
                        <div className="lg:col-span-6 space-y-4">
                          <div className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
                            {t('Featured Project')}
                          </div>
                          <h3 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                            {proj.title}
                          </h3>
                          
                          <div className="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
                            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                              {proj.description}
                            </p>
                          </div>

                          {/* Tech Stack */}
                          <div className="flex flex-wrap gap-2 pt-2">
                            {techList.map((t, i) => (
                              <span 
                                key={i} 
                                className="px-2.5 py-1 text-xs font-mono font-semibold text-blue-700 bg-blue-50/80 rounded border border-blue-200/50"
                              >
                                {t}
                              </span>
                            ))}
                          </div>

                          {/* Action Links */}
                          <div className="flex items-center gap-5 pt-3">
                            {proj.live && proj.live !== '#' && (
                              <a 
                                href={proj.live} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-600 hover:text-blue-800 transition-colors"
                              >
                                {t('Live Demo')} <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                            {proj.github && proj.github !== '#' && (
                              <a 
                                href={proj.github} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gray-600 hover:text-blue-600 transition-colors"
                              >
                                <Github className="w-3.5 h-3.5" />
                                {t('GitHub')} <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>

                        {/* Project Graphic Card */}
                        <div className="lg:col-span-5">
                          <div className="w-full aspect-[16/10] rounded-xl overflow-hidden border border-gray-200 bg-gray-100 flex items-center justify-center p-8 group relative shadow-md">
                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent pointer-events-none" />
                            <Code className="w-24 h-24 text-gray-300 group-hover:scale-110 group-hover:text-blue-500 transition-all duration-500" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {isEditMode && (
              <div className="pt-16 text-center">
                <button 
                  onClick={() => {
                    setEditableProjects([
                      ...currentProjects,
                      {
                        title: t("New Project"),
                        description: t("Project description goes here."),
                        tech: ["React", "CSS"],
                        live: "#",
                        github: "#"
                      }
                    ]);
                  }} 
                  className="inline-flex items-center gap-2 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 px-6 py-3 rounded-xl font-bold transition cursor-pointer text-sm"
                >
                  <Plus className="w-4 h-4" /> {t("Add New Project")}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            04. CONTACT SECTION ("04. WHAT'S NEXT?")
        ═══════════════════════════════════════════ */}
        <section id="contact" className="py-28 px-6 md:px-12 lg:px-16 border-t border-gray-100 bg-white">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            
            <div className="space-y-4">
              <h2 className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
                {t("04. What's Next?")}
              </h2>
              <h3 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">
                {t('Get In Touch')}
              </h3>
              <p className="text-base sm:text-lg text-gray-600 max-w-xl mx-auto leading-relaxed">
                {t("Although I'm not currently looking for any new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!")}
              </p>
            </div>

            {/* Contact Form */}
            <div className="border border-gray-200 p-8 rounded-2xl shadow-xl text-left max-w-2xl mx-auto bg-gray-50/50">
              {contactSubmitted ? (
                <div className="text-center py-8 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mx-auto">
                    <Mail className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900">{t('Message Sent!')}</h4>
                  <p className="text-sm text-gray-500">{t('Thank you for reaching out. I will get back to you soon.')}</p>
                </div>
              ) : (
                <form 
                  className="space-y-6" 
                  onSubmit={(e) => {
                    e.preventDefault();
                    setContactSubmitted(true);
                  }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-600">{t('Name')}</label>
                      <input 
                        type="text" 
                        defaultValue={personalInfo.name}
                        placeholder={t("Your Name")} 
                        required
                        className="w-full bg-white border border-gray-200 px-4 py-3 rounded-lg focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none text-gray-900 text-sm transition"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-600">{t('Email')}</label>
                      <input 
                        type="email" 
                        defaultValue={personalInfo.email}
                        placeholder={t("your.email@example.com")} 
                        required
                        className="w-full bg-white border border-gray-200 px-4 py-3 rounded-lg focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none text-gray-900 text-sm transition"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-600">{t('Message')}</label>
                    <textarea 
                      rows={5} 
                      placeholder={t("Your message here...")} 
                      required
                      className="w-full bg-white border border-gray-200 px-4 py-3 rounded-lg focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none text-gray-900 text-sm transition resize-none"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-lg font-bold flex items-center justify-center gap-2 transition shadow-lg shadow-blue-500/20 active:scale-[0.99]"
                  >
                    {t('Send Message')} <Send className="w-4 h-4 ml-1" />
                  </button>
                </form>
              )}

              {/* Direct email quick link */}
              <div className="mt-6 pt-6 border-t border-gray-200 text-center">
                <a 
                  href={`mailto:${personalInfo.email}`} 
                  className="text-xs font-mono font-bold text-gray-500 hover:text-blue-600 transition"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* ═══════════════════════════════════════════
            FOOTER
        ═══════════════════════════════════════════ */}
        <footer className="py-12 px-6 border-t border-gray-100 text-center text-gray-500 text-xs">
          <p>&copy; {new Date().getFullYear()} {personalInfo.name}. {t('Crafted with care.')}</p>
        </footer>

      </div>

      {/* ── Security PIN Verification Modal ── */}
      {isPinModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-black/50">
          <div className="bg-white border border-gray-200 p-8 rounded-2xl max-w-sm w-full mx-4 shadow-2xl relative">
            <button 
              onClick={() => setIsPinModalOpen(false)} 
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition"
            >
              <X className="w-4 h-4" />
            </button>
            
            <div className="text-center space-y-4 mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 text-blue-600">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">{t('Security Verification')}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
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
                  if (e.key === 'Enter') {
                    handleVerifyPin();
                  }
                }}
                placeholder="••••"
                className="border border-gray-300 p-3 rounded-lg focus:border-blue-600 focus:ring-1 focus:ring-blue-600 w-full text-center tracking-[1.5em] text-lg font-bold outline-none text-gray-900"
                autoFocus
              />
              
              {pinError && (
                <p className="text-xs text-red-500 text-center font-medium">{pinError}</p>
              )}

              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => setIsPinModalOpen(false)} 
                  className="flex-1 px-4 py-2.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold transition"
                >
                  {t('Cancel')}
                </button>
                <button 
                  onClick={handleVerifyPin}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition shadow-md shadow-blue-500/20"
                >
                  {t('Verify')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Floating Save Changes Action Bar ── */}
      {isEditMode && hasChanges && (
        <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4">
          <div className="bg-white border border-blue-500 p-4 rounded-2xl shadow-2xl flex items-center justify-between gap-6 max-w-lg w-full">
            <div className="flex flex-col text-left">
              <span className="text-sm font-bold text-gray-900">{t("Unsaved Changes")}</span>
              <span className="text-xs text-gray-500">{t("You have modified your skills or projects.")}</span>
            </div>
            
            <div className="flex items-center gap-2.5">
              <button 
                onClick={handleDiscardChanges} 
                disabled={isSaving}
                className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition disabled:opacity-50"
              >
                {t("Discard")}
              </button>
              
              <button 
                onClick={handleSaveChanges} 
                disabled={isSaving}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2 transition disabled:opacity-50 shadow-md shadow-blue-500/20"
              >
                {isSaving && <Loader className="w-3.5 h-3.5 animate-spin" />}
                {t("Save Changes")}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
