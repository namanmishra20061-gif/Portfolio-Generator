import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
   Code, ArrowLeft, ExternalLink, 
  Loader, Send, Edit, Plus, Trash2, Save, X, Lock
} from 'lucide-react';
import AnimatedBackground from './AnimatedBackground';
import EditorialMagazineTheme from './EditorialMagazineTheme';
import ModernBuilderTheme from './ModernBuilderTheme';
import MonolithLogicTheme from './MonolithLogicTheme';
import TerminalShellTheme from './TerminalShellTheme';
import { getIcon, getCategoryIcon, Github, Linkedin } from '../utils';
import { getPortfolioBySlug, updatePortfolio } from '../portfolioService';

const t = (str) => str;

export default function DynamicPortfolioView() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Edit Mode & Security PIN States
  const [isEditMode, setIsEditMode] = useState(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [editableSkills, setEditableSkills] = useState([]);
  const [editableProjects, setEditableProjects] = useState([]);
  const [editableExperience, setEditableExperience] = useState([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchPortfolioData = async () => {
      try {
        setLoading(true);
        setNotFound(false);
        const result = await getPortfolioBySlug(slug);
        
        if (result.notFound) {
          setNotFound(true);
          setData(null);
        } else {
          setData(result.data);
          setEditableSkills(result.data.skills || []);
          setEditableProjects(result.data.projects || []);
          setEditableExperience(result.data.experience || []);
        }
      } catch (error) {
        console.error('Error fetching portfolio:', error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolioData();
  }, [slug]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white font-sans">
        <div className="flex flex-col items-center gap-6">
          <Loader className="w-12 h-12 animate-spin text-indigo-500" />
          <p className="text-lg theme-text-muted">{t('Loading portfolio...')}</p>
        </div>
      </div>
    );
  }

  // 404 state
  if (notFound || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white font-sans p-6">
        <div className="text-center max-w-md theme-card border border-slate-800 p-8 rounded-2xl shadow-2xl">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 mb-6">
            <span className="text-2xl font-bold">{t('404')}</span>
          </div>
          <h2 className="text-3xl font-bold mb-4 text-white">{t('Portfolio Not Found')}</h2>
          <p className="text-slate-400 mb-8">{t("The portfolio you're looking for doesn't exist or has been removed.")}</p>
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold transition shadow-lg shadow-indigo-500/20"
          >
            <ArrowLeft className="w-5 h-5" /> {t('Create Your Own Portfolio')}
          </Link>
        </div>
      </div>
    );
  }

  const handleVerifyPin = () => {
    if (data && data.pin) {
      if (pinInput === data.pin) {
        setIsEditMode(true);
        setIsPinModalOpen(false);
        setPinError('');
      } else {
        setPinError(t('Incorrect PIN. Please try again.'));
      }
    } else {
      setIsEditMode(true);
      setIsPinModalOpen(false);
    }
  };

  const handleDiscardChanges = () => {
    if (data) {
      setEditableSkills(data.skills || []);
      setEditableProjects(data.projects || []);
      setEditableExperience(data.experience || []);
    }
  };

  const handleSaveChanges = async () => {
    setIsSaving(true);
    try {
      const updatedPortfolio = {
        personalInfo: data.personalInfo,
        skills: editableSkills,
        projects: editableProjects,
        experience: editableExperience,
        theme: data.theme || 'default'
      };
      
      const result = await updatePortfolio(slug, updatedPortfolio, data.pin);
      if (result.success) {
        setData(prev => ({
          ...prev,
          skills: editableSkills,
          projects: editableProjects,
          experience: editableExperience
        }));
      }
    } catch (err) {
      console.error('Error saving edits:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const hasChanges = JSON.stringify(editableSkills) !== JSON.stringify(data?.skills) || 
                     JSON.stringify(editableProjects) !== JSON.stringify(data?.projects) ||
                     JSON.stringify(editableExperience) !== JSON.stringify(data?.experience || []);

  const { personalInfo } = data;

  // ── Route to Editorial Magazine theme ──
  if (data.theme === 'editorial') {
    return (
      <EditorialMagazineTheme 
        data={data}
        isEditMode={isEditMode}
        setIsEditMode={setIsEditMode}
        isPinModalOpen={isPinModalOpen}
        setIsPinModalOpen={setIsPinModalOpen}
        pinInput={pinInput}
        setPinInput={setPinInput}
        pinError={pinError}
        setPinError={setPinError}
        editableSkills={editableSkills}
        setEditableSkills={setEditableSkills}
        editableProjects={editableProjects}
        setEditableProjects={setEditableProjects}
        isSaving={isSaving}
        handleVerifyPin={handleVerifyPin}
        handleDiscardChanges={handleDiscardChanges}
        handleSaveChanges={handleSaveChanges}
        hasChanges={hasChanges}
      />
    );
  }

  // ── Route to Modern Builder theme ──
  if (data.theme === 'modern_builder') {
    return (
      <ModernBuilderTheme
        data={data}
        isEditMode={isEditMode}
        setIsEditMode={setIsEditMode}
        isPinModalOpen={isPinModalOpen}
        setIsPinModalOpen={setIsPinModalOpen}
        pinInput={pinInput}
        setPinInput={setPinInput}
        pinError={pinError}
        setPinError={setPinError}
        editableSkills={editableSkills}
        setEditableSkills={setEditableSkills}
        editableProjects={editableProjects}
        setEditableProjects={setEditableProjects}
        isSaving={isSaving}
        handleVerifyPin={handleVerifyPin}
        handleDiscardChanges={handleDiscardChanges}
        handleSaveChanges={handleSaveChanges}
        hasChanges={hasChanges}
      />
    );
  }

  // ── Route to Monolith Logic theme ──
  if (data.theme === 'monolith') {
    return (
      <MonolithLogicTheme
        data={data}
        isEditMode={isEditMode}
        setIsEditMode={setIsEditMode}
        isPinModalOpen={isPinModalOpen}
        setIsPinModalOpen={setIsPinModalOpen}
        pinInput={pinInput}
        setPinInput={setPinInput}
        pinError={pinError}
        setPinError={setPinError}
        editableSkills={editableSkills}
        setEditableSkills={setEditableSkills}
        editableProjects={editableProjects}
        setEditableProjects={setEditableProjects}
        editableExperience={editableExperience}
        setEditableExperience={setEditableExperience}
        isSaving={isSaving}
        handleVerifyPin={handleVerifyPin}
        handleDiscardChanges={handleDiscardChanges}
        handleSaveChanges={handleSaveChanges}
        hasChanges={hasChanges}
      />
    );
  }

  // ── Route to Terminal Shell theme ──
  if (data.theme === 'terminal') {
    return (
      <TerminalShellTheme
        data={data}
        isEditMode={isEditMode}
        setIsEditMode={setIsEditMode}
        isPinModalOpen={isPinModalOpen}
        setIsPinModalOpen={setIsPinModalOpen}
        pinInput={pinInput}
        setPinInput={setPinInput}
        pinError={pinError}
        setPinError={setPinError}
        editableSkills={editableSkills}
        setEditableSkills={setEditableSkills}
        editableProjects={editableProjects}
        setEditableProjects={setEditableProjects}
        isSaving={isSaving}
        handleVerifyPin={handleVerifyPin}
        handleDiscardChanges={handleDiscardChanges}
        handleSaveChanges={handleSaveChanges}
        hasChanges={hasChanges}
      />
    );
  }

  return (
    <div className="relative min-h-screen font-sans selection:bg-indigo-500/30">
      <AnimatedBackground role={personalInfo.role || 'web'} />
      
      <div className="relative z-10 w-full">
        {/* Navbar */}
        <nav className="fixed top-0 w-full backdrop-blur-md border-b theme-border bg-black/40 z-40">
          <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
            <a href="#" className="flex items-center gap-3 group">
              {personalInfo.avatar && (
                <img 
                  src={personalInfo.avatar} 
                  alt={personalInfo.name} 
                  className="w-10 h-10 rounded-full object-cover border-2 border-indigo-500/40 group-hover:border-indigo-400 transition shadow-md"
                />
              )}
              <span className="font-bold text-base tracking-tight theme-text-main group-hover:theme-text-accent transition">
                {personalInfo.name}
              </span>
            </a>

            <div className="flex items-center gap-6 sm:gap-8 ml-auto">
              <div className="hidden lg:flex items-center gap-8 text-sm font-medium theme-text-muted">
                <a href="#about" className="hover:theme-text-main transition">{t('About')}</a>
                <a href="#skills" className="hover:theme-text-main transition">{t('Skills')}</a>
                <a href="#projects" className="hover:theme-text-main transition">{t('Projects')}</a>
                <a href="#contact" className="hover:theme-text-main transition">{t('Contact')}</a>
              </div>
              <div className="flex items-center gap-3">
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
                  className={`p-2 px-3 flex items-center gap-2 rounded-lg transition text-xs font-bold ${
                    isEditMode 
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                      : 'theme-card border theme-border theme-text-main hover:bg-white/10'
                  }`}
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>{isEditMode ? t('Viewing') : t('Edit')}</span>
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="max-w-5xl w-full flex flex-col-reverse md:flex-row items-center justify-between gap-10 lg:gap-16">
            <div className="space-y-4 flex-1">
              <div className="theme-text-accent font-mono text-sm sm:text-lg mb-2">{t('Hi, my name is')}</div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight theme-text-main leading-tight">
                {personalInfo.name}.
              </h1>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight theme-text-muted opacity-80 leading-tight">
                {personalInfo.heroSubtitle}
              </h2>
              <p className="text-lg md:text-xl theme-text-muted max-w-xl font-light pt-2">
                {personalInfo.tagline}
              </p>
              
              <div className="pt-10 flex flex-wrap items-center gap-4">
                <a href="#projects" className="theme-bg-accent text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition shadow-xl shadow-indigo-500/20">
                  <Code className="w-5 h-5" /> {t('Check out my work')}
                </a>
                {personalInfo.github && (
                  <a href={personalInfo.github} target="_blank" rel="noreferrer" className="p-4 rounded-xl theme-card border theme-border hover:bg-white/10 transition theme-text-main flex items-center gap-3 font-semibold px-8 shadow-xl shadow-black/20">
                    <Github className="w-5 h-5" /> {t('GitHub')}
                  </a>
                )}
                {personalInfo.linkedin && (
                  <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="p-4 rounded-xl theme-card border theme-border hover:bg-white/10 transition theme-text-main flex items-center gap-3 font-semibold px-8 shadow-xl shadow-black/20">
                    <Linkedin className="w-5 h-5" /> {t('LinkedIn')}
                  </a>
                )}
              </div>
            </div>

            {personalInfo.avatar && (
              <div className="relative flex-shrink-0 group">
                <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur-xl opacity-40 group-hover:opacity-75 transition duration-500"></div>
                <div className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl bg-slate-900">
                  <img 
                    src={personalInfo.avatar} 
                    alt={personalInfo.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6 relative z-10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
            <div className={personalInfo.avatar ? "lg:col-span-2 space-y-8" : "lg:col-span-3 space-y-8"}>
              <div className="flex items-center gap-4 mb-4">
                <h2 className="text-3xl font-bold theme-text-main flex items-center gap-3">
                  <span className="theme-text-accent font-mono text-xl">{t('01.')}</span> {t('About Me')}
                </h2>
                <div className="h-px bg-white/10 flex-grow"></div>
              </div>
              
              <div className="space-y-4 theme-text-muted leading-relaxed text-lg max-w-2xl">
                <p>{personalInfo.about}</p>
                {personalInfo.aboutSecondary && <p>{personalInfo.aboutSecondary}</p>}
              </div>
            </div>

            {personalInfo.avatar && (
              <div className="lg:col-span-1 flex justify-center">
                <div className="relative group w-56 h-56 sm:w-64 sm:h-64">
                  <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-60 transition duration-500"></div>
                  <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 theme-border shadow-2xl bg-slate-900">
                    <img 
                      src={personalInfo.avatar} 
                      alt={personalInfo.name} 
                      className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-6 relative z-10 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <h2 className="text-3xl font-bold theme-text-main flex items-center gap-3">
                <span className="theme-text-accent font-mono text-xl">{t('02.')}</span> {t('Technical Arsenal')}
              </h2>
              <div className="h-px bg-white/10 w-64"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {editableSkills.map((skillGroup, idx) => (
                <div key={idx} className="theme-card border theme-border p-6 rounded-2xl hover:border-[var(--accent-main)] transition-all duration-300 group relative">
                  {isEditMode && (
                    <button 
                      onClick={() => {
                        setEditableSkills(editableSkills.filter((_, groupIdx) => groupIdx !== idx));
                      }}
                      className="absolute top-4 right-4 text-red-400 hover:text-red-300 p-1 rounded hover:bg-white/5 transition"
                      title={t("Delete Category")}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <div className="flex flex-col items-center text-center gap-4 mb-6">
                    <div className="p-3 rounded-lg theme-input theme-text-accent group-hover:bg-[var(--accent-main)] group-hover:text-white transition">
                      {getIcon(skillGroup.icon)}
                    </div>
                    {isEditMode ? (
                      <input 
                        type="text" 
                        value={skillGroup.category} 
                        onChange={(e) => {
                          const categoryName = e.target.value;
                          const detectedIcon = getCategoryIcon(categoryName);
                          const newSkills = editableSkills.map((group, groupIdx) => 
                            groupIdx === idx 
                              ? { ...group, category: categoryName, icon: detectedIcon } 
                              : group
                          );
                          setEditableSkills(newSkills);
                        }}
                        className="theme-input text-center text-base font-bold bg-transparent border-b border-white/20 outline-none w-full py-1 focus:border-[var(--accent-main)]"
                      />
                    ) : (
                      <h3 className="text-xl font-bold theme-text-main">{skillGroup.category}</h3>
                    )}
                  </div>
                  <ul className="space-y-3">
                    {skillGroup.items.map((item, i) => (
                      <li key={i} className={`flex items-center gap-3 text-sm theme-text-muted ${isEditMode ? 'justify-between bg-white/5 p-2 rounded-lg group/item' : ''}`}>
                        <span className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full theme-bg-accent"></div>
                          {item}
                        </span>
                        {isEditMode && (
                          <button 
                            onClick={() => {
                              const newSkills = editableSkills.map((group, groupIdx) => 
                                groupIdx === idx 
                                  ? { ...group, items: group.items.filter((_, itemIdx) => itemIdx !== i) } 
                                  : group
                              );
                              setEditableSkills(newSkills);
                            }}
                            className="text-red-400 hover:text-red-300 p-1 opacity-0 group-hover/item:opacity-100 transition-opacity"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                  {isEditMode && (
                    <div className="flex gap-2 mt-4">
                      <input 
                        type="text" 
                        placeholder={t("Add skill...")}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && e.target.value.trim()) {
                            const newSkills = editableSkills.map((group, groupIdx) => 
                              groupIdx === idx 
                                ? { ...group, items: [...group.items, e.target.value.trim()] } 
                                : group
                            );
                            setEditableSkills(newSkills);
                            e.target.value = '';
                          }
                        }}
                        className="theme-input text-xs px-3 py-1.5 rounded-lg w-full outline-none focus:ring-1 theme-ring-accent"
                      />
                    </div>
                  )}
                </div>
              ))}
              
              {isEditMode && (
                <button 
                  onClick={() => {
                    setEditableSkills([
                      ...editableSkills, 
                      { category: t("New Category"), icon: "Zap", items: [] }
                    ]);
                  }} 
                  className="theme-card border border-dashed border-white/20 p-6 rounded-2xl flex flex-col items-center justify-center gap-3 hover:border-[var(--accent-main)] hover:text-[var(--accent-main)] transition cursor-pointer min-h-[200px]"
                >
                  <Plus className="w-8 h-8" />
                  <span className="font-bold text-sm">{t("Add Category")}</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6 max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-20">
            <h2 className="text-3xl font-bold theme-text-main flex items-center gap-3">
              <span className="theme-text-accent font-mono text-xl">{t('03.')}</span> {t("Some Things I've Built")}
            </h2>
            <div className="h-px bg-white/10 w-96"></div>
          </div>

          <div className="space-y-40">
            {editableProjects.map((proj, idx) => (
              <div key={idx} className={`relative flex flex-col items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                {isEditMode ? (
                  <div className="theme-card border theme-border p-6 rounded-2xl shadow-2xl backdrop-blur-xl relative z-10 w-full lg:w-4/5 mx-auto space-y-4">
                    <div className="flex justify-between items-center border-b theme-border pb-3">
                      <h4 className="text-sm font-mono theme-text-accent">{t('Edit Project')}</h4>
                      <button 
                        onClick={() => {
                          setEditableProjects(editableProjects.filter((_, i) => i !== idx));
                        }} 
                        className="text-red-400 hover:text-red-300 p-1.5 hover:bg-white/5 rounded-lg transition"
                        title={t('Delete Project')}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold theme-text-muted">{t('Project Title')}</label>
                        <input 
                          type="text" 
                          value={proj.title} 
                          onChange={(e) => {
                            const newProj = editableProjects.map((p, i) => 
                              i === idx ? { ...p, title: e.target.value } : p
                            );
                            setEditableProjects(newProj);
                          }}
                          className="theme-input outline-none border p-2.5 rounded-lg w-full text-base font-bold"
                        />
                      </div>
                      
                      <div className="space-y-1">
                        <label className="text-xs font-semibold theme-text-muted">{t('Description')}</label>
                        <textarea 
                          rows={3}
                          value={proj.description} 
                          onChange={(e) => {
                            const newProj = editableProjects.map((p, i) => 
                              i === idx ? { ...p, description: e.target.value } : p
                            );
                            setEditableProjects(newProj);
                          }}
                          className="theme-input outline-none border p-2.5 rounded-lg w-full text-sm resize-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold theme-text-muted">{t('Tech Stack (Comma-separated)')}</label>
                        <input 
                          type="text" 
                          value={proj.tech ? proj.tech.join(', ') : ''} 
                          onChange={(e) => {
                            const newProj = editableProjects.map((p, i) => 
                              i === idx ? { ...p, tech: e.target.value.split(',').map(s => s.trim()) } : p
                            );
                            setEditableProjects(newProj);
                          }}
                          className="theme-input outline-none border p-2.5 rounded-lg w-full text-xs font-mono"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-xs font-semibold theme-text-muted">{t('Live Link')}</label>
                          <input 
                            type="text" 
                            value={proj.live || ''} 
                            onChange={(e) => {
                              const newProj = editableProjects.map((p, i) => 
                                i === idx ? { ...p, live: e.target.value } : p
                              );
                              setEditableProjects(newProj);
                            }}
                            className="theme-input outline-none border p-2.5 rounded-lg w-full text-xs"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-semibold theme-text-muted">{t('GitHub Link')}</label>
                          <input 
                            type="text" 
                            value={proj.github || ''} 
                            onChange={(e) => {
                              const newProj = editableProjects.map((p, i) => 
                                i === idx ? { ...p, github: e.target.value } : p
                              );
                              setEditableProjects(newProj);
                            }}
                            className="theme-input outline-none border p-2.5 rounded-lg w-full text-xs"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="w-full lg:w-3/5 aspect-[16/10] rounded-xl overflow-hidden relative group shadow-2xl">
                       <div className={`absolute inset-0 bg-gradient-to-br ${proj.color || 'from-indigo-600 to-blue-700'} opacity-30 group-hover:opacity-10 transition-opacity duration-500`}></div>
                       <div className="w-full h-full bg-[#111827] flex items-center justify-center p-12">
                          <Code className="w-32 h-32 text-white/5 opacity-40 group-hover:scale-110 transition duration-700" />
                       </div>
                    </div>

                    <div className={`w-full lg:w-1/2 mt-8 lg:mt-0 lg:absolute ${idx % 2 === 1 ? 'lg:left-0 lg:text-left' : 'lg:right-0 lg:text-right'} z-20 space-y-4 pointer-events-none`}>
                      <div className="pointer-events-auto">
                        <div className="text-sm font-mono theme-text-accent mb-1 px-4">{t('Featured Project')}</div>
                        <h3 className="text-3xl font-extrabold theme-text-main mb-6 px-4">{proj.title}</h3>
                        
                        <div className="theme-card border theme-border p-6 rounded-xl shadow-2xl backdrop-blur-xl relative z-10 bg-opacity-95">
                          <p className="theme-text-muted text-lg leading-relaxed">{proj.description}</p>
                        </div>

                        <div className={`flex flex-wrap gap-x-4 gap-y-2 pt-6 px-4 ${idx % 2 === 1 ? 'justify-start' : 'justify-end'}`}>
                           {proj.tech.map((t, i) => (
                             <span key={i} className="text-sm font-mono theme-text-muted opacity-80">
                               {t}
                             </span>
                           ))}
                        </div>

                        <div className={`flex flex-wrap gap-4 pt-6 px-4 ${idx % 2 === 1 ? 'justify-start' : 'justify-end'}`}>
                          {proj.live && proj.live !== '#' && (
                            <a href={proj.live} target="_blank" rel="noreferrer" className="pointer-events-auto flex items-center gap-2 text-sm font-semibold theme-text-accent hover:opacity-75 transition">
                              {t('Live')} <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                          {proj.github && proj.github !== '#' && (
                            <a href={proj.github} target="_blank" rel="noreferrer" className="pointer-events-auto flex items-center gap-2 text-sm font-semibold theme-text-accent hover:opacity-75 transition">
                              {t('GitHub')} <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>

          {isEditMode && (
            <div className="pt-16 text-center">
              <button 
                onClick={() => {
                  setEditableProjects([
                    ...editableProjects,
                    {
                      title: t("New Project"),
                      description: t("Project description goes here."),
                      tech: ["React", "CSS"],
                      live: "#",
                      github: "#",
                      color: "from-indigo-600 to-blue-700"
                    }
                  ]);
                }} 
                className="inline-flex items-center gap-2 bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/30 theme-text-main px-8 py-4 rounded-xl font-bold transition cursor-pointer"
              >
                <Plus className="w-5 h-5" /> {t("Add New Project")}
              </button>
            </div>
          )}
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 relative z-10 border-t border-white/5">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-4">
              <h2 className="text-xl font-mono theme-text-accent">{t("04. What's Next?")}</h2>
              <h3 className="text-5xl font-black theme-text-main">{t('Get In Touch')}</h3>
              <p className="text-lg theme-text-muted max-w-xl mx-auto leading-relaxed">
                {t("Although I'm not currently looking for any new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!")}
              </p>
            </div>

            <div className="theme-card border theme-border p-8 rounded-2xl shadow-2xl backdrop-blur-xl text-left max-w-2xl mx-auto">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold theme-text-muted">{t('Name')}</label>
                    <input 
                      type="text" 
                      defaultValue={personalInfo.name}
                      placeholder={t("John Doe")} 
                      className="w-full theme-input border theme-border px-4 py-3 rounded-xl focus:ring-2 theme-ring-accent outline-none transition"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold theme-text-muted">{t('Email')}</label>
                    <input 
                      type="email" 
                      defaultValue={personalInfo.email}
                      placeholder={t("john@example.com")} 
                      className="w-full theme-input border theme-border px-4 py-3 rounded-xl focus:ring-2 theme-ring-accent outline-none transition"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold theme-text-muted">{t('Message')}</label>
                  <textarea 
                    rows={5} 
                    placeholder={t("Your message here...")} 
                    className="w-full theme-input border theme-border px-4 py-3 rounded-xl focus:ring-2 theme-ring-accent outline-none transition resize-none"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full theme-bg-accent text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition shadow-lg shadow-indigo-500/20"
                >
                  {t('Send Message')} <Send className="w-4 h-4 ml-1" />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-white/5 text-center theme-text-muted text-sm">
          <p className="theme-text-muted text-sm">&copy; {new Date().getFullYear()} {personalInfo.name}. {t('Crafted with care.')}</p>
        </footer>
      </div>

      {/* PIN Verification Modal */}
      {isPinModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-black/60">
          <div className="theme-card border theme-border p-8 rounded-2xl max-w-sm w-full mx-4 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setIsPinModalOpen(false)} 
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/10 theme-text-muted transition"
            >
              <X className="w-4 h-4" />
            </button>
            
            <div className="text-center space-y-4 mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold theme-text-main">{t('Security Verification')}</h3>
              <p className="text-xs theme-text-muted leading-relaxed">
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
                className="theme-input outline-none border p-3 rounded-lg focus:ring-2 theme-ring-accent w-full text-center tracking-[1.5em] text-lg font-bold"
                autoFocus
              />
              
              {pinError && (
                <p className="text-xs text-red-400 text-center font-medium">{pinError}</p>
              )}

              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => setIsPinModalOpen(false)} 
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 theme-text-muted text-sm font-semibold transition"
                >
                  {t('Cancel')}
                </button>
                <button 
                  onClick={handleVerifyPin}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition shadow-lg shadow-indigo-500/20"
                >
                  {t('Verify')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Save Action Bar */}
      {isEditMode && hasChanges && (
        <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4">
          <div className="theme-card border border-indigo-500/40 p-4 rounded-2xl shadow-2xl flex items-center justify-between gap-6 backdrop-blur-xl bg-black/70 max-w-lg w-full animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="flex flex-col text-left">
              <span className="text-sm font-bold text-white">{t("Unsaved Changes")}</span>
              <span className="text-xs theme-text-muted">{t("You have modified your skills or projects.")}</span>
            </div>
            
            <div className="flex items-center gap-2.5">
              <button 
                onClick={handleDiscardChanges} 
                disabled={isSaving}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold transition disabled:opacity-50"
              >
                {t("Discard")}
              </button>
              
              <button 
                onClick={handleSaveChanges} 
                disabled={isSaving}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-2 transition disabled:opacity-50 shadow-lg shadow-indigo-500/20"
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
