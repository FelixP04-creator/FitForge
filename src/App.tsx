import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import MobileTabBar from './components/MobileTabBar';
import HomePage from './pages/HomePage';
import PlanerPage from './pages/PlanerPage';
import ExerciseDetailPage from './pages/ExerciseDetailPage';
import ProgressPage from './pages/ProgressPage';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-dark-900 pb-16 md:pb-0">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/planer" element={<PlanerPage />} />
            <Route path="/exercise/:id" element={<ExerciseDetailPage />} />
            <Route path="/progress" element={<ProgressPage />} />
          </Routes>
        </AnimatePresence>
        <MobileTabBar />
      </div>
    </BrowserRouter>
  );
}

export default App;
