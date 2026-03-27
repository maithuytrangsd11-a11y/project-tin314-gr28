import React from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';

export default function PostJob() {
  const { currentUser } = useAuth();

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-inter">
      <Navbar />
      {/* Main Content */}
      <main className="flex-1 pt-28 pb-16 px-4 sm:px-8 max-w-4xl mx-auto w-full">
        {/* Header */}
        <div className="mb-8">
          <a className="inline-flex items-center gap-2 text-sm font-bold text-on-surface-variant hover:text-primary transition-colors mb-4" href="/employer/dashboard">
            <span className="material-symbols-outlined text-base">arrow_back</span> Quay lại Dashboard
          </a>
          <h1 className="text-3xl md:text-4xl font-black text-primary font-headline tracking-tight">Đăng tin tuyển dụng mới</h1>
          <p className="text-on-surface-variant mt-2 text-lg">Điền thông tin chi tiết để thu hút những ứng viên phù hợp nhất.</p>
        </div>
        {/* Form Container */}
        <div className="bg-surface-container-lowest rounded-3xl shadow-sm border border-surface-container-low p-6 md:p-10">
          <form className="space-y-8">
            {/* Section 1: Thông tin cơ bản */}
            <section>
              <h2 className="text-xl font-extrabold text-[#1B263B] font-headline border-b border-surface-container-low pb-3 mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">info</span> Thông tin cơ bản
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-bold text-on-surface mb-2" htmlFor="job-title">Tiêu đề công việc <span className="text-error">*</span></label>
                  <input className="w-full px-4 py-3 bg-surface-container-low border border-surface-container-high rounded-xl focus:ring-2 focus:ring-secondary/40 focus:border-secondary outline-none transition-all" id="job-title" placeholder="VD: Thực tập sinh Marketing, Business Analyst Intern..." required type="text" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-on-surface mb-2" htmlFor="job-category">Ngành nghề <span className="text-error">*</span></label>
                  <select className="w-full px-4 py-3 bg-surface-container-low border border-surface-container-high rounded-xl focus:ring-2 focus:ring-secondary/40 focus:border-secondary outline-none transition-all appearance-none" id="job-category" required>
                    <option disabled selected value="">Chọn ngành nghề</option>
                    <option value="marketing">Marketing / Truyền thông</option>
                    <option value="finance">Tài chính / Ngân hàng</option>
                    <option value="logistics">Logistics / Xuất nhập khẩu</option>
                    <option value="it">IT / Phần mềm</option>
                    <option value="hr">Nhân sự</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-on-surface mb-2" htmlFor="job-type">Hình thức làm việc <span className="text-error">*</span></label>
                  <select className="w-full px-4 py-3 bg-surface-container-low border border-surface-container-high rounded-xl focus:ring-2 focus:ring-secondary/40 focus:border-secondary outline-none transition-all appearance-none" id="job-type" required>
                    <option disabled selected value="">Chọn hình thức</option>
                    <option value="fulltime">Toàn thời gian (Full-time)</option>
                    <option value="parttime">Bán thời gian (Part-time)</option>
                    <option value="remote">Làm việc từ xa (Remote)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-on-surface mb-2" htmlFor="job-location">Địa điểm làm việc <span className="text-error">*</span></label>
                  <input className="w-full px-4 py-3 bg-surface-container-low border border-surface-container-high rounded-xl focus:ring-2 focus:ring-secondary/40 focus:border-secondary outline-none transition-all" id="job-location" placeholder="VD: Quận 1, TP.HCM" required type="text" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-on-surface mb-2" htmlFor="job-deadline">Hạn nộp hồ sơ <span className="text-error">*</span></label>
                  <input className="w-full px-4 py-3 bg-surface-container-low border border-surface-container-high rounded-xl focus:ring-2 focus:ring-secondary/40 focus:border-secondary outline-none transition-all" id="job-deadline" required type="date" />
                </div>
              </div>
            </section>
            {/* Section 2: Chi tiết công việc */}
            <section>
              <h2 className="text-xl font-extrabold text-[#1B263B] font-headline border-b border-surface-container-low pb-3 mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">description</span> Chi tiết công việc
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-on-surface mb-2" htmlFor="job-description">Mô tả công việc <span className="text-error">*</span></label>
                  <textarea className="w-full px-4 py-3 bg-surface-container-low border border-surface-container-high rounded-xl focus:ring-2 focus:ring-secondary/40 focus:border-secondary outline-none transition-all min-h-[150px] resize-y" id="job-description" placeholder="Mô tả chi tiết các nhiệm vụ và trách nhiệm của vị trí này..." required></textarea>
                </div>
                <div>
                  <label className="block text-sm font-bold text-on-surface mb-2" htmlFor="job-requirements">Yêu cầu ứng viên <span className="text-error">*</span></label>
                  <textarea className="w-full px-4 py-3 bg-surface-container-low border border-surface-container-high rounded-xl focus:ring-2 focus:ring-secondary/40 focus:border-secondary outline-none transition-all min-h-[150px] resize-y" id="job-requirements" placeholder="Các kỹ năng, kinh nghiệm và bằng cấp cần thiết..." required></textarea>
                </div>
                <div>
                  <label className="block text-sm font-bold text-on-surface mb-2" htmlFor="job-benefits">Quyền lợi được hưởng <span className="text-error">*</span></label>
                  <textarea className="w-full px-4 py-3 bg-surface-container-low border border-surface-container-high rounded-xl focus:ring-2 focus:ring-secondary/40 focus:border-secondary outline-none transition-all min-h-[120px] resize-y" id="job-benefits" placeholder="Mức lương, phụ cấp, cơ hội đào tạo..." required></textarea>
                </div>
              </div>
            </section>
            {/* Section 3: Gói hiển thị */}
            <section>
              <h2 className="text-xl font-extrabold text-[#1B263B] font-headline border-b border-surface-container-low pb-3 mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">visibility</span> Tùy chọn hiển thị
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Free Plan */}
                <label className="relative flex flex-col p-5 cursor-pointer bg-surface-container-low rounded-2xl border-2 border-transparent hover:border-outline-variant transition-all has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                  <input className="peer sr-only" name="plan" type="radio" value="free" />
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-black text-on-surface font-headline">Gói Cơ bản</span>
                    <span className="material-symbols-outlined text-on-surface-variant peer-checked:text-primary peer-checked:font-bold">radio_button_unchecked</span>
                  </div>
                  <div className="text-sm text-on-surface-variant mb-3">Hiển thị tiêu chuẩn trong 14 ngày.</div>
                  <div className="mt-auto font-bold text-primary">Miễn phí</div>
                </label>
                {/* Pro Plan */}
                <label className="relative flex flex-col p-5 cursor-pointer bg-surface-container-low rounded-2xl border-2 border-transparent hover:border-outline-variant transition-all has-[:checked]:border-secondary has-[:checked]:bg-secondary/5">
                  <input className="peer sr-only" defaultChecked name="plan" type="radio" value="pro" />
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
                  <input className="peer sr-only" name="plan" type="radio" value="premium" />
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
            <div className="pt-6 border-t border-surface-container-low flex flex-col sm:flex-row justify-end gap-4">
              <button className="px-6 py-3 rounded-xl font-bold text-on-surface-variant hover:bg-surface-container-high transition-colors" type="button">Lưu nháp</button>
              <button className="px-8 py-3 rounded-xl font-black text-white bg-gradient-to-r from-primary to-primary-container shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2" type="submit">
                <span className="material-symbols-outlined text-xl">send</span> Đăng tin ngay
              </button>
            </div>
          </form>
        </div>
      </main>
      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 mt-auto">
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
