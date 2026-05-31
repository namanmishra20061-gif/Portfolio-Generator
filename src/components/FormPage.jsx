import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, AlertCircle, Loader, Copy, Check, ExternalLink } from 'lucide-react';
import AnimatedBackground from './AnimatedBackground';
import { templates, generateProfileData, ThemeStyles, InputField } from '../utils';
import { savePortfolio } from '../portfolioService';

const t = (str) => str;

export default function FormPage() {
  const navigate = useNavigate();
  const theme = 'dark';
  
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
    pin: ""
  });

  const [skills, setSkills] = useState(templates.web.skills);
  const [projects, setProjects] = useState(templates.web.projects);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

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
        theme: 'dark',
        pin: personalInfo.pin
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
      <ThemeStyles theme={theme} />
      <AnimatedBackground theme={theme} role={personalInfo.role || 'web'} />
      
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
