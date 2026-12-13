import React from 'react';
import { Routes, Route } from 'react-router-dom';
import FormPage from './components/FormPage';
import DynamicPortfolioView from './components/DynamicPortfolioView';
import MonolithLogicTheme from './components/MonolithLogicTheme';
import TerminalShellTheme from './components/TerminalShellTheme';
import { templates } from './utils';
import './App.css';

const sampleMonolithData = {
  personalInfo: {
    name: 'Alex Mercer',
    email: 'alex@example.com',
    role: 'Full-Stack Developer',
    heroSubtitle: 'Driven by logic',
    tagline:
      'Building robust software, automating the complex and focused on transforming static systems into intelligent ones.',
    about:
      "I'm a passionate software engineer specializing in building exceptional digital experiences and scalable full-stack architectures.",
    aboutSecondary:
      "When I'm not at the computer, I'm exploring new systems, automating workflows, and crafting clean interfaces.",
    github: 'https://github.com/alex',
    linkedin: 'https://linkedin.com/in/alex',
    avatar: '',
  },
  skills: templates.web.skills,
  projects: templates.web.projects,
  experience: [
    {
      role: 'Full-Stack Developer',
      company: 'Independent Studio',
      period: 'May 2025 – Present',
      summary:
        'Architecting scalable full-stack web platforms, real-time APIs, and motion-driven frontend systems.',
    },
    {
      role: 'Web Development Intern',
      company: 'Engineering Labs',
      period: 'Oct 2024 – Dec 2024',
      summary:
        'Delivered production React modules, optimized database queries, and streamlined CI/CD workflows.',
    },
  ],
  theme: 'monolith',
};

const sampleTerminalData = {
  ...sampleMonolithData,
  personalInfo: {
    ...sampleMonolithData.personalInfo,
    heroSubtitle: 'Full-stack code, built from scratch.',
    tagline: 'Clean architectures, resilient APIs, and zero-bloat web software.',
  },
  theme: 'terminal',
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<FormPage />} />
      <Route path="/p/:slug" element={<DynamicPortfolioView />} />
      <Route path="/preview/monolith" element={<MonolithLogicTheme data={sampleMonolithData} />} />
      <Route path="/preview/terminal" element={<TerminalShellTheme data={sampleTerminalData} />} />
    </Routes>
  );
}

export default App;
