import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { createContext, useState, useEffect, lazy, Suspense } from 'react';

import HomePage from './pages/Home/Home'
import PageWrapper from './components/PageWrapper/PageWrapper'

const LinksPage = lazy(() => import('./pages/Links/Links'));
const ProjectsPage = lazy(() => import('./pages/Projects/Projects'));
const ProjectDetail = lazy(() => import('./pages/Projects/ProjectDetail'));
const CertPage = lazy(() => import('./pages/Cert/Cert'));
const MerryChristmasPage = lazy(() => import('./pages/MerryChristmas/MerryChristmas'));
const NotFoundPage = lazy(() => import('./pages/NotFound/NotFound'));

import useSmoothScroll from './hooks/useSmoothScroll'
import useRemoveTrackers from './hooks/useRemoveTrackers'

import './App.css'

export const ThemeContext = createContext();

const App = () => {
  useSmoothScroll();
  useRemoveTrackers();

  const [isLightMode, setIsLightMode] = useState(() => {
    try {
      const stored = localStorage.getItem('theme');
      if (stored) return stored === 'light';
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    } catch (e) {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
      if (isLightMode) {
        document.body.classList.add('lightMode');
      } else {
        document.body.classList.remove('lightMode');
      }
    } catch (e) {}
  }, [isLightMode]);

  return (
    <ThemeContext.Provider value={{ isLightMode, setIsLightMode }}>
      <BrowserRouter>
        <Suspense fallback={null}>
          <Routes>
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="/merry-christmas" element={<MerryChristmasPage />} />
          <Route path="*" element={
            <PageWrapper>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/links" element={<LinksPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/projects/:id" element={<ProjectDetail />} />
                <Route path="/certifications" element={<CertPage />} />
                <Route path="*" element={<Navigate to="/404" replace />} />
              </Routes>
            </PageWrapper>
          } />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeContext.Provider>
  );
}

export default App;
