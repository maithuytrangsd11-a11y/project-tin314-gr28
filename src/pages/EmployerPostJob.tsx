import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';
import { useJobs } from '../contexts/JobsContext';
import { useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function EmployerPostJob() {
  const { currentUser, logout } = useAuth();
  const { addLocalJob } = useJobs();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    industry: '',
    location: '',
    type: 'fulltime',
    salary: '',
    deadline: '',
    description: '',
    requirements: '',
    benefits: '',
    plan: 'free',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Get session data
  const employerSession = localStorage.getItem('employer_session');
  const legacySession = localStorage.getItem('user_session');
  const sessionStr = employerSession || legacySession;
  const userData = sessionStr ? JSON.parse(sessionStr) : null;
  const displayName = userData?.name || currentUser?.email?.split('@')[0] || 'Nhà tuyển dụng';
  const companyName = userData?.companyName || displayName;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent, status: 'active' | 'draft' = 'active') => {
    e.preventDefault();
    if (!currentUser) return;

    setIsSubmitting(true);
    setError('');

    try {
      const newJob = {
        ...formData,
        authorId: currentUser.uid,
        company: companyName,
        createdAt: serverTimestamp(),
        status: status,
      };
      const docRef = await addDoc(collection(db, 'jobs'), newJob);
      if (status === 'active') {
        addLocalJob({ id: docRef.id, ...newJob, createdAt: { toMillis: () => Date.now() } });
      }
      alert(status === 'active' ? 'Đăng tin tuyển dụng thành công!' : 'Lưu nháp thành công!');
      navigate('/employer/dashboard');
    } catch (err: any) {
      console.error('Error adding document: ', err);
      setError('Đã xảy ra lỗi khi đăng tin. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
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
            <div className="overflow-hidden">
              <h3 className="text-lg font-bold text-[#1B263B] font-headline leading-tight truncate">{displayName}</h3>
              <p className="text-xs text-[#008080] font-bold uppercase tracking-wider">Premium Plan</p>
            </div>
          </div>
          <nav className="flex-1 flex flex-col gap-1">
            <a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 rounded-xl font-headline font-semibold hover:translate-x-1 transition-transform duration-200 ease-out" href="/employer/dashboard">
              <span className="material-symbols-outlined">dashboard</span>
              <span>Tổng quan</span>
            </a>
            <a className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-900 text-[#008080] shadow-sm rounded-xl font-headline font-bold duration-200 ease-out" href="/employer/post-job">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>add_circle</span>
              <span>Đăng tin mới</span>
            </a>
            <a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 rounded-xl font-headline font-semibold hover:translate-x-1 transition-transform duration-200 ease-out" href="#">
              <span className="material-symbols-outlined">work</span>
              <span>Quản lý tin đăng</span>
            </a>
            <a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 rounded-xl font-headline font-semibold hover:translate-x-1 transition-transform duration-200 ease-out" href="#">
              <span className="material-symbols-outlined">group</span>
              <span>Hồ sơ ứng viên</span>
            </a>
            <a className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 rounded-xl font-headline font-semibold hover:translate-x-1 transition-transform duration-200 ease-out" href="/pricing">
              <span className="material-symbols-outlined">stars</span>
              <span>Bảng giá / Nâng cấp gói</span>
            </a>
          </nav>
          <div className="mt-auto flex flex-col gap-1 border-t border-slate-200 dark:border-slate-800 pt-4">
            <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-error hover:bg-error-container/20 rounded-xl font-headline font-semibold transition-transform duration-200 ease-out">
              <span className="material-symbols-outlined">logout</span>
              <span>Đăng xuất</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 bg-surface-container-lowest">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8">
              <h1 className="text-3xl font-extrabold text-primary font-headline tracking-tight mb-2">Đăng tin tuyển dụng mới</h1>
              <p className="text-on-surface-variant">Điền thông tin chi tiết để thu hút những ứng viên phù hợp nhất.</p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Basic Info */}
              <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-outline-variant/10">
                <h2 className="text-xl font-bold text-primary font-headline mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">info</span>
                  Thông tin cơ bản
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-on-surface mb-2">Tiêu đề công việc <span className="text-error">*</span></label>
                    <input 
                      type="text" 
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface focus:ring-2 focus:ring-secondary/50 focus:border-secondary outline-none transition-all"
                      placeholder="VD: Thực tập sinh Marketing, Lập trình viên Frontend..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-on-surface mb-2">Ngành nghề <span className="text-error">*</span></label>
                    <select 
                      name="industry"
                      value={formData.industry}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface focus:ring-2 focus:ring-secondary/50 focus:border-secondary outline-none transition-all"
                    >
                      <option value="">Chọn ngành nghề</option>
                      <option value="IT - Phần mềm">IT - Phần mềm</option>
                      <option value="Marketing / PR">Marketing / PR</option>
                      <option value="Kinh doanh / Bán hàng">Kinh doanh / Bán hàng</option>
                      <option value="Tài chính / Kế toán">Tài chính / Kế toán</option>
                      <option value="Nhân sự">Nhân sự</option>
                      <option value="Thiết kế / Nghệ thuật">Thiết kế / Nghệ thuật</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-on-surface mb-2">Hình thức làm việc <span className="text-error">*</span></label>
                    <select 
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface focus:ring-2 focus:ring-secondary/50 focus:border-secondary outline-none transition-all"
                    >
                      <option value="Toàn thời gian">Toàn thời gian</option>
                      <option value="Bán thời gian">Bán thời gian</option>
                      <option value="Thực tập">Thực tập</option>
                      <option value="Làm từ xa">Làm từ xa</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-on-surface mb-2">Địa điểm làm việc <span className="text-error">*</span></label>
                    <input 
                      type="text" 
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface focus:ring-2 focus:ring-secondary/50 focus:border-secondary outline-none transition-all"
                      placeholder="VD: Hà Nội, TP. Hồ Chí Minh..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-on-surface mb-2">Mức lương</label>
                    <input 
                      type="text" 
                      name="salary"
                      value={formData.salary}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface focus:ring-2 focus:ring-secondary/50 focus:border-secondary outline-none transition-all"
                      placeholder="VD: 5 - 10 triệu, Thỏa thuận..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-on-surface mb-2">Hạn nộp hồ sơ <span className="text-error">*</span></label>
                    <input 
                      type="date" 
                      name="deadline"
                      value={formData.deadline}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface focus:ring-2 focus:ring-secondary/50 focus:border-secondary outline-none transition-all"
                    />
                  </div>
                </div>
              </section>

              {/* Detailed Description */}
              <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-outline-variant/10">
                <h2 className="text-xl font-bold text-primary font-headline mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">description</span>
                  Chi tiết công việc
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-on-surface mb-2">Mô tả công việc <span className="text-error">*</span></label>
                    <textarea 
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface focus:ring-2 focus:ring-secondary/50 focus:border-secondary outline-none transition-all resize-y"
                      placeholder="Mô tả chi tiết các công việc ứng viên sẽ thực hiện..."
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-on-surface mb-2">Yêu cầu ứng viên <span className="text-error">*</span></label>
                    <textarea 
                      name="requirements"
                      value={formData.requirements}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface focus:ring-2 focus:ring-secondary/50 focus:border-secondary outline-none transition-all resize-y"
                      placeholder="Các kỹ năng, kinh nghiệm, bằng cấp cần thiết..."
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-on-surface mb-2">Quyền lợi được hưởng</label>
                    <textarea 
                      name="benefits"
                      value={formData.benefits}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant/30 bg-surface focus:ring-2 focus:ring-secondary/50 focus:border-secondary outline-none transition-all resize-y"
                      placeholder="Môi trường làm việc, chế độ bảo hiểm, thưởng..."
                    ></textarea>
                  </div>
                </div>
              </section>

              {/* Plan Selection */}
              <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-outline-variant/10">
                <h2 className="text-xl font-bold text-primary font-headline mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">visibility</span>
                  Tùy chọn hiển thị
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Free Plan */}
                  <label className="relative flex flex-col p-5 cursor-pointer bg-surface-container-low rounded-2xl border-2 border-transparent hover:border-outline-variant transition-all has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <input className="peer sr-only" name="plan" type="radio" value="free" checked={formData.plan === 'free'} onChange={handleChange} />
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-black text-on-surface font-headline">Gói Cơ bản</span>
                      <span className="material-symbols-outlined text-on-surface-variant peer-checked:text-primary peer-checked:font-bold">radio_button_unchecked</span>
                    </div>
                    <div className="text-sm text-on-surface-variant mb-3">Hiển thị tiêu chuẩn trong 14 ngày.</div>
                    <div className="mt-auto font-bold text-primary">Miễn phí</div>
                  </label>
                  {/* Pro Plan */}
                  <label className="relative flex flex-col p-5 cursor-pointer bg-surface-container-low rounded-2xl border-2 border-transparent hover:border-outline-variant transition-all has-[:checked]:border-secondary has-[:checked]:bg-secondary/5">
                    <input className="peer sr-only" name="plan" type="radio" value="pro" checked={formData.plan === 'pro'} onChange={handleChange} />
                    <div className="absolute -top-3 right-4 bg-secondary text-white text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-wider">Khuyên dùng</div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-black text-on-surface font-headline">Gói Pro</span>
                      <span className="material-symbols-outlined text-secondary peer-checked:font-bold">radio_button_checked</span>
                    </div>
                    <div className="text-sm text-on-surface-variant mb-3">Hiển thị nổi bật 30 ngày, ưu tiên tìm kiếm.</div>
                    <div className="mt-auto font-bold text-secondary">Trừ 1 tin Pro</div>
                  </label>
                  {/* Premium Plan */}
                  <label className="relative flex flex-col p-5 cursor-pointer bg-surface-container-low rounded-2xl border-2 border-transparent hover:border-outline-variant transition-all has-[:checked]:border-primary-fixed-dim has-[:checked]:bg-primary-fixed/20">
                    <input className="peer sr-only" name="plan" type="radio" value="premium" checked={formData.plan === 'premium'} onChange={handleChange} />
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-black text-on-surface font-headline">Gói Premium</span>
                      <span className="material-symbols-outlined text-on-surface-variant peer-checked:text-primary-fixed-dim peer-checked:font-bold">radio_button_unchecked</span>
                    </div>
                    <div className="text-sm text-on-surface-variant mb-3">Ghim trang chủ 7 ngày, gửi email đến ứng viên.</div>
                    <div className="mt-auto font-bold text-primary-fixed-dim">Cần nâng cấp</div>
                  </label>
                </div>
              </section>

              {/* Actions */}
              {error && (
                <div className="bg-error-container text-on-error-container p-4 rounded-xl text-sm font-bold">
                  {error}
                </div>
              )}
              <div className="flex justify-end gap-4">
                <button 
                  type="button"
                  onClick={(e) => handleSubmit(e, 'draft')}
                  disabled={isSubmitting}
                  className="px-8 py-3 rounded-xl font-bold text-on-surface-variant bg-surface-container hover:bg-surface-container-high transition-colors disabled:opacity-50"
                >
                  Lưu nháp
                </button>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 rounded-xl font-bold text-white bg-secondary hover:bg-on-secondary-fixed-variant transition-colors shadow-lg shadow-secondary/20 disabled:opacity-50 flex items-center gap-2"
                >
                  {isSubmitting ? <span className="material-symbols-outlined animate-spin">progress_activity</span> : null}
                  Đăng tin tuyển dụng
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
