import React, { useState } from 'react';
import Navbar from '../components/Navbar';

export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState<string>('Pro');

  return (
    <div className="bg-surface font-body text-on-surface selection:bg-secondary-container selection:text-on-secondary-container">
      <Navbar />
      <main className="pt-32 pb-24">
        {/* Hero Section */}
        <header className="max-w-4xl mx-auto text-center px-6 mb-16">
          <h1 className="text-5xl md:text-6xl font-black font-headline text-primary tracking-tight mb-6">Bảng giá đăng tin tuyển dụng</h1>
          <p className="text-xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Lựa chọn gói dịch vụ phù hợp để tiếp cận những sinh viên tài năng nhất từ FTU và các trường đại học hàng đầu.
          </p>
        </header>
        {/* Pricing Cards */}
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {/* Gói Basic */}
          <div 
            onClick={() => setSelectedPlan('Basic')}
            className={`bg-surface-container-lowest p-8 rounded-xl flex flex-col cursor-pointer transition-all duration-300 ${selectedPlan === 'Basic' ? 'ring-2 ring-secondary shadow-xl scale-105 z-10' : 'shadow-[0_32px_64px_-15px_rgba(25,28,29,0.04)] hover:scale-[1.02]'}`}
          >
            <div className="mb-8">
              <h3 className={`font-headline font-extrabold text-xl mb-2 ${selectedPlan === 'Basic' ? 'text-secondary' : 'text-primary'}`}>Gói Basic</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black font-headline text-primary">Miễn phí</span>
              </div>
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              <li className="flex items-center gap-3 text-on-surface-variant">
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span>Đăng tối đa 3 tin/tháng</span>
              </li>
              <li className="flex items-center gap-3 text-on-surface-variant">
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span>Hiển thị cơ bản</span>
              </li>
              <li className="flex items-center gap-3 text-on-surface-variant/50 line-through">
                <span className="material-symbols-outlined">cancel</span>
                <span>Không ưu tiên vị trí</span>
              </li>
            </ul>
            <button onClick={(e) => { e.stopPropagation(); alert('Tính năng thanh toán đang được phát triển!'); }} className={`w-full py-4 rounded-xl font-bold transition-colors ${selectedPlan === 'Basic' ? 'text-white premium-gradient hover:opacity-90' : 'text-secondary bg-secondary-container hover:bg-secondary hover:text-white'}`}>
              {selectedPlan === 'Basic' ? 'Đã chọn gói Basic' : 'Bắt đầu miễn phí'}
            </button>
          </div>
          {/* Gói Standard */}
          <div 
            onClick={() => setSelectedPlan('Standard')}
            className={`bg-surface-container-lowest p-8 rounded-xl relative flex flex-col cursor-pointer transition-all duration-300 ${selectedPlan === 'Standard' ? 'ring-2 ring-secondary shadow-xl scale-105 z-10' : 'shadow-[0_32px_64px_-15px_rgba(25,28,29,0.04)] hover:scale-[1.02]'}`}
          >
            {selectedPlan === 'Standard' && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-white px-4 py-1 rounded-full text-xs font-bold tracking-wider">PHỔ BIẾN NHẤT</div>}
            <div className="mb-8">
              <h3 className={`font-headline font-extrabold text-xl mb-2 ${selectedPlan === 'Standard' ? 'text-secondary' : 'text-primary'}`}>Gói Standard</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black font-headline text-primary">199.000đ</span>
                <span className="text-on-surface-variant font-medium">/tháng</span>
              </div>
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              <li className="flex items-center gap-3 text-on-surface">
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span className="font-semibold">Đăng nhiều tin hơn</span>
              </li>
              <li className="flex items-center gap-3 text-on-surface">
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span>Hiển thị tốt hơn</span>
              </li>
              <li className="flex items-center gap-3 text-on-surface">
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span>Tiếp cận nhiều sinh viên hơn</span>
              </li>
            </ul>
            <button onClick={(e) => { e.stopPropagation(); alert('Tính năng thanh toán đang được phát triển!'); }} className={`w-full py-4 rounded-xl font-bold transition-colors ${selectedPlan === 'Standard' ? 'text-white premium-gradient hover:opacity-90' : 'text-secondary bg-secondary-container hover:bg-secondary hover:text-white'}`}>
              {selectedPlan === 'Standard' ? 'Đã chọn gói Standard' : 'Chọn gói Standard'}
            </button>
          </div>
          {/* Gói Pro */}
          <div 
            onClick={() => setSelectedPlan('Pro')}
            className={`bg-surface-container-lowest p-8 rounded-xl flex flex-col cursor-pointer transition-all duration-300 ${selectedPlan === 'Pro' ? 'ring-2 ring-secondary shadow-xl scale-105 z-10' : 'shadow-[0_32px_64px_-15px_rgba(25,28,29,0.04)] hover:scale-[1.02]'}`}
          >
            <div className="mb-8">
              <h3 className={`font-headline font-extrabold text-xl mb-2 ${selectedPlan === 'Pro' ? 'text-secondary' : 'text-primary'}`}>Gói Pro</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black font-headline text-primary">Liên hệ</span>
              </div>
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              <li className="flex items-center gap-3 text-on-surface-variant">
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
                <span>Tin nổi bật &amp; Badge Premium</span>
              </li>
              <li className="flex items-center gap-3 text-on-surface-variant">
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
                <span>Hiển thị đầu trang</span>
              </li>
              <li className="flex items-center gap-3 text-on-surface-variant">
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>search_check</span>
                <span>Ưu tiên trong kết quả tìm kiếm</span>
              </li>
            </ul>
            <button onClick={(e) => { e.stopPropagation(); alert('Tính năng thanh toán đang được phát triển!'); }} className={`w-full py-4 rounded-xl font-bold transition-colors ${selectedPlan === 'Pro' ? 'text-white premium-gradient hover:opacity-90' : 'text-primary border-2 border-primary hover:bg-primary hover:text-white'}`}>
              {selectedPlan === 'Pro' ? 'Đã chọn gói Pro' : 'Nâng cấp Pro'}
            </button>
          </div>
        </div>
        {/* Comparison Table */}
        <section className="max-w-5xl mx-auto px-6 mb-24">
          <h2 className="text-3xl font-headline font-extrabold text-primary mb-12 text-center">So sánh chi tiết</h2>
          <div className="overflow-hidden bg-surface-container-low rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-primary-container text-white">
                  <th className="p-6 font-headline font-bold">Tính năng</th>
                  <th className="p-6 font-headline font-bold">Free</th>
                  <th className="p-6 font-headline font-bold">Pro</th>
                  <th className="p-6 font-headline font-bold">Premium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20">
                <tr>
                  <td className="p-6 font-medium">Số lượng tin đăng</td>
                  <td className="p-6 text-on-surface-variant">3 tin/tháng</td>
                  <td className="p-6 text-on-surface-variant font-bold">15 tin/tháng</td>
                  <td className="p-6 text-on-surface-variant font-bold">Không giới hạn</td>
                </tr>
                <tr className="bg-surface-container">
                  <td className="p-6 font-medium">Mức độ hiển thị</td>
                  <td className="p-6 text-on-surface-variant">Cơ bản</td>
                  <td className="p-6 text-on-surface-variant">Ưu tiên</td>
                  <td className="p-6 text-on-surface-variant">Cao nhất</td>
                </tr>
                <tr>
                  <td className="p-6 font-medium">Tin nổi bật</td>
                  <td className="p-6"><span className="material-symbols-outlined text-error/30">close</span></td>
                  <td className="p-6 text-on-surface-variant">Có</td>
                  <td className="p-6 text-on-surface-variant">Có + Badge</td>
                </tr>
                <tr className="bg-surface-container">
                  <td className="p-6 font-medium">Ưu tiên đầu trang</td>
                  <td className="p-6"><span className="material-symbols-outlined text-error/30">close</span></td>
                  <td className="p-6"><span className="material-symbols-outlined text-error/30">close</span></td>
                  <td className="p-6 text-secondary font-bold">Có</td>
                </tr>
                <tr>
                  <td className="p-6 font-medium">Hỗ trợ quảng bá</td>
                  <td className="p-6 text-on-surface-variant">Email</td>
                  <td className="p-6 text-on-surface-variant">Email &amp; Chat</td>
                  <td className="p-6 text-on-surface-variant">Quản lý riêng</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        {/* FAQ Section */}
        <section className="max-w-4xl mx-auto px-6 mb-24">
          <h2 className="text-3xl font-headline font-extrabold text-primary mb-12 text-center">Câu hỏi thường gặp</h2>
          <div className="space-y-4">
            <div className="bg-surface-container-lowest p-6 rounded-xl">
              <h3 className="font-bold text-primary mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">help</span>
                Gói Free có giới hạn gì?
              </h3>
              <p className="text-on-surface-variant leading-relaxed">Gói Free cho phép bạn đăng tối đa 3 tin mỗi tháng với hiển thị cơ bản. Đây là lựa chọn tốt cho các doanh nghiệp nhỏ hoặc start-up mới làm quen với nền tảng.</p>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl">
              <h3 className="font-bold text-primary mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">help</span>
                Khi nào nên chọn Pro?
              </h3>
              <p className="text-on-surface-variant leading-relaxed">Bạn nên chọn Pro khi cần tuyển dụng số lượng lớn hơn và muốn tin đăng của mình được ưu tiên hiển thị trước hàng nghìn sinh viên tiềm năng mỗi ngày.</p>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl">
              <h3 className="font-bold text-primary mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">help</span>
                Premium có lợi ích gì?
              </h3>
              <p className="text-on-surface-variant leading-relaxed">Gói Premium cung cấp các giải pháp xây dựng thương hiệu nhà tuyển dụng mạnh mẽ nhất, bao gồm Badge xác thực, vị trí đầu trang và hỗ trợ quảng bá trực tiếp trên các kênh truyền thông của Hub.</p>
            </div>
          </div>
        </section>
        {/* Final CTA */}
        <section className="max-w-7xl mx-auto px-6">
          <div className="premium-gradient p-12 md:p-20 rounded-3xl text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black font-headline mb-6">Đăng tin tuyển dụng ngay hôm nay</h2>
              <p className="text-xl opacity-80 mb-10 max-w-xl mx-auto">Sẵn sàng kết nối với nguồn nhân lực trẻ tài năng? Hãy chọn gói dịch vụ và bắt đầu hành trình tuyển dụng của bạn.</p>
              <button 
                onClick={() => window.location.href = '/auth?role=employer'}
                className="bg-secondary hover:bg-secondary-fixed text-on-secondary px-10 py-5 rounded-2xl font-black font-headline text-lg transition-all hover:scale-105 active:scale-95 shadow-2xl"
              >
                Bắt đầu ngay
              </button>
            </div>
            {/* Abstract patterns */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full -ml-32 -mb-32 blur-3xl"></div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-surface-container-low w-full py-16 px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-7xl mx-auto">
          <div className="space-y-6">
            <div className="font-headline font-bold text-2xl text-primary">FTU Internship Hub</div>
            <p className="text-sm text-on-surface-variant leading-relaxed">Nền tảng kết nối thực tập sinh hàng đầu dành cho sinh viên FTU và các trường kinh tế.</p>
          </div>
          <div>
            <h4 className="font-bold text-primary mb-6">Liên kết nhanh</h4>
            <ul className="space-y-4">
              <li><a className="text-on-surface-variant hover:text-secondary transition-all hover:underline" href="/">Về chúng tôi</a></li>
              <li><a className="text-on-surface-variant hover:text-secondary transition-all hover:underline" href="/jobs">Việc làm</a></li>
              <li><a className="text-on-surface-variant hover:text-secondary transition-all hover:underline" href="#">Hỗ trợ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-primary mb-6">Pháp lý</h4>
            <ul className="space-y-4">
              <li><a className="text-on-surface-variant hover:text-secondary transition-all hover:underline" href="#">Điều khoản dịch vụ</a></li>
              <li><a className="text-on-surface-variant hover:text-secondary transition-all hover:underline" href="#">Chính sách bảo mật</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-primary mb-6">Liên hệ</h4>
            <div className="space-y-4 text-on-surface-variant text-sm">
              <p className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">mail</span> contact@ftuhub.edu.vn</p>
              <p className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">call</span> +84 24 1234 5678</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-outline-variant/30 text-center">
          <p className="text-sm text-on-surface-variant">© 2024 FTU Internship Hub. The Academic Modernist Approach.</p>
        </div>
      </footer>
    </div>
  );
}
