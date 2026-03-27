import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';
import { useJobs } from '../contexts/JobsContext';
import { db } from '../firebase';
import { collection, query, where, onSnapshot, orderBy, doc, deleteDoc, addDoc, serverTimestamp } from 'firebase/firestore';

export default function EmployerDashboard() {
  const { currentUser, logout } = useAuth();
  const { addLocalJob } = useJobs();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const activeJobsCount = jobs.filter(job => job.status === 'active').length;

  const handleDeleteJob = async (jobId: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa tin tuyển dụng này?')) {
      try {
        await deleteDoc(doc(db, 'jobs', jobId));
        // The onSnapshot listener will automatically update the state
      } catch (error) {
        console.error("Error deleting job:", error);
        alert('Có lỗi xảy ra khi xóa tin. Vui lòng thử lại.');
      }
    }
  };

  const seedJobs = async () => {
    if (!currentUser) return;
    setLoading(true);
    try {
      const sampleJobs = [
        {
          title: 'Thực tập sinh Marketing',
          company: 'VinFast Việt Nam',
          companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCopz7NFzR78MZPuDRprv-QpZYL_TiovSIchX58jsIVNXp_vZ_yDJ4Oysbnb31rU_3Ga9dbGUtYSAJM1suGbT9SXH0ffoh5s9UDFqtZqsmJ2V_FRcBfFMYYGwrq3CksV8G-u7Ok4pZPl2mf7bUb2FBHAM_VSObcaCIfhZ_qRU1stqF5XQwn8rpGaIaFvnRXxx4vZYb_xYGg2y48uEVX1iRCMY-eaADCzpZfMHI5YxE1Y99bBlyIRvdg5BBppAGdSNG78LF6_I8IQOjU',
          industry: 'Marketing / PR',
          location: 'Hà Nội',
          type: 'Thực tập',
          salary: '3 - 5 triệu',
          deadline: '2024-12-31',
          description: 'Hỗ trợ lên kế hoạch và triển khai các chiến dịch truyền thông cho dòng xe điện mới. Phối hợp với team content để sản xuất nội dung trên các nền tảng mạng xã hội.',
          requirements: 'Sinh viên năm 3, 4 chuyên ngành Marketing hoặc liên quan. Tiếng Anh giao tiếp tốt. Có khả năng viết lách và sáng tạo.',
          benefits: 'Hỗ trợ lương thực tập. Môi trường làm việc chuyên nghiệp, năng động. Cơ hội trở thành nhân viên chính thức.',
          plan: 'pro',
          authorId: currentUser.uid,
          createdAt: serverTimestamp(),
          status: 'active'
        },
        {
          title: 'Thực tập sinh Phân tích Dữ liệu',
          company: 'Techcombank',
          companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcRyrUMjUcZ9BzyyRnz66PeDDygqUL6C2KvBi8XCFhzvAldya9uyLgvs_LcIMPd2fm83iHV_Yt419IQKoKxgDcLm5kPoWNppqtUd-eSOQ1cEkSpy8yLMD2Po733vGvtiZJ-Tpref2PdEqeRcmp1t9HSGQS3p0k9DjC3DoLO1FMygEVI4DoaKhLXwRD_UdKDTy2zKi8CBgps8VxEQq0gPkh7VdVirfR1whr0MznFb8Tp39NBwuBUeODXqj7Nh4nSVgvu53Kfy26G2y9',
          industry: 'Tài chính / Kế toán',
          location: 'TP. Hồ Chí Minh',
          type: 'Thực tập',
          salary: 'Thỏa thuận',
          deadline: '2024-11-15',
          description: 'Hỗ trợ thu thập và xử lý dữ liệu khách hàng. Xây dựng các báo cáo dashboard trên Power BI. Tham gia vào các dự án tối ưu hóa quy trình vận hành.',
          requirements: 'Sinh viên chuyên ngành Toán tin, Kinh tế đối ngoại hoặc CNTT. Biết sử dụng SQL cơ bản. Tư duy logic tốt.',
          benefits: 'Được đào tạo bài bản về Data Analytics. Phụ cấp ăn trưa và gửi xe. Môi trường làm việc hiện đại.',
          plan: 'premium',
          authorId: currentUser.uid,
          createdAt: serverTimestamp(),
          status: 'active'
        },
        {
          title: 'Thực tập sinh Nhân sự (HR Intern)',
          company: 'Shopee Việt Nam',
          companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiPlfb5FXSAuF79hkvC1Nid3OZUqVM9TutLH2S-5JKDTYiFz_tMHKeEERtjMqi23crrrUsOrNTWQPpSL2huVbPTGkHvIYyhx41FMzPbCjJp4npiWGb_0Ui2AuLMfqqP-xDnoXSQiXg_SC2oobW62SolvZk1esS6K-XB4CfJAs49C7HxMZ9vkByNbCP1WZlpBEoGIdPaKFZMJq_NVSngDhum50j4eoR2f7VgUg9LuayNykw4WCtuxDN3IJ1aPEhKYgm8ckLBDUxBkuL',
          industry: 'Nhân sự',
          location: 'Hà Nội',
          type: 'Thực tập',
          salary: '4 triệu',
          deadline: '2024-10-30',
          description: 'Hỗ trợ quy trình tuyển dụng: đăng tin, lọc hồ sơ, sắp xếp lịch phỏng vấn. Tham gia tổ chức các hoạt động gắn kết nhân viên (Employer Branding).',
          requirements: 'Yêu thích lĩnh vực nhân sự. Kỹ năng giao tiếp và sắp xếp công việc tốt. Nhanh nhẹn, ham học hỏi.',
          benefits: 'Trải nghiệm môi trường E-commerce hàng đầu. Quà tặng từ Shopee. Team building hàng tháng.',
          plan: 'free',
          authorId: currentUser.uid,
          createdAt: serverTimestamp(),
          status: 'active'
        }
      ];

      for (const job of sampleJobs) {
        await addDoc(collection(db, 'jobs'), job);
      }
      alert('Đã tạo dữ liệu mẫu thành công!');
    } catch (error) {
      console.error("Error seeding jobs:", error);
      alert('Có lỗi xảy ra khi tạo dữ liệu mẫu.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Middleware check for employer role
    const employerSession = localStorage.getItem('employer_session');
    const studentSession = localStorage.getItem('student_session');
    const legacySession = localStorage.getItem('user_session');

    let userData = null;
    if (employerSession) userData = JSON.parse(employerSession);
    else if (legacySession) userData = JSON.parse(legacySession);
    
    const studentData = studentSession ? JSON.parse(studentSession) : null;

    if (!currentUser && !userData) {
      if (studentData) {
        navigate('/student/dashboard');
      } else {
        navigate('/auth');
      }
      return;
    }

    const userRole = userData?.role === 'recruiter' ? 'employer' : userData?.role;
    if (userRole === 'student') {
      navigate('/student/dashboard');
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    if (!currentUser) return;
    
    // Skip Firestore query for mock users as they don't have Firebase Auth
    if (currentUser.uid.startsWith('mock_uid_')) {
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, 'jobs'),
      where('authorId', '==', currentUser.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const jobsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      const sortedJobs = jobsData.sort((a, b) => {
        const timeA = a.createdAt && typeof a.createdAt.toMillis === 'function' ? a.createdAt.toMillis() : (a.createdAt || Date.now());
        const timeB = b.createdAt && typeof b.createdAt.toMillis === 'function' ? b.createdAt.toMillis() : (b.createdAt || Date.now());
        return timeB - timeA;
      });
      
      setJobs(sortedJobs);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching jobs:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const employerSession = localStorage.getItem('employer_session');
  const legacySession = localStorage.getItem('user_session');
  const userData = employerSession ? JSON.parse(employerSession) : (legacySession ? JSON.parse(legacySession) : null);
  const displayName = userData?.name || currentUser?.email?.split('@')[0] || 'Nhà tuyển dụng';

  const [quickPost, setQuickPost] = useState({
    title: '',
    industry: '',
    description: '',
    type: 'Thực tập'
  });

  const handleQuickPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    
    try {
      const newJob = {
        ...quickPost,
        company: userData?.companyName || 'Công ty của tôi',
        companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCopz7NFzR78MZPuDRprv-QpZYL_TiovSIchX58jsIVNXp_vZ_yDJ4Oysbnb31rU_3Ga9dbGUtYSAJM1suGbT9SXH0ffoh5s9UDFqtZqsmJ2V_FRcBfFMYYGwrq3CksV8G-u7Ok4pZPl2mf7bUb2FBHAM_VSObcaCIfhZ_qRU1stqF5XQwn8rpGaIaFvnRXxx4vZYb_xYGg2y48uEVX1iRCMY-eaADCzpZfMHI5YxE1Y99bBlyIRvdg5BBppAGdSNG78LF6_I8IQOjU',
        location: 'Hà Nội',
        salary: 'Thỏa thuận',
        deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        requirements: 'Đang cập nhật',
        benefits: 'Đang cập nhật',
        authorId: currentUser.uid,
        createdAt: serverTimestamp(),
        status: 'active',
        plan: 'free'
      };
      const docRef = await addDoc(collection(db, 'jobs'), newJob);
      addLocalJob({ id: docRef.id, ...newJob, createdAt: { toMillis: () => Date.now() } });
      setQuickPost({ title: '', industry: '', description: '', type: 'Thực tập' });
      alert('Đã đăng tin thành công!');
    } catch (error) {
      console.error("Error quick posting job:", error);
      alert('Có lỗi xảy ra khi đăng tin.');
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1 pt-20">
        {/* SideNavBar */}
        <aside className="hidden lg:flex flex-col p-6 gap-2 h-[calc(100vh-80px)] w-72 bg-slate-50 dark:bg-slate-950 sticky top-20 z-40">
          <div className="flex items-center gap-3 px-2 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary-container flex items-center justify-center text-white font-black text-xl uppercase">
              {displayName.charAt(0)}
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#1B263B] font-headline leading-tight">{displayName}</h3>
              <p className="text-xs text-[#008080] font-bold uppercase tracking-wider">Premium Plan</p>
            </div>
          </div>
          <nav className="flex-1 flex flex-col gap-1">
            <Link className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 rounded-xl font-headline font-semibold hover:translate-x-1 transition-transform duration-200 ease-out" to="/">
              <span className="material-symbols-outlined">home</span>
              <span>Trang chủ</span>
            </Link>
            <a className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-900 text-[#008080] shadow-sm rounded-xl font-headline font-bold duration-200 ease-out" href="#">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>assignment</span>
              <span>Tin tuyển dụng của tôi</span>
            </a>
            <Link className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 rounded-xl font-headline font-semibold hover:translate-x-1 transition-transform duration-200 ease-out" to="/employer/post-job">
              <span className="material-symbols-outlined">add_circle</span>
              <span>Đăng tin mới</span>
            </Link>
            <Link className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 rounded-xl font-headline font-semibold hover:translate-x-1 transition-transform duration-200 ease-out" to="/pricing">
              <span className="material-symbols-outlined">stars</span>
              <span>Bảng giá / Nâng cấp gói</span>
            </Link>
            <a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 rounded-xl font-headline font-semibold hover:translate-x-1 transition-transform duration-200 ease-out" href="#">
              <span className="material-symbols-outlined">person</span>
              <span>Thông tin tài khoản</span>
            </a>
          </nav>
          <div className="mt-auto flex flex-col gap-1 border-t border-slate-200 dark:border-slate-800 pt-4">
            <a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 rounded-xl font-headline font-semibold transition-transform duration-200 ease-out" href="#">
              <span className="material-symbols-outlined">help</span>
              <span>Trợ giúp</span>
            </a>
            <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-error hover:bg-error-container/20 rounded-xl font-headline font-semibold transition-transform duration-200 ease-out">
              <span className="material-symbols-outlined">logout</span>
              <span>Đăng xuất</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 bg-surface">
          {/* Header */}
          <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-surface-container-low flex items-center justify-center overflow-hidden">
                  <img alt="Company Logo" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCopz7NFzR78MZPuDRprv-QpZYL_TiovSIchX58jsIVNXp_vZ_yDJ4Oysbnb31rU_3Ga9dbGUtYSAJM1suGbT9SXH0ffoh5s9UDFqtZqsmJ2V_FRcBfFMYYGwrq3CksV8G-u7Ok4pZPl2mf7bUb2FBHAM_VSObcaCIfhZ_qRU1stqF5XQwn8rpGaIaFvnRXxx4vZYb_xYGg2y48uEVX1iRCMY-eaADCzpZfMHI5YxE1Y99bBlyIRvdg5BBppAGdSNG78LF6_I8IQOjU" />
                </div>
                <div>
                  <h1 className="text-3xl font-extrabold text-primary font-headline tracking-tight">{displayName}</h1>
                  <p className="text-on-surface-variant font-medium">Quản lý tin tuyển dụng và tiếp cận sinh viên hiệu quả hơn</p>
                </div>
              </div>
            </div>
            {/* Current Plan Card */}
            <div className="bg-surface-container-low p-5 rounded-2xl shadow-sm max-w-sm w-full">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">Gói hiện tại: <span className="text-secondary">Pro</span></span>
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              </div>
              <div className="mb-4">
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-on-surface">Bạn đã sử dụng {activeJobsCount}/15 tin</span>
                  <span className="text-on-surface-variant">{Math.round((activeJobsCount / 15) * 100)}%</span>
                </div>
                <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                  <div className="bg-secondary h-full rounded-full" style={{ width: `${(activeJobsCount / 15) * 100}%` }}></div>
                </div>
              </div>
              <button onClick={() => alert('Tính năng đang được phát triển!')} className="w-full py-2 bg-secondary-container text-on-secondary-container font-bold rounded-xl hover:opacity-90 transition-opacity">Nâng cấp ngay</button>
            </div>
          </header>

          {/* Quick Post Form */}
          <section className="bg-surface-container-low rounded-3xl p-8 mb-10">
            <h2 className="text-xl font-extrabold text-primary font-headline tracking-tight mb-6">Đăng tin thực tập mới</h2>
            <form onSubmit={handleQuickPost} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-on-surface-variant">Tiêu đề công việc</label>
                <input 
                  required
                  value={quickPost.title}
                  onChange={e => setQuickPost({...quickPost, title: e.target.value})}
                  className="w-full px-4 py-3 bg-surface-container-lowest rounded-xl border-none focus:ring-2 focus:ring-secondary/40" 
                  placeholder="VD: Thực tập sinh Marketing" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-on-surface-variant">Ngành nghề</label>
                <input 
                  required
                  value={quickPost.industry}
                  onChange={e => setQuickPost({...quickPost, industry: e.target.value})}
                  className="w-full px-4 py-3 bg-surface-container-lowest rounded-xl border-none focus:ring-2 focus:ring-secondary/40" 
                  placeholder="VD: Marketing / PR" 
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-bold text-on-surface-variant">Mô tả ngắn gọn</label>
                <textarea 
                  required
                  value={quickPost.description}
                  onChange={e => setQuickPost({...quickPost, description: e.target.value})}
                  className="w-full px-4 py-3 bg-surface-container-lowest rounded-xl border-none focus:ring-2 focus:ring-secondary/40 h-24 resize-none" 
                  placeholder="Mô tả công việc và yêu cầu cơ bản..." 
                />
              </div>
              <div className="flex items-center justify-between md:col-span-2">
                <div className="flex gap-4">
                  {['Thực tập', 'Part-time', 'Full-time'].map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setQuickPost({...quickPost, type})}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        quickPost.type === type 
                          ? 'bg-secondary text-white' 
                          : 'bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
                <button type="submit" className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-container transition-all flex items-center gap-2">
                  <span className="material-symbols-outlined">send</span>
                  Đăng tin ngay
                </button>
              </div>
            </form>
          </section>

          {/* Stats Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <div className="bg-surface-container-low p-6 rounded-2xl shadow-sm border-l-4 border-secondary transition-all hover:scale-[1.02] duration-300">
              <div className="flex justify-between items-start mb-4">
                <span className="text-on-surface-variant font-bold text-sm">Tin đang hoạt động</span>
                <div className="bg-secondary/10 p-2 rounded-lg text-secondary">
                  <span className="material-symbols-outlined">campaign</span>
                </div>
              </div>
              <div className="text-3xl font-black text-primary font-headline">{activeJobsCount < 10 ? `0${activeJobsCount}` : activeJobsCount}</div>
              <div className="text-xs text-green-600 font-bold mt-1 flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">trending_up</span> +2 tuần này
              </div>
            </div>
            <div className="bg-surface-container-low p-6 rounded-2xl shadow-sm border-l-4 border-[#1B263B] transition-all hover:scale-[1.02] duration-300">
              <div className="flex justify-between items-start mb-4">
                <span className="text-on-surface-variant font-bold text-sm">Lượt xem</span>
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <span className="material-symbols-outlined">visibility</span>
                </div>
              </div>
              <div className="text-3xl font-black text-primary font-headline">1,248</div>
              <div className="text-xs text-green-600 font-bold mt-1 flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">trending_up</span> +12% vs tháng trước
              </div>
            </div>
            <div className="bg-surface-container-low p-6 rounded-2xl shadow-sm border-l-4 border-tertiary-fixed-dim transition-all hover:scale-[1.02] duration-300">
              <div className="flex justify-between items-start mb-4">
                <span className="text-on-surface-variant font-bold text-sm">Ứng viên quan tâm</span>
                <div className="bg-tertiary-fixed/30 p-2 rounded-lg text-on-tertiary-fixed-variant">
                  <span className="material-symbols-outlined">group</span>
                </div>
              </div>
              <div className="text-3xl font-black text-primary font-headline">42</div>
              <div className="text-xs text-on-surface-variant font-bold mt-1">Sẵn sàng phỏng vấn</div>
            </div>
            <div className="bg-gradient-to-br from-primary to-primary-container p-6 rounded-2xl shadow-xl transition-all hover:scale-[1.02] duration-300">
              <div className="flex justify-between items-start mb-4">
                <span className="text-white/70 font-bold text-sm">Gói hiện tại</span>
                <div className="bg-white/10 p-2 rounded-lg text-white">
                  <span className="material-symbols-outlined">workspace_premium</span>
                </div>
              </div>
              <div className="text-3xl font-black text-white font-headline">PRO</div>
              <div className="text-xs text-white/60 font-bold mt-1">Hết hạn: 24/12/2024</div>
            </div>
          </section>

          {/* Job Management */}
          <section className="bg-surface-container-low rounded-3xl shadow-sm overflow-hidden mb-10">
            <div className="px-8 py-6 border-b border-surface-container-low flex justify-between items-center">
              <h2 className="text-xl font-extrabold text-primary font-headline tracking-tight">Quản lý tin tuyển dụng</h2>
              <div className="flex gap-3">
                <button 
                  onClick={seedJobs}
                  disabled={loading}
                  className="bg-secondary/10 text-secondary px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-secondary hover:text-white transition-all disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-sm">database</span> Tạo dữ liệu mẫu
                </button>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">search</span>
                  <input className="pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-xl text-sm focus:ring-2 focus:ring-secondary/40 w-64" placeholder="Tìm kiếm tin..." type="text" />
                </div>
                <button onClick={() => alert('Tính năng đang được phát triển!')} className="bg-surface-container-high px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">filter_list</span> Lọc
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-container-low text-on-surface-variant text-xs uppercase tracking-widest font-bold">
                    <th className="px-8 py-4">Tiêu đề công việc</th>
                    <th className="px-6 py-4">Ngày đăng</th>
                    <th className="px-6 py-4">Trạng thái</th>
                    <th className="px-6 py-4">Gói áp dụng</th>
                    <th className="px-6 py-4 text-center">Lượt xem</th>
                    <th className="px-8 py-4 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low">
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="px-8 py-8 text-center text-on-surface-variant">
                        Đang tải dữ liệu...
                      </td>
                    </tr>
                  ) : jobs.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-8 py-8 text-center text-on-surface-variant">
                        Bạn chưa đăng tin tuyển dụng nào.
                      </td>
                    </tr>
                  ) : (
                    jobs.map((job) => (
                      <tr key={job.id} className="hover:bg-surface-container-low/50 transition-colors group">
                        <td className="px-8 py-5">
                          <div>
                            <div className="font-bold text-primary group-hover:text-secondary transition-colors cursor-pointer">{job.title}</div>
                            <div className="text-xs text-on-surface-variant">{job.industry} - {job.location}</div>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-sm text-on-surface-variant font-medium">
                          {job.createdAt?.toDate ? job.createdAt.toDate().toLocaleDateString('vi-VN') : 'Đang cập nhật'}
                        </td>
                        <td className="px-6 py-5">
                          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                            job.status === 'active' ? 'bg-green-100 text-green-700' : 
                            job.status === 'draft' ? 'bg-yellow-100 text-yellow-700' : 
                            'bg-gray-100 text-gray-700'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              job.status === 'active' ? 'bg-green-600' : 
                              job.status === 'draft' ? 'bg-yellow-600' : 
                              'bg-gray-600'
                            }`}></span>
                            {job.status === 'active' ? 'Đang hiển thị' : job.status === 'draft' ? 'Bản nháp' : 'Đã đóng'}
                          </span>
                        </td>
                        <td className="px-6 py-5">
                          <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase ${
                            job.plan === 'premium' ? 'bg-primary-container text-primary-fixed-dim' :
                            job.plan === 'pro' ? 'bg-secondary-container text-on-secondary-container' :
                            'bg-surface-container-high text-on-surface'
                          }`}>
                            {job.plan || 'FREE'}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-center font-bold text-primary">0</td>
                        <td className="px-8 py-5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button 
                              onClick={() => navigate(`/job/${job.id}`)}
                              className="p-2 text-on-surface-variant hover:text-secondary hover:bg-secondary/10 rounded-lg transition-all" 
                              title="Xem chi tiết"
                            >
                              <span className="material-symbols-outlined text-lg">visibility</span>
                            </button>
                            <button onClick={() => alert('Tính năng đang được phát triển!')} className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/5 rounded-lg transition-all" title="Sửa">
                              <span className="material-symbols-outlined text-lg">edit</span>
                            </button>
                            <button 
                              onClick={() => handleDeleteJob(job.id)}
                              className="p-2 text-on-surface-variant hover:text-error hover:bg-error/10 rounded-lg transition-all" 
                              title="Xóa"
                            >
                              <span className="material-symbols-outlined text-lg">delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="px-8 py-4 bg-surface-container-low flex justify-center">
              <button onClick={() => alert('Tính năng đang được phát triển!')} className="text-secondary font-bold text-sm hover:underline">Xem thêm 5 tin tuyển dụng cũ</button>
            </div>
          </section>

          {/* Upgrade Banner */}
          <section className="relative overflow-hidden bg-primary-container rounded-[2rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8 group">
            {/* Abstract BG Elements */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-secondary opacity-20 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700"></div>
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-primary opacity-50 rounded-full blur-3xl"></div>
            <div className="relative z-10 max-w-2xl">
              <div className="inline-block px-4 py-1.5 bg-secondary-container text-on-secondary-container rounded-full text-xs font-black uppercase tracking-widest mb-4">Mở khóa tiềm năng</div>
              <h2 className="text-3xl md:text-4xl font-black text-white font-headline leading-tight mb-4">Nâng cấp lên Premium để dẫn đầu thị trường tuyển dụng</h2>
              <p className="text-primary-fixed-dim text-lg font-medium leading-relaxed">Tin tuyển dụng của bạn sẽ được hiển thị đầu trang, gắn tag nổi bật và tăng 300% khả năng tiếp cận các sinh viên xuất sắc nhất từ FTU.</p>
            </div>
            <div className="relative z-10 shrink-0">
              <button onClick={() => alert('Tính năng đang được phát triển!')} className="bg-secondary text-white px-10 py-5 rounded-2xl text-lg font-black shadow-2xl shadow-secondary/30 transition-all hover:scale-105 active:scale-95 flex items-center gap-3">
                Nâng cấp ngay
                <span className="material-symbols-outlined">rocket_launch</span>
              </button>
            </div>
          </section>
        </main>
      </div>
      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
        <div className="flex flex-col md:flex-row justify-between items-center px-12 py-8 w-full max-w-screen-2xl mx-auto">
          <div className="mb-4 md:mb-0">
            <span className="font-manrope font-bold text-[#1B263B] dark:text-white">FTU Internship Hub</span>
            <span className="mx-2 text-slate-300">|</span>
            <span className="font-inter text-xs text-slate-500 dark:text-slate-400">© 2024 FTU Internship Hub. All rights reserved.</span>
          </div>
          <div className="flex gap-8">
            <a className="text-slate-500 dark:text-slate-400 font-inter text-xs hover:text-[#1B263B] dark:hover:text-white transition-colors" href="#">Liên hệ</a>
            <a className="text-slate-500 dark:text-slate-400 font-inter text-xs hover:text-[#1B263B] dark:hover:text-white transition-colors" href="#">Điều khoản</a>
            <a className="text-slate-500 dark:text-slate-400 font-inter text-xs hover:text-[#1B263B] dark:hover:text-white transition-colors" href="#">Bảo mật</a>
            <a className="text-slate-500 dark:text-slate-400 font-inter text-xs hover:text-[#1B263B] dark:hover:text-white transition-colors" href="#">Hỗ trợ</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
