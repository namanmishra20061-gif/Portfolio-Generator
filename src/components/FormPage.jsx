import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, AlertCircle, Loader, Copy, Check, ExternalLink, Upload, User, Trash2, Camera } from 'lucide-react';
import AnimatedBackground from './AnimatedBackground';
import { templates, generateProfileData, InputField } from '../utils';
import { savePortfolio } from '../portfolioService';

const t = (str) => str;

export default function FormPage() {
  const navigate = useNavigate();
  
  const [personalInfo, setPersonalInfo] = useState({
    name: "Alex Mercer",
    email: "alex@example.com",
    role: "Full-Stack Developer",
    heroSubtitle: "I build things for the web.",
    tagline: "Building exceptional digital experiences from front to back.",
    about: "I'm a passionate software engineer specializing in building (and occasionally designing) exceptional digital experiences. Currently, I'm focused on building accessible, human-centered products. I enjoy bridging the gap between engineering and design.",
    aboutSecondary: "When I'm not at the computer, I'm usually hanging out with my friends, reading, or exploring new technologies.",
    github: "https://github.com/alex",
    linkedin: "https://linkedin.com/in/alex",
    avatar: "",
    pin: ""
  });

  const fileInputRef = useRef(null);

  const handleImageFile = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      setError(t('Please select a valid image file.'));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError(t('Image size exceeds 5MB limit.'));
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const maxDimension = 400;
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setPersonalInfo(prev => ({ ...prev, avatar: compressedDataUrl }));
        setError(null);
      };
      img.onerror = () => {
        setError(t('Failed to process image.'));
      };
      img.src = e.target.result;
    };
    reader.onerror = () => {
      setError(t('Failed to read image file.'));
    };
    reader.readAsDataURL(file);
  };

  const [skills, setSkills] = useState(templates.web.skills);
  const [projects, setProjects] = useState(templates.web.projects);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedTheme, setSelectedTheme] = useState('default');

  // Success Modal States
  const [createdSlug, setCreatedSlug] = useState('');
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleAutoFill = () => {
    const data = generateProfileData(personalInfo.role);
    setPersonalInfo(prev => ({
      ...prev,
      heroSubtitle: data.heroSubtitle,
      tagline: data.tagline,
      about: data.about,
      aboutSecondary: data.aboutSecondary
    }));
    setSkills(data.skills);
    setProjects(data.projects);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPersonalInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleCopyLink = () => {
    const url = `${window.location.origin}/p/${createdSlug}`;
    navigator.clipboard.writeText(url);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleGenerate = async () => {
    setError(null);
    setIsLoading(true);

    if (!personalInfo.pin || !/^\d{4}$/.test(personalInfo.pin)) {
      setError("Please enter a 4-digit numeric Security PIN.");
      setIsLoading(false);
      return;
    }

    try {
      const portfolioData = {
        personalInfo,
        skills,
        projects,
        pin: personalInfo.pin,
        theme: selectedTheme
      };

      const result = await savePortfolio(portfolioData);
      
      if (result.success) {
        setCreatedSlug(result.slug);
        setIsSuccessModalOpen(true);
      }
    } catch (err) {
      console.error('Error generating portfolio:', err);
      setError(err.message || 'Failed to generate portfolio. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen font-sans selection:bg-indigo-500/30">
      <AnimatedBackground role={personalInfo.role || 'web'} />
      
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4 sm:p-8">
        <div className="theme-card border theme-border shadow-2xl rounded-2xl w-full max-w-4xl p-6 sm:p-10 backdrop-blur-md bg-opacity-80">
          
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#1e293b]/80 border border-white/10 text-indigo-400 mb-6 shadow-2xl shadow-indigo-500/20">
              <Sparkles className="w-8 h-8" />
            </div>
            <h1 className="text-5xl font-black tracking-tight theme-text-main mb-3">{t('Portfolio Generator')}</h1>
            <p className="theme-text-muted text-lg max-w-xl mx-auto opacity-80">
              {t('Enter your profile details below to instantly generate your customized, professional developer portfolio.')}
            </p>
          </div>

          {/* ── Theme Selector ── */}
          <div className="mb-8">
            <h2 className="text-sm font-bold theme-text-muted mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              {t('Choose Template')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Default Theme Card */}
              <button
                type="button"
                onClick={() => setSelectedTheme('default')}
                className={`relative text-left p-4 rounded-2xl border-2 transition-all duration-200 group overflow-hidden ${
                  selectedTheme === 'default'
                    ? 'border-indigo-500 bg-indigo-500/10'
                    : 'border-white/10 hover:border-indigo-500/40 bg-white/[0.02]'
                }`}
              >
                {/* Mini preview */}
                <div className="w-full h-20 rounded-lg mb-3 bg-slate-900 overflow-hidden relative">
                  <div className="absolute top-0 left-0 right-0 h-5 bg-slate-800 flex items-center px-2 gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    <div className="flex-1 h-1 rounded bg-white/10" />
                  </div>
                  <div className="absolute top-6 left-3 right-3 space-y-1.5">
                    <div className="h-2.5 w-16 rounded-sm bg-indigo-500/60" />
                    <div className="h-4 w-28 rounded-sm bg-white/20" />
                    <div className="h-1.5 w-24 rounded-sm bg-white/10" />
                  </div>
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold theme-text-main">Default Dark</h3>
                    <p className="text-xs theme-text-muted mt-0.5">Dark animated glassmorphic layout</p>
                  </div>
                  {selectedTheme === 'default' && (
                    <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  )}
                </div>
              </button>

              {/* Editorial Magazine Theme Card */}
              <button
                type="button"
                onClick={() => setSelectedTheme('editorial')}
                className={`relative text-left p-4 rounded-2xl border-2 transition-all duration-200 group overflow-hidden ${
                  selectedTheme === 'editorial'
                    ? 'border-blue-500 bg-blue-500/10'
                    : 'border-white/10 hover:border-blue-500/40 bg-white/[0.02]'
                }`}
              >
                {/* Mini preview — editorial style */}
                <div className="w-full h-20 rounded-lg mb-3 bg-white overflow-hidden relative border border-gray-200">
                  {/* Blue sidebar */}
                  <div className="absolute top-0 left-0 bottom-0 w-2 bg-blue-600" />
                  {/* Top nav */}
                  <div className="absolute top-0 left-2 right-0 h-4 bg-white border-b border-gray-100 flex items-center px-2 gap-2">
                    <div className="w-2 h-2 rounded-sm bg-gray-900" />
                    <div className="flex-1" />
                    {['', '', ''].map((_, i) => (
                      <div key={i} className="w-6 h-1 rounded-sm bg-gray-200" />
                    ))}
                  </div>
                  {/* Content split */}
                  <div className="absolute top-4 left-2 bottom-0 right-0 flex">
                    <div className="flex-1 p-2 space-y-1">
                      <div className="h-1 w-6 rounded-sm bg-blue-600" />
                      <div className="h-3 w-20 rounded-sm bg-gray-900" />
                      <div className="h-1 w-16 rounded-sm bg-gray-300" />
                    </div>
                    <div className="w-10 bg-gray-200" style={{ filter: 'grayscale(100%)' }} />
                  </div>
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold theme-text-main">Editorial Magazine</h3>
                    <p className="text-xs theme-text-muted mt-0.5">Bold white layout · grayscale portrait</p>
                  </div>
                  {selectedTheme === 'editorial' && (
                    <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  )}
                </div>
              </button>
              {/* Modern Builder Theme Card */}
              <button
                type="button"
                onClick={() => setSelectedTheme('modern_builder')}
                className={`relative text-left p-4 rounded-2xl border-2 transition-all duration-200 group overflow-hidden ${
                  selectedTheme === 'modern_builder'
                    ? 'border-violet-500 bg-violet-500/10'
                    : 'border-white/10 hover:border-violet-500/40 bg-white/[0.02]'
                }`}
              >
                <div className="w-full h-20 rounded-lg mb-3 bg-[#09090b] overflow-hidden relative border border-white/10">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(139,92,246,.45),transparent_38%),radial-gradient(circle_at_20%_80%,rgba(14,165,233,.25),transparent_35%)]" />
                  <div className="absolute top-0 left-0 right-0 h-4 border-b border-white/5 flex items-center px-2">
                    <div className="w-2 h-2 rounded-full bg-violet-400" />
                    <div className="flex-1" />
                    <div className="w-8 h-1 rounded-full bg-white/20" />
                  </div>
                  <div className="absolute top-7 left-3 space-y-1.5">
                    <div className="h-2 w-24 rounded-sm bg-gradient-to-r from-zinc-100 to-zinc-500" />
                    <div className="h-1 w-16 rounded-sm bg-violet-400/50" />
                  </div>
                  <div className="absolute right-3 bottom-3 grid grid-cols-2 gap-1">
                    <div className="w-6 h-5 rounded-sm border border-white/10 bg-white/5" />
                    <div className="w-6 h-5 rounded-sm border border-white/10 bg-white/5" />
                  </div>
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold theme-text-main">Modern Builder</h3>
                      <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-violet-300">
                        Premium
                      </span>
                    </div>
                    <p className="text-xs theme-text-muted mt-0.5">Vercel-inspired dark layout · spotlight UI</p>
                  </div>
                  {selectedTheme === 'modern_builder' && (
                    <div className="w-5 h-5 rounded-full bg-violet-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  )}
                </div>
              </button>

              {/* Monolith Logic Theme Card */}
              <button
                type="button"
                onClick={() => setSelectedTheme('monolith')}
                className={`relative text-left p-4 rounded-2xl border-2 transition-all duration-200 group overflow-hidden ${
                  selectedTheme === 'monolith'
                    ? 'border-white bg-white/10'
                    : 'border-white/10 hover:border-white/40 bg-white/[0.02]'
                }`}
              >
                <div className="w-full h-20 rounded-lg mb-3 bg-black overflow-hidden relative border border-white/20">
                  {/* Top brand & hamburger circle */}
                  <div className="absolute top-1.5 left-2 text-[8px] font-black tracking-tighter text-white">
                    BRAND®
                  </div>
                  <div className="absolute top-1.5 right-2 w-3.5 h-3.5 rounded-full border border-white/60 flex flex-col items-center justify-center gap-[1.5px]">
                    <div className="w-1.5 h-[1px] bg-white" />
                    <div className="w-1.5 h-[1px] bg-white" />
                  </div>
                  {/* Bold brutalist headline */}
                  <div className="absolute bottom-2.5 left-2 space-y-1">
                    <div className="h-2.5 w-20 bg-white rounded-[1px]" />
                    <div className="h-2.5 w-14 bg-white/80 rounded-[1px]" />
                  </div>
                  {/* Spinning CTA ring */}
                  <div className="absolute bottom-2 right-2 w-6 h-6 rounded-full border border-white/60 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 border-t border-r border-white" />
                  </div>
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold theme-text-main">Monolith Logic</h3>
                      <span className="rounded-full border border-white/30 bg-white/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                        New
                      </span>
                    </div>
                    <p className="text-xs theme-text-muted mt-0.5">Brutalist B&amp;W · StarBorder · Marquee</p>
                  </div>
                  {selectedTheme === 'monolith' && (
                    <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-black" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  )}
                </div>
              </button>

              {/* Terminal Shell Theme Card */}
              <button
                type="button"
                onClick={() => setSelectedTheme('terminal')}
                className={`relative text-left p-4 rounded-2xl border-2 transition-all duration-200 group overflow-hidden ${
                  selectedTheme === 'terminal'
                    ? 'border-[#4ade80] bg-[#4ade80]/10'
                    : 'border-white/10 hover:border-[#4ade80]/40 bg-white/[0.02]'
                }`}
              >
                <div className="w-full h-20 rounded-lg mb-3 bg-[#060a07] overflow-hidden relative border border-[#243828] font-mono">
                  {/* Tmux status bar */}
                  <div className="h-3.5 border-b border-[#243828] bg-[#0b120d] flex items-center px-1.5 gap-1.5">
                    <span className="px-1 bg-[#4ade80] text-[#060a07] text-[7px] font-bold">dev</span>
                    <span className="text-[6px] text-[#6a9e74]">1 about  2 works</span>
                  </div>
                  {/* Split terminal content + ASCII glyphs */}
                  <div className="p-2 flex items-center justify-between gap-2">
                    <div className="space-y-1">
                      <div className="h-2 w-20 bg-[#d9f99d]/85" />
                      <div className="h-1 w-14 bg-[#4ade80]/55" />
                      <div className="mt-1 px-1.5 py-0.5 border border-[#243828] bg-[#0b120d] text-[6px] text-[#4ade80]">
                        $ whoami
                      </div>
                    </div>
                    <div className="text-[6px] leading-[6px] text-[#4ade80]/70 select-none text-right">
                      *#+=<br />@#%+<br />+=-*
                    </div>
                  </div>
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold theme-text-main">Terminal Shell</h3>
                      <span className="rounded-full border border-[#4ade80]/40 bg-[#4ade80]/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#4ade80]">
                        New
                      </span>
                    </div>
                    <p className="text-xs theme-text-muted mt-0.5">Phosphor green · Martian Mono · ASCII art</p>
                  </div>
                  {selectedTheme === 'terminal' && (
                    <div className="w-5 h-5 rounded-full bg-[#4ade80] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-[#060a07]" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  )}
                </div>
              </button>
            </div>
          </div>

          {/* User Profile Photo Upload Space */}
          <div className="mb-8 p-5 rounded-2xl border theme-border bg-white/[0.02] backdrop-blur-sm">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* Avatar Preview */}
              <div className="relative group w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-dashed border-indigo-500/40 bg-indigo-950/20 flex items-center justify-center flex-shrink-0 shadow-lg shadow-black/20">
                {personalInfo.avatar ? (
                  <>
                    <img 
                      src={personalInfo.avatar} 
                      alt="User Avatar Preview" 
                      className="w-full h-full object-cover" 
                    />
                    <div 
                      onClick={() => setPersonalInfo(prev => ({ ...prev, avatar: '' }))}
                      className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-red-400 cursor-pointer transition-opacity"
                      title={t('Remove photo')}
                    >
                      <Trash2 className="w-6 h-6 mb-1" />
                      <span className="text-[10px] font-semibold">{t('Remove')}</span>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center text-indigo-400/50">
                    <User className="w-10 h-10" />
                    <span className="text-[10px] font-medium text-slate-500 mt-1">{t('No Photo')}</span>
                  </div>
                )}
              </div>

              {/* Upload Drop Zone & Controls */}
              <div className="flex-1 w-full flex flex-col justify-center gap-2">
                <div>
                  <h3 className="text-sm font-bold theme-text-main flex items-center gap-2">
                    <Camera className="w-4 h-4 text-indigo-400" />
                    {t('Profile Photo / User Image')}
                  </h3>
                  <p className="text-xs theme-text-muted mt-0.5">
                    {t('Upload an image that will be featured prominently on your portfolio.')}
                  </p>
                </div>

                <div 
                  onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                      handleImageFile(e.dataTransfer.files[0]);
                    }
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className="cursor-pointer border-2 border-dashed border-white/10 hover:border-indigo-500/50 rounded-xl p-3 sm:p-4 text-center transition bg-white/[0.01] hover:bg-indigo-500/[0.03] group/drop"
                >
                  <input 
                    ref={fileInputRef}
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        handleImageFile(e.target.files[0]);
                      }
                    }}
                  />
                  <div className="flex items-center justify-center gap-2.5">
                    <Upload className="w-4 h-4 text-indigo-400 group-hover/drop:scale-110 transition-transform" />
                    <span className="text-xs font-semibold theme-text-main">
                      {personalInfo.avatar ? t('Choose another photo or drop file here') : t('Click to upload photo or drag & drop')}
                    </span>
                  </div>
                  <span className="text-[11px] theme-text-muted block mt-1">
                    {t('Supports PNG, JPG, WebP (Auto-optimized)')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
            <InputField label="Full Name" name="name" value={personalInfo.name} onChange={handleInputChange} />
            <InputField label="Email Address" name="email" value={personalInfo.email} type="email" onChange={handleInputChange} />
            
            <div className="flex flex-col gap-1 mb-4 col-span-1 md:col-span-2">
              <label className="text-sm font-medium theme-text-muted">{t('Job Title / Role')}</label>
              <input
                type="text"
                name="role"
                value={personalInfo.role}
                onChange={handleInputChange}
                className="theme-input outline-none border p-3 rounded-lg focus:ring-2 theme-ring-accent w-full text-lg font-semibold"
                placeholder={t("e.g. Web development")}
              />
              <button 
                type="button" 
                onClick={handleAutoFill}
                className="mt-2 text-xs font-semibold theme-text-accent flex items-center gap-1 w-fit px-3 py-1.5 rounded-md bg-indigo-500/10 hover:bg-indigo-500/20 transition-colors"
              >
                <Sparkles className="w-3 h-3" /> {t("Auto-generate Entire Portfolio with AI")}
              </button>
            </div>

            <InputField 
              label="Hero Phrase" 
              name="heroSubtitle" 
              value={personalInfo.heroSubtitle} 
              onChange={handleInputChange}
              onRegenerate={() => {
                const data = generateProfileData(personalInfo.role);
                setPersonalInfo(prev => ({ ...prev, heroSubtitle: data.heroSubtitle }));
              }}
            />
            <InputField 
              label="Tagline" 
              name="tagline" 
              value={personalInfo.tagline} 
              onChange={handleInputChange}
              onRegenerate={() => {
                const data = generateProfileData(personalInfo.role);
                setPersonalInfo(prev => ({ ...prev, tagline: data.tagline }));
              }}
            />
            
            <div className="col-span-1 md:col-span-2">
              <InputField 
                label="About Me" 
                name="about" 
                value={personalInfo.about} 
                as="textarea" 
                onChange={handleInputChange}
                onRegenerate={() => {
                  const data = generateProfileData(personalInfo.role);
                  setPersonalInfo(prev => ({ ...prev, about: data.about }));
                }}
              />
            </div>

            <InputField label="GitHub URL" name="github" value={personalInfo.github} onChange={handleInputChange} />
            <InputField label="LinkedIn URL" name="linkedin" value={personalInfo.linkedin} onChange={handleInputChange} />
            
            <div className="col-span-1 md:col-span-2">
              <div className="flex flex-col gap-1 mb-4 relative group">
                <label className="text-sm font-semibold theme-text-muted">{t('4-Digit Security PIN (Required to edit your portfolio)')}</label>
                <input 
                  type="password" 
                  name="pin"
                  maxLength={4}
                  value={personalInfo.pin || ''} 
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '').slice(0, 4);
                    setPersonalInfo(prev => ({ ...prev, pin: val }));
                  }}
                  placeholder="••••"
                  className="theme-input outline-none border p-3 rounded-lg focus:ring-2 theme-ring-accent w-full text-center tracking-[1.5em] text-lg font-bold"
                  required
                />
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4">
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-red-200 text-sm">{error}</p>
              </div>
            )}
            <button 
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 disabled:from-indigo-800 disabled:to-blue-800 disabled:opacity-50 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:scale-100 shadow-2xl shadow-indigo-500/30"
            >
              {isLoading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" /> {t('Generating...')}
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" /> {t('Generate Portfolio')}
                </>
              )}
            </button>
          </div>
          
        </div>
      </div>

      {/* Success Modal */}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-black/75">
          <div className="theme-card border border-indigo-500/30 p-8 rounded-2xl max-w-lg w-full mx-4 shadow-2xl relative animate-in fade-in zoom-in duration-200 text-center space-y-6 bg-slate-950/90">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 mb-2">
              <Sparkles className="w-8 h-8" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-white">{t('Portfolio Generated!')}</h2>
              <p className="text-sm theme-text-muted">
                {t('Your unique, shareable localhost link is ready. Use this link directly to view or share your portfolio.')}
              </p>
            </div>

            <div className="space-y-2 text-left">
              <label className="text-xs font-semibold theme-text-muted block mb-1">{t('Shareable Localhost URL')}</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  readOnly 
                  value={`${window.location.origin}/p/${createdSlug}`}
                  className="theme-input outline-none border p-3 rounded-xl w-full text-sm font-mono bg-black/40 text-slate-300"
                  onClick={(e) => e.target.select()}
                />
                <button 
                  onClick={handleCopyLink}
                  className="p-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold flex items-center justify-center transition"
                  title={t('Copy Link')}
                >
                  {isCopied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button 
                onClick={() => {
                  setIsSuccessModalOpen(false);
                  navigate(`/p/${createdSlug}`);
                }}
                className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-500/20"
              >
                {t('View Portfolio')} <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
