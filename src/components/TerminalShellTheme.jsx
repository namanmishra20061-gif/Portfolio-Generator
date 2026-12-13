import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Edit, ExternalLink, Loader, Lock, Plus, Trash2, X } from 'lucide-react';
import { getCategoryIcon } from '../utils';
import { HARE_ART } from './terminal/hareArtData';
import AsciiArtCanvas from './terminal/AsciiArtCanvas';
import {
  rasterizeImageToArt,
  rasterizeTextToArt,
} from './terminal/artRasterizer';
import './terminal/terminalTheme.css';

const t = (str) => str;

function CopyIcon({ done }) {
  return done ? (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        d="M3 8.5l3.2 3L13 4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        d="M5 5V2.5h8.5V11H11M2.5 5h8.5v8.5H2.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

function slugCommand(title) {
  return (title || 'project')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 28);
}

function shortNodeName(str, fallback) {
  const clean = (str || fallback)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 12);
  return clean || fallback;
}

export default function TerminalShellTheme({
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
  hasChanges = false,
}) {
  const [activeTab, setActiveTab] = useState('whoami');
  const [copiedId, setCopiedId] = useState('');
  const [artMode, setArtMode] = useState('auto'); // 'auto' | 'portrait' | 'hare'
  const [portraitArt, setPortraitArt] = useState(null);
  const [contactMsg, setContactMsg] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

  // Interactive Typing Session state
  const syncRef = useRef(null);
  const [typedCmd1, setTypedCmd1] = useState('');
  const [showTracking, setShowTracking] = useState(false);
  const [typedCmd2, setTypedCmd2] = useState('');
  const [hostStates, setHostStates] = useState(['idle', 'idle', 'idle']); // 'idle' | 'busy' | 'on'
  const [sessionDone, setSessionDone] = useState(false);

  const personalInfo = data?.personalInfo || {};
  const currentSkills = useMemo(
    () => (editableSkills && editableSkills.length > 0 ? editableSkills : data?.skills || []),
    [editableSkills, data?.skills]
  );
  const currentProjects = useMemo(
    () => (editableProjects && editableProjects.length > 0 ? editableProjects : data?.projects || []),
    [editableProjects, data?.projects]
  );

  const firstName = (personalInfo.name || 'dev').split(' ')[0];
  const handle = firstName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'dev';
  const year = new Date().getFullYear();

  const totalSkillsCount = currentSkills.reduce(
    (sum, g) => sum + ((g.items && g.items.length) || 0),
    0
  );

  const shortRoleWord = useMemo(() => {
    const firstWord = (personalInfo.role || 'ENG')
      .trim()
      .split(/[\s/&,-]+/)[0]
      .toUpperCase();
    return firstWord.slice(0, 10) || 'DEV';
  }, [personalInfo.role]);

  // Build glyph character stream from user's own stack & info
  const dotSource = useMemo(() => {
    const skillTokens = currentSkills
      .flatMap((g) => g.items || [])
      .join(' ');
    const base = `export USER="${personalInfo.name || 'Engineer'}" export ROLE="${
      personalInfo.role || 'Full-Stack'
    }" alias stack="${skillTokens || 'react node typescript'}" git commit -m "ship" ssh -i ~/.ssh/id_ed25519 `;
    return base;
  }, [personalInfo.name, personalInfo.role, currentSkills]);

  // Rasterize uploaded avatar into ASCII luminance grid when available
  useEffect(() => {
    let active = true;
    if (!personalInfo.avatar) {
      setPortraitArt(null);
      return;
    }
    rasterizeImageToArt(personalInfo.avatar, 120, 96)
      .then((grid) => {
        if (active) setPortraitArt(grid);
      })
      .catch(() => {
        if (active) setPortraitArt(null);
      });
    return () => {
      active = false;
    };
  }, [personalInfo.avatar]);

  // Rasterize user's first name for the giant footer glyph mark
  const footerMarkArt = useMemo(() => {
    if (typeof document === 'undefined') return null;
    return rasterizeTextToArt(firstName, 220, 34);
  }, [firstName]);

  const effectiveHeroArt = useMemo(() => {
    if (artMode === 'hare') return HARE_ART;
    if (artMode === 'portrait' && portraitArt) return portraitArt;
    return portraitArt || HARE_ART;
  }, [artMode, portraitArt]);

  // Top 3 domains for the interactive terminal session & ASCII host topology map
  const topNodes = useMemo(() => {
    const defaults = [
      { name: 'frontend', count: 4 },
      { name: 'backend', count: 4 },
      { name: 'infra', count: 3 },
    ];
    return [0, 1, 2].map((i) => {
      const grp = currentSkills[i];
      if (!grp) return defaults[i];
      return {
        name: shortNodeName(grp.category, defaults[i].name),
        count: (grp.items && grp.items.length) || defaults[i].count,
      };
    });
  }, [currentSkills]);

  const cmd1Full = `${handle} skills --track ${topNodes.map((n) => n.name).join(' ')}`;
  const cmd2Full = `${handle} deploy --hosts ${topNodes.map((n) => n.name).join(' ')}`;

  // Intersection-triggered typing session animation matching page.js
  useEffect(() => {
    const el = syncRef.current;
    if (!el) return;

    const still =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (still || !('IntersectionObserver' in window)) {
      setTypedCmd1(cmd1Full);
      setShowTracking(true);
      setTypedCmd2(cmd2Full);
      setHostStates(['on', 'on', 'on']);
      setSessionDone(true);
      return;
    }

    let cancelled = false;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    const run = async () => {
      setTypedCmd1('');
      setShowTracking(false);
      setTypedCmd2('');
      setHostStates(['idle', 'idle', 'idle']);
      setSessionDone(false);

      for (let i = 1; i <= cmd1Full.length; i++) {
        if (cancelled) return;
        setTypedCmd1(cmd1Full.slice(0, i));
        await wait(24);
      }
      await wait(240);
      if (cancelled) return;
      setShowTracking(true);
      await wait(260);

      for (let i = 1; i <= cmd2Full.length; i++) {
        if (cancelled) return;
        setTypedCmd2(cmd2Full.slice(0, i));
        await wait(24);
      }
      if (cancelled) return;
      setHostStates(['busy', 'busy', 'busy']);
      await wait(650);

      for (let idx = 0; idx < 3; idx++) {
        if (cancelled) return;
        setHostStates((prev) => prev.map((st, i) => (i <= idx ? 'on' : st)));
        await wait(400);
      }
      if (!cancelled) setSessionDone(true);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [cmd1Full, cmd2Full]);

  if (!data) return null;

  const handleCopy = async (id, text) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(''), 1400);
    } catch {
      // ignore clipboard errors
    }
  };

  const tabItems = [
    {
      id: 'whoami',
      label: 'whoami',
      cmd: `echo "${personalInfo.name} — ${personalInfo.role}"`,
      copyValue: `${personalInfo.name} — ${personalInfo.role}`,
    },
    {
      id: 'email',
      label: 'email',
      cmd: `ssh-contact ${personalInfo.email || 'hello@example.com'}`,
      copyValue: personalInfo.email || '',
    },
    {
      id: 'git',
      label: 'git',
      cmd: `git clone ${personalInfo.github || 'https://github.com'}`,
      copyValue: personalInfo.github || '',
    },
  ];

  const handleTabKeyDown = (e, idx) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!dir) return;
    const next = tabItems[(idx + dir + tabItems.length) % tabItems.length];
    setActiveTab(next.id);
  };

  const handleToggleEdit = () => {
    if (isEditMode) {
      setIsEditMode(false);
    } else {
      setPinInput('');
      setPinError('');
      setIsPinModalOpen(true);
    }
  };

  const padNode = (name) => (name || '').padEnd(14, ' ').slice(0, 14);
  const allOn = hostStates.some((s) => s === 'on');
  const anyBusy = hostStates.some((s) => s === 'busy');

  return (
    <div className="term-root">
      <style>{`
        html, body {
          background: oklch(12.5% 0.012 150) !important;
          overflow-x: clip !important;
        }
      `}</style>
      {/* ── Tmux-style Status Line Navigation ── */}
      <header className="term-status">
        <nav className="term-status__in" aria-label="Sections">
          <a className="term-status__session" href="#top">
            {handle}
          </a>
          <a className="term-status__win" href="#about">
            <span aria-hidden="true">1</span> about
          </a>
          <a className="term-status__win" href="#sync">
            <span aria-hidden="true">2</span> stack
          </a>
          <a className="term-status__win" href="#projects">
            <span aria-hidden="true">3</span> works
          </a>
          <a className="term-status__win" href="#diff">
            <span aria-hidden="true">4</span> diff
          </a>
          <a className="term-status__win" href="#contact">
            <span aria-hidden="true">5</span> contact
          </a>
          <span className="term-status__fill" aria-hidden="true" />
          <span className="term-status__meta">{shortRoleWord}</span>
          {personalInfo.github && (
            <a
              className="term-status__src"
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
            >
              source
            </a>
          )}
          <button
            type="button"
            onClick={handleToggleEdit}
            className="term-status__btn term-status__src"
            style={
              isEditMode
                ? { background: 'var(--color-accent)', color: 'var(--color-accent-ink)', fontWeight: 700 }
                : undefined
            }
          >
            <Edit className="w-3.5 h-3.5 mr-1.5" />
            {isEditMode ? 'viewing' : 'edit'}
          </button>
        </nav>
      </header>

      <main id="main">
        {/* ── Hero Section ── */}
        <section className="term-hero" id="top" aria-labelledby="term-hero-title">
          <div className="container term-hero__grid">
            <div className="term-hero__text">
              <h1 id="term-hero-title">
                {personalInfo.heroSubtitle || `${personalInfo.name}.`}
              </h1>
              <p className="lead">{personalInfo.tagline}</p>

              {/* Tabbed Terminal Command Box */}
              <div className="term-get">
                <div className="term-get__tabs" role="tablist" aria-label="Quick commands">
                  {tabItems.map((tab, idx) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      tabIndex={activeTab === tab.id ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                {tabItems.map((tab) => (
                  <div
                    key={tab.id}
                    className="term-get__line"
                    role="tabpanel"
                    hidden={activeTab !== tab.id}
                  >
                    <code>
                      <span className="p" aria-hidden="true">
                        ${' '}
                      </span>
                      {tab.cmd}
                    </code>
                    <button
                      type="button"
                      className={`term-copy ${copiedId === tab.id ? 'is-done' : ''}`}
                      onClick={() => handleCopy(tab.id, tab.copyValue)}
                      disabled={!tab.copyValue}
                      aria-label={`Copy ${tab.label}`}
                    >
                      <CopyIcon done={copiedId === tab.id} />
                    </button>
                  </div>
                ))}
              </div>

              <p className="term-hero__meta">
                {personalInfo.name} <span aria-hidden="true">/</span> {personalInfo.role}{' '}
                <span aria-hidden="true">/</span> available for work
              </p>
            </div>

            {/* Generative ASCII Glyph Art Canvas */}
            <div className="term-hare">
              <AsciiArtCanvas
                artData={effectiveHeroArt}
                align="end"
                dotSource={dotSource}
              />
              {portraitArt && (
                <button
                  type="button"
                  className="term-art__toggle"
                  onClick={() =>
                    setArtMode((prev) =>
                      prev === 'hare' ? 'portrait' : 'hare'
                    )
                  }
                >
                  src: {effectiveHeroArt === portraitArt ? 'avatar.glyphs' : 'hare.glyphs'} [switch]
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ── About / Metrics Figures Section ── */}
        <section className="term-figs" id="about" aria-labelledby="term-figs-title">
          <div className="container">
            <div className="term-head">
              <h2 id="term-figs-title">About {firstName}.</h2>
              <p className="lead">{personalInfo.about}</p>
            </div>
            <dl className="term-figs__row">
              <div>
                <dt>
                  <span aria-hidden="true"># </span>projects shipped
                </dt>
                <dd className="term-figure">{currentProjects.length}</dd>
              </div>
              <div>
                <dt>
                  <span aria-hidden="true"># </span>domains
                </dt>
                <dd className="term-figure">{currentSkills.length}</dd>
              </div>
              <div>
                <dt>
                  <span aria-hidden="true"># </span>skills
                </dt>
                <dd className="term-figure">{totalSkillsCount}</dd>
              </div>
              <div>
                <dt>
                  <span aria-hidden="true"># </span>focus
                </dt>
                <dd className="term-figure term-figure--word">{shortRoleWord}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* ── Interactive Typing Session + Host Map ── */}
        <section
          ref={syncRef}
          className={`term-sync ${sessionDone ? 'is-done' : ''}`}
          id="sync"
          aria-labelledby="term-sync-title"
        >
          <div className="container">
            <div className="term-head">
              <h2 id="term-sync-title">One stack, every layer.</h2>
              <p className="lead">
                {personalInfo.aboutSecondary ||
                  'Every component wired directly from interface to infrastructure. Zero middlemen.'}
              </p>
            </div>
            <div className="term-sync__grid">
              <div className="term-session" aria-label="Interactive terminal session">
                <pre className="term-session__out">
                  <span className="ln">
                    <span className="p">~ $</span> <b>{typedCmd1}</b>
                  </span>
                  {'\n'}
                  {showTracking && (
                    <>
                      <span className="ln m">
                        tracking {currentSkills.length} domains ({totalSkillsCount} tools)
                      </span>
                      {'\n\n'}
                    </>
                  )}
                  {typedCmd2 && (
                    <>
                      <span className="ln">
                        <span className="p">~ $</span> <b>{typedCmd2}</b>
                      </span>
                      {'\n'}
                    </>
                  )}
                  {topNodes.map((node, i) =>
                    hostStates[i] === 'on' ? (
                      <React.Fragment key={i}>
                        <span className="ln">
                          {node.name.padEnd(12, ' ')} ssh   {String(node.count).padStart(2, ' ')} tools   <i>done</i>
                        </span>
                        {'\n'}
                      </React.Fragment>
                    ) : null
                  )}
                  {'\n'}
                  <span className="ln">
                    <span className="p">~ $</span> <span className="term-caret" />
                  </span>
                </pre>
              </div>

              <div className="term-map" aria-hidden="true">
                <pre className="term-map__out">
                  {'                 '}
                  <span data-node="0" className={hostStates[0] === 'on' ? 'is-on' : ''}>
                    +----------------+
                  </span>
                  {'\n         '}
                  <span
                    data-path="0"
                    className={
                      hostStates[0] === 'on'
                        ? 'is-on'
                        : hostStates[0] === 'busy'
                        ? 'is-busy'
                        : ''
                    }
                  >
                    +--ssh--
                  </span>
                  <span data-node="0" className={hostStates[0] === 'on' ? 'is-on' : ''}>
                    | {padNode(topNodes[0].name)} |
                  </span>
                  {'\n         '}
                  <span
                    data-path="0"
                    className={
                      hostStates[0] === 'on'
                        ? 'is-on'
                        : hostStates[0] === 'busy'
                        ? 'is-busy'
                        : ''
                    }
                  >
                    |
                  </span>
                  {'       '}
                  <span data-node="0" className={hostStates[0] === 'on' ? 'is-on' : ''}>
                    +----------------+
                  </span>
                  {'\n'}
                  <span className="term-map__home">+------+</span>{' '}
                  <span
                    data-path="0"
                    className={
                      hostStates[0] === 'on'
                        ? 'is-on'
                        : hostStates[0] === 'busy'
                        ? 'is-busy'
                        : ''
                    }
                  >
                    |
                  </span>
                  {'       '}
                  <span data-node="1" className={hostStates[1] === 'on' ? 'is-on' : ''}>
                    +----------------+
                  </span>
                  {'\n'}
                  <span className="term-map__home">|{handle.slice(0, 6).padEnd(6, ' ')}|</span>
                  <span
                    data-path="all"
                    className={allOn ? 'is-on' : anyBusy ? 'is-busy' : ''}
                  >
                    -+
                  </span>
                  <span
                    data-path="1"
                    className={
                      hostStates[1] === 'on'
                        ? 'is-on'
                        : hostStates[1] === 'busy'
                        ? 'is-busy'
                        : ''
                    }
                  >
                    --ssh--
                  </span>
                  <span data-node="1" className={hostStates[1] === 'on' ? 'is-on' : ''}>
                    | {padNode(topNodes[1].name)} |
                  </span>
                  {'\n'}
                  <span className="term-map__home">+------+</span>{' '}
                  <span
                    data-path="2"
                    className={
                      hostStates[2] === 'on'
                        ? 'is-on'
                        : hostStates[2] === 'busy'
                        ? 'is-busy'
                        : ''
                    }
                  >
                    |
                  </span>
                  {'       '}
                  <span data-node="1" className={hostStates[1] === 'on' ? 'is-on' : ''}>
                    +----------------+
                  </span>
                  {'\n         '}
                  <span
                    data-path="2"
                    className={
                      hostStates[2] === 'on'
                        ? 'is-on'
                        : hostStates[2] === 'busy'
                        ? 'is-busy'
                        : ''
                    }
                  >
                    |
                  </span>
                  {'       '}
                  <span data-node="2" className={hostStates[2] === 'on' ? 'is-on' : ''}>
                    +----------------+
                  </span>
                  {'\n         '}
                  <span
                    data-path="2"
                    className={
                      hostStates[2] === 'on'
                        ? 'is-on'
                        : hostStates[2] === 'busy'
                        ? 'is-busy'
                        : ''
                    }
                  >
                    +--ssh--
                  </span>
                  <span data-node="2" className={hostStates[2] === 'on' ? 'is-on' : ''}>
                    | {padNode(topNodes[2].name)} |
                  </span>
                  {'\n                 '}
                  <span data-node="2" className={hostStates[2] === 'on' ? 'is-on' : ''}>
                    +----------------+
                  </span>
                </pre>
                <p className="term-map__note">zero bloat · live architecture</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Projects Section (Reference Rows) ── */}
        <section className="term-commands" id="projects" aria-labelledby="term-projects-title">
          <div className="container">
            <div className="term-head">
              <h2 id="term-projects-title">Selected works.</h2>
              <p className="lead">
                {currentProjects.length} shipped projects. Click any link to inspect live or source.
              </p>
            </div>

            <dl className="term-cmds">
              {currentProjects.map((proj, idx) => {
                const techList = Array.isArray(proj.tech)
                  ? proj.tech
                  : (proj.tech || '').split(',').map((s) => s.trim());

                if (isEditMode) {
                  return (
                    <div key={idx} className="py-6">
                      <dt className="space-y-3" style={{ gridColumn: '1 / -1' }}>
                        <div className="flex items-center justify-between">
                          <span className="text-xs uppercase" style={{ color: 'var(--color-accent)' }}>
                            edit #{String(idx + 1).padStart(2, '0')}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setEditableProjects(currentProjects.filter((_, i) => i !== idx))
                            }
                            className="text-red-400 hover:text-red-300 text-xs flex items-center gap-1 bg-transparent border-0 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> delete
                          </button>
                        </div>
                        <input
                          type="text"
                          value={proj.title}
                          onChange={(e) =>
                            setEditableProjects(
                              currentProjects.map((p, i) =>
                                i === idx ? { ...p, title: e.target.value } : p
                              )
                            )
                          }
                          className="w-full p-2.5 text-base border outline-none"
                          style={{
                            background: 'var(--color-paper-2)',
                            borderColor: 'var(--color-rule-2)',
                            color: 'var(--color-ink)',
                          }}
                        />
                        <textarea
                          rows={2}
                          value={proj.description}
                          onChange={(e) =>
                            setEditableProjects(
                              currentProjects.map((p, i) =>
                                i === idx ? { ...p, description: e.target.value } : p
                              )
                            )
                          }
                          className="w-full p-2.5 text-sm border outline-none resize-none"
                          style={{
                            background: 'var(--color-paper-2)',
                            borderColor: 'var(--color-rule-2)',
                            color: 'var(--color-ink-2)',
                          }}
                        />
                        <input
                          type="text"
                          value={techList.join(', ')}
                          onChange={(e) =>
                            setEditableProjects(
                              currentProjects.map((p, i) =>
                                i === idx
                                  ? {
                                      ...p,
                                      tech: e.target.value.split(',').map((s) => s.trim()),
                                    }
                                  : p
                              )
                            )
                          }
                          placeholder="Tech stack (comma-separated)"
                          className="w-full p-2 text-xs border outline-none"
                          style={{
                            background: 'var(--color-paper-2)',
                            borderColor: 'var(--color-rule-2)',
                            color: 'var(--color-accent)',
                          }}
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={proj.live || ''}
                            onChange={(e) =>
                              setEditableProjects(
                                currentProjects.map((p, i) =>
                                  i === idx ? { ...p, live: e.target.value } : p
                                )
                              )
                            }
                            placeholder="Live URL"
                            className="w-full p-2 text-xs border outline-none"
                            style={{
                              background: 'var(--color-paper-2)',
                              borderColor: 'var(--color-rule-2)',
                              color: 'var(--color-ink)',
                            }}
                          />
                          <input
                            type="text"
                            value={proj.github || ''}
                            onChange={(e) =>
                              setEditableProjects(
                                currentProjects.map((p, i) =>
                                  i === idx ? { ...p, github: e.target.value } : p
                                )
                              )
                            }
                            placeholder="GitHub URL"
                            className="w-full p-2 text-xs border outline-none"
                            style={{
                              background: 'var(--color-paper-2)',
                              borderColor: 'var(--color-rule-2)',
                              color: 'var(--color-ink)',
                            }}
                          />
                        </div>
                      </dt>
                    </div>
                  );
                }

                return (
                  <div key={idx}>
                    <dt>
                      <span className="p" aria-hidden="true">
                        ${' '}
                      </span>
                      {slugCommand(proj.title)}
                      <span className="arg">&lt;{techList.filter(Boolean).join(' · ')}&gt;</span>
                    </dt>
                    <dd className="space-y-3">
                      <p>{proj.description}</p>
                      <div className="flex flex-wrap gap-5 text-xs pt-1">
                        {proj.live && proj.live !== '#' && (
                          <a
                            href={proj.live}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 hover:underline"
                            style={{ color: 'var(--color-accent)' }}
                          >
                            live <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {proj.github && proj.github !== '#' && (
                          <a
                            href={proj.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 hover:underline"
                            style={{ color: 'var(--color-ink)' }}
                          >
                            github <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </dd>
                  </div>
                );
              })}
            </dl>

            {isEditMode && (
              <div className="pt-8">
                <button
                  type="button"
                  onClick={() =>
                    setEditableProjects([
                      ...currentProjects,
                      {
                        title: 'New Project',
                        description: 'Project description goes here.',
                        tech: ['React', 'Node.js'],
                        live: '#',
                        github: '#',
                      },
                    ])
                  }
                  className="px-5 py-2.5 text-xs border cursor-pointer inline-flex items-center gap-2"
                  style={{
                    background: 'var(--color-paper-2)',
                    borderColor: 'var(--color-accent)',
                    color: 'var(--color-accent)',
                  }}
                >
                  <Plus className="w-3.5 h-3.5" /> add project
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ── Technical Stack Diff Section ── */}
        <section className="term-diff" id="diff" aria-labelledby="term-diff-title">
          <div className="container">
            <div className="term-head">
              <h2 id="term-diff-title">What goes in the stack.</h2>
              <p className="lead">
                No fragile boilerplate, just production-tested tools across {currentSkills.length} domains.
              </p>
            </div>

            <figure className="term-diff__file">
              <figcaption className="term-diff__head">
                <span>--- a/baseline-setup</span>
                <span>+++ b/{handle}-stack</span>
              </figcaption>
              <ol className="term-diff__lines">
                <li className="hunk">
                  <span className="diff-content">@@ {personalInfo.role} capabilities @@</span>
                </li>
                <li className="del">
                  <span className="diff-content">generic templates &amp; bloated frameworks</span>
                </li>
                <li className="del">
                  <span className="diff-content">manual, brittle deployments</span>
                </li>
                {currentSkills.map((group, gIdx) => (
                  <li key={gIdx} className="add">
                    <div className="diff-content">
                      {isEditMode ? (
                        <div className="space-y-2 py-1 pr-2">
                          <div className="flex items-center justify-between gap-2">
                            <input
                              type="text"
                              value={group.category}
                              onChange={(e) => {
                                const val = e.target.value;
                                setEditableSkills(
                                  currentSkills.map((g, i) =>
                                    i === gIdx
                                      ? { ...g, category: val, icon: getCategoryIcon(val) }
                                      : g
                                  )
                                );
                              }}
                              className="bg-transparent border-b outline-none text-sm font-bold"
                              style={{
                                borderColor: 'var(--color-rule-2)',
                                color: 'var(--color-ink)',
                              }}
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setEditableSkills(currentSkills.filter((_, i) => i !== gIdx))
                              }
                              className="text-red-400 text-xs bg-transparent border-0 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {(group.items || []).map((item, sIdx) => (
                              <span
                                key={sIdx}
                                className="inline-flex items-center gap-1 px-2 py-0.5 text-xs border"
                                style={{
                                  borderColor: 'var(--color-rule-2)',
                                  background: 'var(--color-paper)',
                                }}
                              >
                                {item}
                                <button
                                  type="button"
                                  onClick={() =>
                                    setEditableSkills(
                                      currentSkills.map((g, i) =>
                                        i === gIdx
                                          ? {
                                              ...g,
                                              items: (g.items || []).filter((_, j) => j !== sIdx),
                                            }
                                          : g
                                      )
                                    )
                                  }
                                  className="text-red-400 bg-transparent border-0 cursor-pointer p-0"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </span>
                            ))}
                            <input
                              type="text"
                              placeholder="+ skill (Enter)"
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && e.target.value.trim()) {
                                  const val = e.target.value.trim();
                                  setEditableSkills(
                                    currentSkills.map((g, i) =>
                                      i === gIdx
                                        ? { ...g, items: [...(g.items || []), val] }
                                        : g
                                    )
                                  );
                                  e.target.value = '';
                                }
                              }}
                              className="text-xs px-2 py-0.5 border outline-none"
                              style={{
                                background: 'var(--color-paper)',
                                borderColor: 'var(--color-rule-2)',
                                color: 'var(--color-ink)',
                              }}
                            />
                          </div>
                        </div>
                      ) : (
                        <span>
                          <strong style={{ color: 'var(--color-accent)', fontWeight: 500 }}>
                            {group.category}:
                          </strong>{' '}
                          {(group.items || []).join(', ')}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ol>

              {isEditMode && (
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() =>
                      setEditableSkills([
                        ...currentSkills,
                        { category: 'New Domain', icon: 'Zap', items: ['TypeScript'] },
                      ])
                    }
                    className="px-4 py-2 text-xs border cursor-pointer inline-flex items-center gap-2"
                    style={{
                      background: 'var(--color-paper)',
                      borderColor: 'var(--color-accent)',
                      color: 'var(--color-accent)',
                    }}
                  >
                    <Plus className="w-3.5 h-3.5" /> add domain
                  </button>
                </div>
              )}
            </figure>
          </div>
        </section>

        {/* ── Contact / Channels Well ── */}
        <section className="term-install" id="contact" aria-labelledby="term-contact-title">
          <div className="container term-install__grid">
            <div className="term-head term-head--stack">
              <h2 id="term-contact-title">Reach out directly.</h2>
              <p className="lead">
                Open a channel to <code>{personalInfo.email}</code> or send a quick message from
                the shell.
              </p>

              <form
                className="mt-8 space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSent(true);
                  setContactMsg({ name: '', email: '', message: '' });
                }}
              >
                <input
                  type="text"
                  placeholder="$ name"
                  value={contactMsg.name}
                  onChange={(e) => setContactMsg((p) => ({ ...p, name: e.target.value }))}
                  required
                  className="w-full p-2.5 text-sm border outline-none"
                  style={{
                    background: 'var(--color-paper)',
                    borderColor: 'var(--color-rule)',
                    color: 'var(--color-ink)',
                  }}
                />
                <input
                  type="email"
                  placeholder="$ email"
                  value={contactMsg.email}
                  onChange={(e) => setContactMsg((p) => ({ ...p, email: e.target.value }))}
                  required
                  className="w-full p-2.5 text-sm border outline-none"
                  style={{
                    background: 'var(--color-paper)',
                    borderColor: 'var(--color-rule)',
                    color: 'var(--color-ink)',
                  }}
                />
                <textarea
                  rows={3}
                  placeholder="$ message..."
                  value={contactMsg.message}
                  onChange={(e) => setContactMsg((p) => ({ ...p, message: e.target.value }))}
                  required
                  className="w-full p-2.5 text-sm border outline-none resize-none"
                  style={{
                    background: 'var(--color-paper)',
                    borderColor: 'var(--color-rule)',
                    color: 'var(--color-ink)',
                  }}
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-bold border-0 cursor-pointer"
                  style={{
                    background: 'var(--color-accent)',
                    color: 'var(--color-accent-ink)',
                  }}
                >
                  $ send --msg
                </button>
                {contactSent && (
                  <p className="text-xs pt-1" style={{ color: 'var(--color-accent)' }}>
                    [ok] message queued for {personalInfo.name}
                  </p>
                )}
              </form>
            </div>

            <ul className="term-ways">
              <li>
                <span className="term-ways__k">Email</span>
                <code>
                  <span className="p" aria-hidden="true">
                    ${' '}
                  </span>
                  mailto:{personalInfo.email}
                </code>
                <button
                  type="button"
                  className={`term-copy ${copiedId === 'way-email' ? 'is-done' : ''}`}
                  onClick={() => handleCopy('way-email', personalInfo.email)}
                  disabled={!personalInfo.email}
                  aria-label="Copy email address"
                >
                  <CopyIcon done={copiedId === 'way-email'} />
                </button>
              </li>
              <li>
                <span className="term-ways__k">GitHub</span>
                <code>
                  <span className="p" aria-hidden="true">
                    ${' '}
                  </span>
                  {personalInfo.github || 'not configured'}
                </code>
                <button
                  type="button"
                  className={`term-copy ${copiedId === 'way-github' ? 'is-done' : ''}`}
                  onClick={() => handleCopy('way-github', personalInfo.github)}
                  disabled={!personalInfo.github}
                  aria-label="Copy GitHub URL"
                >
                  <CopyIcon done={copiedId === 'way-github'} />
                </button>
              </li>
              <li>
                <span className="term-ways__k">LinkedIn</span>
                <code>
                  <span className="p" aria-hidden="true">
                    ${' '}
                  </span>
                  {personalInfo.linkedin || 'not configured'}
                </code>
                <button
                  type="button"
                  className={`term-copy ${copiedId === 'way-linkedin' ? 'is-done' : ''}`}
                  onClick={() => handleCopy('way-linkedin', personalInfo.linkedin)}
                  disabled={!personalInfo.linkedin}
                  aria-label="Copy LinkedIn URL"
                >
                  <CopyIcon done={copiedId === 'way-linkedin'} />
                </button>
              </li>
            </ul>
          </div>
        </section>
      </main>

      {/* ── Footer with Giant Dynamic Glyph Wordmark ── */}
      <footer className="term-foot" id="source">
        <div className="container">
          <div className="term-foot__mark">
            {footerMarkArt && (
              <AsciiArtCanvas
                artData={footerMarkArt}
                align="start"
                dotSource={dotSource}
              />
            )}
          </div>
          <div className="term-foot__base">
            <p>
              {personalInfo.name} <span aria-hidden="true">/</span> {year}
            </p>
            <nav aria-label="Footer">
              <a href="#about">about</a>
              <a href="#projects">works</a>
              <a href="#diff">stack</a>
              <a href="#contact">contact</a>
            </nav>
            <p className="term-foot__note">
              The artwork and wordmark are generated live, printed in your stack&apos;s own glyphs.
            </p>
          </div>
        </div>
      </footer>

      {/* ── PIN Verification Modal ── */}
      {isPinModalOpen && (
        <div
          className="fixed inset-0 z-[500] flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.82)' }}
        >
          <div
            className="w-full max-w-sm border p-6 space-y-5 relative"
            style={{
              background: 'var(--color-paper-2)',
              borderColor: 'var(--color-rule-2)',
              color: 'var(--color-ink)',
            }}
          >
            <button
              type="button"
              onClick={() => setIsPinModalOpen(false)}
              className="absolute top-3 right-3 p-1 bg-transparent border-0 cursor-pointer"
              style={{ color: 'var(--color-muted)' }}
            >
              <X className="w-4 h-4" />
            </button>
            <div className="space-y-2 text-center">
              <Lock className="w-5 h-5 mx-auto" style={{ color: 'var(--color-accent)' }} />
              <h3 className="text-lg font-bold">{t('auth --pin')}</h3>
              <p className="text-xs" style={{ color: 'var(--color-muted)' }}>
                {t('Enter your 4-digit Security PIN to unlock edit mode.')}
              </p>
            </div>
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
              className="w-full p-3 border text-center tracking-[1.5em] text-lg font-bold outline-none"
              style={{
                background: 'var(--color-paper)',
                borderColor: 'var(--color-rule-2)',
                color: 'var(--color-accent)',
              }}
              autoFocus
            />
            {pinError && <p className="text-xs text-red-400 text-center">{pinError}</p>}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setIsPinModalOpen(false)}
                className="flex-1 py-2.5 text-xs border cursor-pointer"
                style={{
                  background: 'transparent',
                  borderColor: 'var(--color-rule-2)',
                  color: 'var(--color-ink-2)',
                }}
              >
                cancel
              </button>
              <button
                type="button"
                onClick={handleVerifyPin}
                className="flex-1 py-2.5 text-xs font-bold border-0 cursor-pointer"
                style={{
                  background: 'var(--color-accent)',
                  color: 'var(--color-accent-ink)',
                }}
              >
                verify
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Floating Save Bar ── */}
      {isEditMode && hasChanges && (
        <div className="fixed bottom-6 left-0 right-0 z-[500] flex justify-center px-4">
          <div
            className="border p-4 flex items-center justify-between gap-6 max-w-lg w-full"
            style={{
              background: 'var(--color-paper-2)',
              borderColor: 'var(--color-accent)',
            }}
          >
            <div className="flex flex-col text-left">
              <span className="text-xs font-bold" style={{ color: 'var(--color-accent)' }}>
                {t('git status: modified')}
              </span>
              <span className="text-xs" style={{ color: 'var(--color-muted)' }}>
                {t('Unsaved changes to skills or projects.')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDiscardChanges}
                disabled={isSaving}
                className="px-3.5 py-2 text-xs border cursor-pointer disabled:opacity-50"
                style={{
                  background: 'transparent',
                  borderColor: 'var(--color-rule-2)',
                  color: 'var(--color-ink-2)',
                }}
              >
                discard
              </button>
              <button
                type="button"
                onClick={handleSaveChanges}
                disabled={isSaving}
                className="px-3.5 py-2 text-xs font-bold border-0 cursor-pointer flex items-center gap-2 disabled:opacity-50"
                style={{
                  background: 'var(--color-accent)',
                  color: 'var(--color-accent-ink)',
                }}
              >
                {isSaving && <Loader className="w-3.5 h-3.5 animate-spin" />}
                commit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
