/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Core & Providers
import { ConnectivityProvider, useConnectivity } from './core/providers/ConnectivityProvider';

// Presentation Layer
import SplashScreen from './presentation/pages/SplashScreen';
import OnboardingScreen from './presentation/pages/OnboardingScreen';
import HomeScreen from './presentation/pages/HomeScreen';
import CreateClipFlow from './presentation/pages/CreateClipFlow';
import HistoryScreen from './presentation/pages/HistoryScreen';
import ProfileScreen from './presentation/pages/ProfileScreen';

const AppRoutes = () => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [onboardingDone, setOnboardingDone] = useState(false);
  const { isOnline } = useConnectivity();

  useEffect(() => {
    const init = async () => {
      const done = localStorage.getItem('superclipe_onboarding') === 'true';
      setOnboardingDone(done);
      // Simulação de inicialização profissional (Firebase Auth, etc)
      setTimeout(() => setIsInitialized(true), 3000);
    };
    init();
  }, []);

  if (!isOnline) {
    return (
      <div className="fixed inset-0 bg-bg-dark flex flex-col items-center justify-center p-10 text-center z-[999]">
        <div className="w-24 h-24 bg-error/10 rounded-full flex items-center justify-center mb-6 border-2 border-error/20">
          <div className="w-12 h-12 border-4 border-error border-t-transparent rounded-full animate-spin" />
        </div>
        <h2 className="text-3xl font-bold mb-4 text-white font-display">Sem Conexão</h2>
        <p className="text-white/50 mb-10 leading-relaxed">
          O SuperClipe utiliza Inteligência Artificial avançada e precisa de internet para criar seus vídeos virais.
        </p>
        <button 
          onClick={() => window.location.reload()}
          className="w-full py-5 bg-primary rounded-2xl font-bold text-lg shadow-xl shadow-primary/30 active:scale-95 transition-transform"
        >
          Tentar Novamente
        </button>
      </div>
    );
  }

  if (!isInitialized) return <SplashScreen />;

  return (
    <AnimatePresence mode="wait">
      <Routes>
        {!onboardingDone ? (
          <Route path="*" element={<OnboardingScreen onComplete={() => setOnboardingDone(true)} />} />
        ) : (
          <>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/create" element={<CreateClipFlow />} />
            <Route path="/history" element={<HistoryScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <ConnectivityProvider>
      <Router>
        <div className="min-h-screen bg-bg-dark text-white selection:bg-primary/30 font-sans">
          <AppRoutes />
        </div>
      </Router>
    </ConnectivityProvider>
  );
}
