import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';
import { db } from '../firebase';
import { collection, query, onSnapshot, orderBy, limit } from 'firebase/firestore';

export default function StudentDashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [savedJobs, setSavedJobs] = useState<any[]>([]);
  const [appliedJobs, setAppliedJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [cvData, setCvData] = useState({
    personalInfo: '',
    skills: '',
    education: '',
    experience: ''
  });

  const handleLogout = async () => {
    try {
      await logout();
      localStorage.removeItem('student_session');
      localStorage.removeItem('employer_session');
      localStorage.removeItem('user_session');
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
      navigate('/');
    }
  };

  const handleViewCourse = (courseName: string) => {
    alert(`Đang mở chi tiết khóa học: ${courseName}`);
  };

  const handleRegisterCourse = (courseName: string) => {
    alert(`Đăng ký thành công khóa học: ${courseName}! Chúng tôi sẽ gửi thông tin chi tiết qua email của bạn.`);
  };

  useEffect(() => {
    // Middleware check for student role
    const studentSession = localStorage.getItem('student_session');
    const employerSession = localStorage.getItem('employer_session');
    const legacySession = localStorage.getItem('user_session');
    
    let userData = null;
    if (studentSession) userData = JSON.parse(studentSession);
    else if (legacySession) userData = JSON.parse(legacySession);
    
    const employerData = employerSession ? JSON.parse(employerSession) : null;
    
    if (!currentUser && !userData) {
      if (employerData) {
        navigate('/employer/dashboard');
      } else {
        navigate('/auth');
      }
      return;
    }

    const userRole = userData?.role === 'recruiter' ? 'employer' : userData?.role;
    if (userRole === 'employer') {
      navigate('/employer/dashboard');
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    const q = query(collection(db, 'jobs'), orderBy('createdAt', 'desc'), limit(5));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const jobsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      // Mocking saved and applied jobs from recent jobs
      setSavedJobs(jobsData.slice(0, 2));
      setAppliedJobs(jobsData.slice(2, 5));
      setLoading(false);
    }, (error) => {
      console.error("Error fetching jobs:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Use localStorage data if available, otherwise fallback to currentUser
  const studentSession = localStorage.getItem('student_session');
  const legacySession = localStorage.getItem('user_session');
  const userData = studentSession ? JSON.parse(studentSession) : (legacySession ? JSON.parse(legacySession) : null);
  const displayEmail = userData?.email || currentUser?.email;
  const displayName = userData?.name || currentUser?.email?.split('@')[0] || 'Sinh viên';

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col">
      <Navbar />

      <div className="flex pt-20 min-h-screen">
        {/* SideNavBar */}
        <aside className="h-[calc(100vh-80px)] w-64 fixed left-0 top-20 bg-surface-container-low flex flex-col p-4 gap-2 z-40">
          <div className="mb-6 px-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-bold text-xl uppercase">
                {displayName?.charAt(0) || 'S'}
              </div>
              <div className="overflow-hidden">
                <p className="font-manrope font-bold text-primary text-sm truncate">{displayName}</p>
                <p className="text-xs text-on-surface-variant">Sinh viên FTU</p>
              </div>
            </div>
            <button onClick={() => setIsCvModalOpen(true)} className="w-full py-2.5 px-4 bg-white text-secondary font-bold text-xs rounded-xl shadow-sm hover:translate-x-1 transition-transform border border-secondary/10">
              Tạo CV chuyên nghiệp
            </button>
          </div>
          <nav className="flex-1 space-y-1">
            <button onClick={() => setActiveTab('overview')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-manrope font-semibold text-sm transition-transform ${activeTab === 'overview' ? 'bg-white text-secondary shadow-sm' : 'text-on-surface-variant hover:bg-white/50 hover:translate-x-1'}`}>
              <span className="material-symbols-outlined text-[20px]">home</span>
              Tổng quan
            </button>
            <button onClick={() => setActiveTab('saved')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-manrope font-semibold text-sm transition-transform ${activeTab === 'saved' ? 'bg-white text-secondary shadow-sm' : 'text-on-surface-variant hover:bg-white/50 hover:translate-x-1'}`}>
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>bookmark</span>
              Việc làm đã lưu
            </button>
            <button onClick={() => setActiveTab('applied')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-manrope font-semibold text-sm transition-transform ${activeTab === 'applied' ? 'bg-white text-secondary shadow-sm' : 'text-on-surface-variant hover:bg-white/50 hover:translate-x-1'}`}>
              <span className="material-symbols-outlined text-[20px]">assignment_turned_in</span>
              Việc đã ứng tuyển
            </button>
            <button onClick={() => setActiveTab('courses')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-manrope font-semibold text-sm transition-transform ${activeTab === 'courses' ? 'bg-white text-secondary shadow-sm' : 'text-on-surface-variant hover:bg-white/50 hover:translate-x-1'}`}>
              <span className="material-symbols-outlined text-[20px]">auto_stories</span>
              Khóa học gợi ý
            </button>
            <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-manrope font-semibold text-sm transition-transform ${activeTab === 'settings' ? 'bg-white text-secondary shadow-sm' : 'text-on-surface-variant hover:bg-white/50 hover:translate-x-1'}`}>
              <span className="material-symbols-outlined text-[20px]">settings</span>
              Cài đặt tài khoản
            </button>
          </nav>
          <div className="mt-auto pt-4 border-t border-outline-variant/10 space-y-1">
            <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant font-manrope font-semibold text-sm hover:translate-x-1 transition-transform" href="#">
              <span className="material-symbols-outlined text-[20px]">help</span>
              Hỗ trợ
            </a>
            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-error font-manrope font-semibold text-sm hover:translate-x-1 transition-transform">
              <span className="material-symbols-outlined text-[20px]">logout</span>
              Đăng xuất
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="ml-64 flex-1 p-8 space-y-10">
          {/* Dashboard Header */}
          <header className="hero-gradient rounded-3xl p-10 text-white relative overflow-hidden shadow-xl">
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h1 className="text-4xl font-extrabold font-headline mb-2 tracking-tight">Xin chào, {displayName}</h1>
                <p className="text-on-primary-container text-lg opacity-90">Theo dõi hành trình thực tập của bạn</p>
              </div>
              <div className="flex -space-x-3">
                <div className="w-12 h-12 rounded-full border-2 border-primary-container bg-surface-container-low flex items-center justify-center overflow-hidden">
                  <img className="w-full h-full object-cover" alt="Student profile photo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBF1O7ObbjEAju9_9cbwmRYZfaPikM-8rclTFQHnHw3fKN_GNbX7d13pNbItdlKEGfJCZ00dEDg3ccWaZvJX8vQYzg7Un8D05r1Um0rpAOhJmcpb87-kODtCBiroGu9JKgjEJq26QKmvQRCbg_P6yVLURP7pe-QX1-ELDVAeI-MPyPu4-odJ7HJGtgsFRf-shDGjSgskcaO5ry50oP2R4JNuJORXdHc71okyblu57QDBMrvzBHsyb_5NH90jdTuN8c2Hjyg9OWc2nC6" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
            {/* Abstract patterns */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-tertiary/20 rounded-full blur-3xl -ml-10 -mb-10"></div>
          </header>

          {activeTab === 'overview' && (
            <>
              {/* 3 Statistic Cards */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div onClick={() => setActiveTab('saved')} className="cursor-pointer bg-surface-container-lowest p-6 rounded-2xl shadow-sm border-l-4 border-secondary flex items-center justify-between group hover:scale-[1.02] transition-transform">
                  <div>
                    <p className="text-on-surface-variant font-medium text-sm mb-1 uppercase tracking-wider">Việc đã lưu</p>
                    <h3 className="text-3xl font-black text-primary font-headline">{savedJobs.length}</h3>
                  </div>
                  <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>bookmark</span>
                  </div>
                </div>
                <div onClick={() => setActiveTab('applied')} className="cursor-pointer bg-surface-container-lowest p-6 rounded-2xl shadow-sm border-l-4 border-primary-container flex items-center justify-between group hover:scale-[1.02] transition-transform">
                  <div>
                    <p className="text-on-surface-variant font-medium text-sm mb-1 uppercase tracking-wider">Đã ứng tuyển</p>
                    <h3 className="text-3xl font-black text-primary font-headline">{appliedJobs.length}</h3>
                  </div>
                  <div className="w-12 h-12 bg-primary-container/10 rounded-xl flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined text-2xl">send</span>
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border-l-4 border-tertiary-fixed-dim flex items-center justify-between group hover:scale-[1.02] transition-transform">
                  <div>
                    <p className="text-on-surface-variant font-medium text-sm mb-1 uppercase tracking-wider">Hạn nộp sắp tới</p>
                    <h3 className="text-3xl font-black text-primary font-headline">02</h3>
                  </div>
                  <div className="w-12 h-12 bg-tertiary-fixed/30 rounded-xl flex items-center justify-center text-on-tertiary-fixed-variant">
                    <span className="material-symbols-outlined text-2xl">event_upcoming</span>
                  </div>
                </div>
              </section>
            </>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">
              {/* Saved Jobs Section */}
              {(activeTab === 'overview' || activeTab === 'saved') && (
                <section className="space-y-6">
                  <div className="flex justify-between items-end">
                    <h2 className="text-2xl font-bold font-headline text-primary">Việc làm đã lưu</h2>
                    {activeTab === 'overview' && (
                      <button onClick={() => setActiveTab('saved')} className="text-sm font-semibold text-secondary hover:underline">Xem tất cả</button>
                    )}
                  </div>
                  <div className="space-y-4">
                    {loading ? (
                      <p className="text-on-surface-variant">Đang tải dữ liệu...</p>
                    ) : savedJobs.length === 0 ? (
                      <p className="text-on-surface-variant">Chưa có việc làm nào được lưu.</p>
                    ) : (
                      savedJobs.map((job, index) => (
                        <div key={job.id || index} onClick={() => navigate(`/job/${job.id}`)} className="cursor-pointer bg-surface-container-lowest p-6 rounded-2xl group relative border border-outline-variant/10 hover:shadow-md transition-all">
                          <div className="flex gap-5">
                            <div className="w-14 h-14 rounded-xl bg-surface-container-low flex items-center justify-center shrink-0 border border-outline-variant/20 overflow-hidden">
                              <img className="w-full h-full object-cover" alt="Company logo" src={job.companyLogo || "https://lh3.googleusercontent.com/aida-public/AB6AXuAyOoUzKFG5r6L1GGMdfFmCf4FeasPOBvIC4qa6yHDnFIWvN4tdvekMr8OYUualGJXWSyfvFLIPBs4jJRe2J0FFjquaynhuJ389aEoTR-nS_rN_zPf5VJDBqTCtMSZusrHF2X1bBwMFvuE1Qenu7IUIAD-MixlLyn9ZJO_gyLjlE8yrq--t2G3d-xiQVmzxgrNZ0PdLs0YuNyDVeBD-D_2MpXEuB4gJcuM_-8pAddbTN6jZ8o0XCfN0LxGr9f-bFnMCLWja8sBYVsmV"} referrerPolicy="no-referrer" />
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between">
                                <h4 className="font-bold text-lg text-primary group-hover:text-secondary transition-colors">{job.title}</h4>
                                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>bookmark</span>
                              </div>
                              <p className="text-on-surface-variant font-medium mb-4">{job.company} • {job.location}</p>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                                  <span className="material-symbols-outlined text-sm">schedule</span>
                                  Hạn nộp: <span className="font-semibold text-primary">{job.deadline ? new Date(job.deadline).toLocaleDateString('vi-VN') : 'Đang cập nhật'}</span>
                                </div>
                                <button onClick={(e) => { e.stopPropagation(); navigate(`/job/${job.id}`); }} className="px-5 py-2 bg-secondary text-white text-sm font-bold rounded-xl hover:bg-on-secondary-fixed-variant transition-colors">Xem chi tiết</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </section>
              )}

              {/* Applied Jobs Status */}
              {(activeTab === 'overview' || activeTab === 'applied') && (
                <section className="space-y-6">
                  <h2 className="text-2xl font-bold font-headline text-primary">Việc đã ứng tuyển</h2>
                  <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-surface-container-low border-b border-outline-variant/10">
                        <tr>
                          <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Vị trí</th>
                          <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Ngày nộp</th>
                          <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider text-right">Trạng thái</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant/10">
                        {loading ? (
                          <tr>
                            <td colSpan={3} className="px-6 py-8 text-center text-on-surface-variant">Đang tải dữ liệu...</td>
                          </tr>
                        ) : appliedJobs.length === 0 ? (
                          <tr>
                            <td colSpan={3} className="px-6 py-8 text-center text-on-surface-variant">Bạn chưa ứng tuyển công việc nào.</td>
                          </tr>
                        ) : (
                          appliedJobs.map((job, index) => (
                            <tr key={job.id || index} onClick={() => navigate(`/job/${job.id}`)} className="cursor-pointer hover:bg-surface-container/30 transition-colors">
                              <td className="px-6 py-4">
                                <p className="font-bold text-primary hover:text-secondary transition-colors">{job.title}</p>
                                <p className="text-xs text-on-surface-variant">{job.company}</p>
                              </td>
                              <td className="px-6 py-4 text-sm text-on-surface-variant">
                                {job.createdAt?.toDate ? job.createdAt.toDate().toLocaleDateString('vi-VN') : 'Đang cập nhật'}
                              </td>
                              <td className="px-6 py-4 text-right">
                                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">Đang xem xét</span>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
            </div>

            {/* Recommended Courses Sidebar */}
            {(activeTab === 'overview' || activeTab === 'courses') && (
              <aside className="space-y-6 lg:col-span-1">
              <div className="flex justify-between items-end">
                <h2 className="text-2xl font-bold font-headline text-primary">Khóa học gợi ý</h2>
              </div>
              <div className="space-y-4">
                {/* Course 1 */}
                <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 group hover:shadow-lg transition-all">
                  <div className="relative h-32 w-full rounded-xl overflow-hidden mb-4 cursor-pointer" onClick={() => handleViewCourse('Excel cho thực tập sinh chuyên nghiệp')}>
                    <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Data analytics dashboard visualization" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDc1MT-w9xJxfn3Kuo9tK38yuhSKBn6qoZm4lcTyGcoZJ-KMQuSF3KFpKVXbNB80wVszSTpIEbjqdHLsYUzmIk2y6WiuUepV99DE7_mlADF1paRfbXopWsLvAznB37XsAC9iv00YsE5RnC2aeB0kHm4N4M2T5lzpllJzkKUAoAZo-1amUUpnS1u9A896vS03qLG4jE7ACrlqxQ2tir3fZBpX-smzOBwkT1HirYK_DW_HFZ8gBTTo0ut7wgGJ-DHg-BIveVh8jWUuhEb" referrerPolicy="no-referrer" />
                    <div className="absolute top-2 left-2 px-2 py-1 bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold rounded uppercase">Đối tác liên kết</div>
                  </div>
                  <span className="inline-block px-2 py-0.5 bg-secondary/10 text-secondary text-[10px] font-bold rounded mb-2">Đề xuất cho bạn</span>
                  <h4 className="font-bold text-primary mb-1 group-hover:text-secondary transition-colors cursor-pointer" onClick={() => handleViewCourse('Excel cho thực tập sinh chuyên nghiệp')}>Excel cho thực tập sinh chuyên nghiệp</h4>
                  <p className="text-xs text-on-surface-variant line-clamp-2">Nắm vững các hàm nâng cao và Pivot Table phục vụ công việc thực tập.</p>
                  <button onClick={() => handleRegisterCourse('Excel cho thực tập sinh chuyên nghiệp')} className="mt-4 w-full py-2 border border-secondary text-secondary text-xs font-bold rounded-xl group-hover:bg-secondary group-hover:text-white transition-all">Đăng ký ngay</button>
                </div>
                {/* Course 2 */}
                <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 group hover:shadow-lg transition-all">
                  <div className="relative h-32 w-full rounded-xl overflow-hidden mb-4 cursor-pointer" onClick={() => handleViewCourse('Phân tích dữ liệu cơ bản')}>
                    <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Basic data analysis graphs" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQylwdP-UTAQT38m-5MErcNxa0oJnsZs1ndIuUb-iVh6cv_UffOsn1BBATBq2Hsjm2mlN5FihcpRsjboDj7W-UwF0gJQsvBDkO9y0ap1evPSq_-v5IJJ3k2nBhuPuCYGDTwro0bJzTYICorMOr81FSB78XG7o-8dxAl055t9x6nlxYcml1nHWeD0_X2cX2ox8t-OxfJ2PQSOh_RF9QwAYgy0kKNczwyH-jTKZZyKdScnOpK4VwUgF9z84_3mw4fEgekoOpoItFcrdr" referrerPolicy="no-referrer" />
                    <div className="absolute top-2 left-2 px-2 py-1 bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold rounded uppercase">Đối tác liên kết</div>
                  </div>
                  <h4 className="font-bold text-primary mb-1 group-hover:text-secondary transition-colors cursor-pointer" onClick={() => handleViewCourse('Phân tích dữ liệu cơ bản')}>Phân tích dữ liệu cơ bản</h4>
                  <p className="text-xs text-on-surface-variant line-clamp-2">Xây dựng tư duy phân tích và cách sử dụng các công cụ BI phổ biến.</p>
                  <button onClick={() => handleRegisterCourse('Phân tích dữ liệu cơ bản')} className="mt-4 w-full py-2 border border-secondary text-secondary text-xs font-bold rounded-xl group-hover:bg-secondary group-hover:text-white transition-all">Đăng ký ngay</button>
                </div>
                {/* Course 3 */}
                <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 group hover:shadow-lg transition-all">
                  <div className="relative h-32 w-full rounded-xl overflow-hidden mb-4 cursor-pointer" onClick={() => handleViewCourse('CV & Phỏng vấn ấn tượng')}>
                    <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Interview preparation session" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-_8safl-9yKZqRggwUNbgduI96gPOQjE6OQnyeBJj5pjLE0zcHNrqKYJjxwD6D-j_dVhcoSkSAGbDUk8x-tiXyce4iwDlMtstYI2FBK3aUYXtQDPM0SC423h2yzpNH0xYkJTlLdTnlx71NE5g7x_IW3-f8rPRyxWYmmApGNuZklJZdBO8RuMmimZkBVAdoO97_WRSpNmCHi-8P8EybjqcY9XLvtA7GXOZKZvmdOaau1PPMYQU1qCa-nxx7gcnGTslXRPtSWLAxgVE" referrerPolicy="no-referrer" />
                  </div>
                  <span className="inline-block px-2 py-0.5 bg-secondary/10 text-secondary text-[10px] font-bold rounded mb-2">Miễn phí</span>
                  <h4 className="font-bold text-primary mb-1 group-hover:text-secondary transition-colors cursor-pointer" onClick={() => handleViewCourse('CV & Phỏng vấn ấn tượng')}>CV &amp; Phỏng vấn ấn tượng</h4>
                  <p className="text-xs text-on-surface-variant line-clamp-2">Bí kíp chinh phục nhà tuyển dụng ngay từ vòng hồ sơ.</p>
                  <button onClick={() => handleRegisterCourse('CV & Phỏng vấn ấn tượng')} className="mt-4 w-full py-2 border border-secondary text-secondary text-xs font-bold rounded-xl group-hover:bg-secondary group-hover:text-white transition-all">Học ngay</button>
                </div>
              </div>
            </aside>
            )}
            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <section className="lg:col-span-3 space-y-6">
                <h2 className="text-2xl font-bold font-headline text-primary mb-6">Cài đặt tài khoản</h2>
                <div className="bg-surface-container-lowest rounded-3xl p-8 border border-outline-variant/10 space-y-6">
                  <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
                    <div>
                      <h3 className="font-bold text-primary">Thông tin cá nhân</h3>
                      <p className="text-sm text-on-surface-variant">Cập nhật tên, email và số điện thoại</p>
                    </div>
                    <button onClick={() => alert('Tính năng đang được phát triển!')} className="px-4 py-2 bg-secondary/10 text-secondary font-bold rounded-lg hover:bg-secondary hover:text-white transition-colors">Chỉnh sửa</button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
                    <div>
                      <h3 className="font-bold text-primary">Đổi mật khẩu</h3>
                      <p className="text-sm text-on-surface-variant">Bảo vệ tài khoản của bạn</p>
                    </div>
                    <button className="px-4 py-2 bg-secondary/10 text-secondary font-bold rounded-lg hover:bg-secondary hover:text-white transition-colors">Thay đổi</button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
                    <div>
                      <h3 className="font-bold text-primary">Thông báo</h3>
                      <p className="text-sm text-on-surface-variant">Quản lý email và thông báo đẩy</p>
                    </div>
                    <button className="px-4 py-2 bg-secondary/10 text-secondary font-bold rounded-lg hover:bg-secondary hover:text-white transition-colors">Cài đặt</button>
                  </div>
                </div>
              </section>
            )}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-[#1B263B] dark:bg-slate-950 w-full mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center py-8 px-12 w-full max-w-7xl mx-auto">
          <div className="mb-4 md:mb-0">
            <div className="text-lg font-manrope font-bold text-[#f6c260]">FTU Internship Hub</div>
            <p className="font-inter text-xs font-normal text-slate-300 mt-1 opacity-70">© 2024 FTU Internship Hub. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            <a className="font-inter text-xs font-normal text-slate-300 hover:text-white transition-colors" href="#">Về chúng tôi</a>
            <a className="font-inter text-xs font-normal text-slate-300 hover:text-white transition-colors" href="#">Điều khoản</a>
            <a className="font-inter text-xs font-normal text-slate-300 hover:text-white transition-colors" href="#">Bảo mật</a>
            <a className="font-inter text-xs font-normal text-slate-300 hover:text-white transition-colors" href="#">Liên hệ</a>
          </div>
        </div>
      </footer>

      {/* CV Modal */}
      {isCvModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-surface w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-low">
              <h2 className="text-2xl font-bold font-headline text-primary">Tạo CV chuyên nghiệp</h2>
              <button 
                onClick={() => setIsCvModalOpen(false)}
                className="w-10 h-10 rounded-full hover:bg-surface-container-highest flex items-center justify-center text-on-surface-variant transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              <div>
                <label className="block text-sm font-bold text-on-surface mb-2">Thông tin cá nhân</label>
                <textarea 
                  value={cvData.personalInfo}
                  onChange={(e) => setCvData({...cvData, personalInfo: e.target.value})}
                  placeholder="Họ tên, email, số điện thoại, địa chỉ, mục tiêu nghề nghiệp..."
                  className="w-full p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all min-h-[100px]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-on-surface mb-2">Kỹ năng</label>
                <textarea 
                  value={cvData.skills}
                  onChange={(e) => setCvData({...cvData, skills: e.target.value})}
                  placeholder="Kỹ năng chuyên môn, kỹ năng mềm, ngoại ngữ..."
                  className="w-full p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all min-h-[100px]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-on-surface mb-2">Học vấn</label>
                <textarea 
                  value={cvData.education}
                  onChange={(e) => setCvData({...cvData, education: e.target.value})}
                  placeholder="Trường đại học, chuyên ngành, GPA, chứng chỉ..."
                  className="w-full p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all min-h-[100px]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-on-surface mb-2">Kinh nghiệm làm việc</label>
                <textarea 
                  value={cvData.experience}
                  onChange={(e) => setCvData({...cvData, experience: e.target.value})}
                  placeholder="Các dự án đã tham gia, công việc bán thời gian, hoạt động ngoại khóa..."
                  className="w-full p-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all min-h-[100px]"
                />
              </div>
            </div>
            
            <div className="p-6 border-t border-outline-variant/20 bg-surface-container-lowest flex justify-end gap-4">
              <button 
                onClick={() => setIsCvModalOpen(false)}
                className="px-6 py-3 rounded-xl font-bold text-on-surface-variant hover:bg-surface-container-low transition-colors"
              >
                Hủy
              </button>
              <button 
                onClick={() => {
                  alert('CV đã được lưu thành công!');
                  setIsCvModalOpen(false);
                }}
                className="px-6 py-3 rounded-xl font-bold bg-primary text-on-primary hover:bg-primary/90 shadow-md hover:shadow-lg transition-all"
              >
                Lưu CV
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
