import React from 'react';
import { Routes, Route } from 'react-router-dom';
import FormPage from './components/FormPage';
import DynamicPortfolioView from './components/DynamicPortfolioView';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<FormPage />} />
      <Route path="/p/:slug" element={<DynamicPortfolioView />} />
    </Routes>
  );
}

export default App;
