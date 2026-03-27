import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const [role, setRole] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const fetchRole = async () => {
      // 1. Check specific sessions first
      const studentSession = localStorage.getItem('student_session');
      const employerSession = localStorage.getItem('employer_session');
      const legacySession = localStorage.getItem('user_session');
      
      const sessionStr = studentSession || employerSession || legacySession;
      
      if (sessionStr) {
        try {
          const userData = JSON.parse(sessionStr);
          const userRole = userData.role === 'recruiter' ? 'employer' : userData.role;
          setRole(userRole);
          return;
        } catch (e) {
          console.error('Error parsing session in Navbar:', e);
        }
      }

      // 2. Fallback to Firestore if currentUser exists but no session in localStorage
      if (currentUser && !currentUser.uid.startsWith('mock_uid_')) {
        try {
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();
            const userRole = userData.role === 'recruiter' ? 'employer' : userData.role;
            setRole(userRole);
            
            // Sync to localStorage
            const sessionData = {
              uid: currentUser.uid,
              email: userData.email,
              name: userData.name || userData.email.split('@')[0],
              role: userRole,
              companyName: userData.companyName,
              website: userData.website
            };
            const sessionKey = userRole === 'employer' ? 'employer_session' : 'student_session';
            localStorage.setItem(sessionKey, JSON.stringify(sessionData));
            localStorage.setItem('user_session', JSON.stringify(sessionData));
          } else {
            setRole(null);
          }
        } catch (e) {
          console.error('Error fetching role in Navbar:', e);
          setRole(null);
        }
      } else {
        setRole(null);
      }
    };
    fetchRole();
  }, [currentUser]);

  // Get display name from localStorage or currentUser
  const studentSession = localStorage.getItem('student_session');
  const employerSession = localStorage.getItem('employer_session');
  const legacySession = localStorage.getItem('user_session');
  const sessionStr = studentSession || employerSession || legacySession;
  const userData = sessionStr ? JSON.parse(sessionStr) : null;
  const displayName = userData?.name || currentUser?.email?.split('@')[0] || 'User';

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = '/auth';
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const isHomePage = location.pathname === '/';

  const navLinkClass = (path: string) => 
    `transition-all duration-200 font-semibold ${
      isActive(path) 
        ? 'text-secondary border-b-2 border-secondary pb-1' 
        : 'text-on-surface-variant hover:text-primary dark:hover:text-white'
    }`;

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm">
      <div className="flex justify-between items-center px-8 h-20 w-full max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-black text-[#1B263B] dark:text-slate-100 font-headline tracking-tight">FTU Internship Hub</Link>
          <div className="hidden md:flex items-center gap-6">
            <Link className={navLinkClass('/')} to="/">Trang chủ</Link>
            <Link className={navLinkClass('/jobs')} to="/jobs">Việc làm</Link>
            <Link className={navLinkClass('/pricing')} to="/pricing">Bảng giá</Link>
            
            {(isHomePage || !currentUser || role === 'student') && (
              <Link 
                className={navLinkClass('/student/dashboard')} 
                to={currentUser ? "/student/dashboard" : "/auth?role=student"}
              >
                Dành cho sinh viên
              </Link>
            )}
            {(isHomePage || !currentUser || role === 'employer' || role === 'recruiter') && (
              <Link 
                className={navLinkClass('/employer/dashboard')} 
                to={currentUser ? "/employer/dashboard" : "/auth?role=employer"}
              >
                Dành cho nhà tuyển dụng
              </Link>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4">
          {currentUser ? (
            <div className="flex items-center gap-4">
              {(role === 'employer' || role === 'recruiter') && (
                <Link to="/employer/post-job" className="hidden md:block bg-gradient-to-r from-primary to-primary-container text-white px-6 py-2.5 rounded-xl font-bold transition-all duration-300 ease-in-out hover:scale-105 active:scale-95 shadow-lg shadow-primary/10">
                  Đăng tin nhanh
                </Link>
              )}
              <div className="flex items-center gap-2 ml-4">
                <span className="material-symbols-outlined text-on-surface-variant p-2 hover:bg-surface-container-low rounded-full cursor-pointer">notifications</span>
                <span className="material-symbols-outlined text-on-surface-variant p-2 hover:bg-surface-container-low rounded-full cursor-pointer">settings</span>
                <div className="h-10 w-10 rounded-full bg-primary-container flex items-center justify-center text-white font-bold uppercase border-2 border-white shadow-sm">
                  {displayName.charAt(0)}
                </div>
                <button onClick={handleLogout} className="ml-2 text-sm font-bold text-error hover:text-error/80 transition-colors">Đăng xuất</button>
              </div>
            </div>
          ) : (
            <>
              <Link to="/auth" className="text-on-surface-variant font-bold hover:text-primary transition-colors">Đăng nhập</Link>
              <Link to="/auth" className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold transition-all duration-300 ease-in-out hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">Đăng ký</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
