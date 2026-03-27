/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import JobDetail from './pages/JobDetail';
import Pricing from './pages/Pricing';
import Auth from './pages/Auth';
import StudentDashboard from './pages/StudentDashboard';
import EmployerDashboard from './pages/EmployerDashboard';
import EmployerPostJob from './pages/EmployerPostJob';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { JobsProvider } from './contexts/JobsContext';

function ProtectedRoute({ children, requiredRole }: { children: React.ReactNode, requiredRole?: 'student' | 'employer' }) {
  const { currentUser } = useAuth();
  
  // Check all possible session keys
  const studentSession = localStorage.getItem('student_session');
  const employerSession = localStorage.getItem('employer_session');
  const legacySession = localStorage.getItem('user_session');
  
  const sessionStr = studentSession || employerSession || legacySession;
  let session = null;
  if (sessionStr) {
    try {
      session = JSON.parse(sessionStr);
    } catch (e) {
      console.error('Error parsing session in ProtectedRoute:', e);
    }
  }

  if (!currentUser && !session) {
    return <Navigate to="/auth" replace />;
  }

  // Role-based protection
  if (requiredRole) {
    let userRole = session?.role;
    // Standardize role
    if (userRole === 'recruiter') userRole = 'employer';
    
    if (userRole && userRole !== requiredRole) {
      // If student tries to access employer dashboard, redirect to home or student dashboard
      return <Navigate to={userRole === 'student' ? '/student/dashboard' : '/employer/dashboard'} replace />;
    }
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <JobsProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/job/:id" element={<JobDetail />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/student/dashboard" element={
              <ProtectedRoute requiredRole="student">
                <StudentDashboard />
              </ProtectedRoute>
            } />
            <Route path="/employer/dashboard" element={
              <ProtectedRoute requiredRole="employer">
                <EmployerDashboard />
              </ProtectedRoute>
            } />
            <Route path="/employer/post-job" element={
              <ProtectedRoute requiredRole="employer">
                <EmployerPostJob />
              </ProtectedRoute>
            } />
          </Routes>
        </Router>
      </JobsProvider>
    </AuthProvider>
  );
}
