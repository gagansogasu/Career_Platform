import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';

// Modules
import Dashboard from './pages/UniversalDashboard';
import JobTracker from './modules/JobTracker/JobDashboard';
import ResumeBuilder from './modules/ResumeBuilder/Editor';
import ReadinessDashboard from './modules/Readiness/ReadinessDashboard';
import ReadinessResults from './modules/Readiness/ReadinessResults';

const Placeholder = ({ name }) => (
  <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
    <div className="w-16 h-16 bg-surface-100 rounded-2xl flex items-center justify-center text-surface-400 mb-6 font-bold italic text-2xl">K</div>
    <h1 className="text-4xl font-serif font-bold text-surface-900 mb-4 italic">{name}</h1>
    <p className="text-surface-500 max-w-md font-medium">This module is part of the integrated KodNest SaaS Suite. We are currently finalizing the unified data hooks for this specific view.</p>
    <button className="btn-primary mt-8 shadow-lg shadow-brand-500/20">Return to Command Center</button>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />

          {/* Job Tracker Routes */}
          <Route path="/jobs" element={<JobTracker />} />

          {/* Resume Builder Routes */}
          <Route path="/resume" element={<ResumeBuilder />} />

          {/* Readiness Routes */}
          <Route path="/readiness" element={<ReadinessDashboard />} />
          <Route path="/readiness/results/:id" element={<ReadinessResults />} />

          <Route path="/settings" element={<Placeholder name="System Settings" />} />
        </Route>

        {/* Catch all - redirect to dashboard */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
