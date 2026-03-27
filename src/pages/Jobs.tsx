import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useJobs } from '../contexts/JobsContext';

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const { jobs, loading } = useJobs();

  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>(
    searchParams.get('location') ? [searchParams.get('location') as string] : []
  );
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 5;

  useEffect(() => {
    // Update state if URL changes
    const q = searchParams.get('q');
    const loc = searchParams.get('location');
    if (q !== null) setSearchTerm(q);
    if (loc !== null) {
      setSelectedLocations(prev => prev.includes(loc) ? prev : [...prev, loc]);
    }
  }, [searchParams]);

  const industries = ['Marketing', 'Tài chính', 'Logistics', 'Data', 'Nhân sự', 'Kinh doanh', 'Công nghệ thông tin', 'Thiết kế'];
  const types = ['Tại văn phòng', 'Remote (Từ xa)', 'Hybrid'];
  const locations = ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Toàn quốc'];

  const handleCheckboxChange = (setter: React.Dispatch<React.SetStateAction<string[]>>, value: string) => {
    setter(prev => 
      prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
    setCurrentPage(1);
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchSearch = job.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.company?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchIndustry = selectedIndustries.length === 0 || selectedIndustries.some(ind => job.industry?.includes(ind));
      const matchType = selectedTypes.length === 0 || selectedTypes.includes(job.type);
      const matchLocation = selectedLocations.length === 0 || selectedLocations.includes(job.location) || (selectedLocations.includes('Toàn quốc'));
      
      return matchSearch && matchIndustry && matchType && matchLocation;
    }).sort((a, b) => {
      if (sortBy === 'newest') {
        const timeA = a.createdAt && typeof a.createdAt.toMillis === 'function' ? a.createdAt.toMillis() : Date.now();
        const timeB = b.createdAt && typeof b.createdAt.toMillis === 'function' ? b.createdAt.toMillis() : Date.now();
        return timeB - timeA;
      }
      if (sortBy === 'deadline') {
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        const dateA = new Date(a.deadline).getTime();
        const dateB = new Date(b.deadline).getTime();
        return dateA - dateB;
      }
      return 0;
    });
  }, [jobs, searchTerm, selectedIndustries, selectedTypes, selectedLocations, sortBy]);

  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
  const currentJobs = filteredJobs.slice((currentPage - 1) * jobsPerPage, currentPage * jobsPerPage);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedIndustries([]);
    setSelectedTypes([]);
    setSelectedLocations([]);
    setSearchParams({});
    setCurrentPage(1);
  };

  return (
    <div className="bg-background font-body text-on-surface min-h-screen flex flex-col">
      <Navbar />
      
      <main className="pt-28 pb-20 px-4 md:px-8 max-w-7xl mx-auto w-full flex-grow">
        {/* Search Bar Section */}
        <section className="mb-12">
          <div className="bg-surface-container-lowest p-4 md:p-6 rounded-xl shadow-sm border border-outline-variant/20 flex flex-col md:flex-row gap-4 items-center">
            <div className="relative w-full flex-grow">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
              <input 
                className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-secondary/40 font-medium text-on-surface transition-all outline-none" 
                placeholder="Tìm vị trí, công ty hoặc lĩnh vực" 
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>
            <div className="relative w-full md:w-64">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">location_on</span>
              <select 
                className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-secondary/40 font-medium text-on-surface appearance-none outline-none cursor-pointer"
                value={selectedLocations[0] || 'Toàn quốc'}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedLocations(val === 'Toàn quốc' ? [] : [val]);
                  setCurrentPage(1);
                }}
              >
                <option value="Toàn quốc">Toàn quốc</option>
                <option value="Hà Nội">Hà Nội</option>
                <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                <option value="Đà Nẵng">Đà Nẵng</option>
              </select>
            </div>
            <button className="w-full md:w-auto bg-gradient-to-r from-primary to-primary-container text-white px-10 py-4 rounded-xl font-bold font-headline transition-all hover:opacity-90 active:scale-95">
              Tìm kiếm
            </button>
          </div>
        </section>

        <div className="flex flex-col md:flex-row gap-8">
          {/* SideNavBar / Filters */}
          <aside className="w-full md:w-72 shrink-0">
            <div className="bg-[#f3f4f5] dark:bg-slate-800/50 rounded-2xl overflow-hidden flex flex-col gap-4 p-6 sticky top-28">
              <div className="mb-2 flex justify-between items-center">
                <div>
                  <h2 className="font-headline text-xl font-bold text-[#1B263B] dark:text-slate-100">Bộ lọc tìm kiếm</h2>
                  <p className="text-xs text-slate-500 font-medium">Tối ưu hóa kết quả</p>
                </div>
                <button onClick={clearFilters} className="text-xs font-bold text-secondary hover:underline">Xóa lọc</button>
              </div>

              {/* Category Filter */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#008080] font-bold text-sm uppercase tracking-wider">
                  <span className="material-symbols-outlined text-sm">category</span>
                  <span>Lĩnh vực</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={() => setSelectedIndustries([])}
                    className={`px-3 py-1.5 rounded-lg shadow-sm text-xs font-semibold transition-colors ${selectedIndustries.length === 0 ? 'bg-white dark:bg-slate-700 text-[#008080]' : 'text-slate-500 hover:bg-white/50'}`}
                  >
                    Tất cả
                  </button>
                  {industries.map(ind => (
                    <button 
                      key={ind}
                      onClick={() => handleCheckboxChange(setSelectedIndustries, ind)}
                      className={`px-3 py-1.5 rounded-lg shadow-sm text-xs font-semibold transition-colors ${selectedIndustries.includes(ind) ? 'bg-white dark:bg-slate-700 text-[#008080]' : 'text-slate-500 hover:bg-white/50'}`}
                    >
                      {ind}
                    </button>
                  ))}
                </div>
              </div>

              {/* Work Type */}
              <div className="space-y-3 pt-4 border-t border-outline-variant/20">
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-bold text-sm uppercase tracking-wider">
                  <span className="material-symbols-outlined text-sm">work</span>
                  <span>Hình thức</span>
                </div>
                <div className="space-y-2">
                  {types.map(type => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox"
                        checked={selectedTypes.includes(type)}
                        onChange={() => handleCheckboxChange(setSelectedTypes, type)}
                        className="rounded text-secondary focus:ring-secondary/40 border-outline-variant" 
                      />
                      <span className={`text-sm font-medium transition-colors ${selectedTypes.includes(type) ? 'text-on-surface' : 'text-on-surface-variant group-hover:text-on-surface'}`}>
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Sort By */}
              <div className="space-y-3 pt-4 border-t border-outline-variant/20">
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-bold text-sm uppercase tracking-wider">
                  <span className="material-symbols-outlined text-sm">sort</span>
                  <span>Sắp xếp</span>
                </div>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-white dark:bg-slate-700 border-none rounded-lg text-xs font-semibold py-2 outline-none cursor-pointer"
                >
                  <option value="newest">Mới nhất</option>
                  <option value="deadline">Hạn nộp gần nhất</option>
                </select>
              </div>

              <button 
                onClick={clearFilters}
                className="mt-4 w-full py-3 text-xs font-bold text-error bg-error-container/20 rounded-xl hover:bg-error-container/40 transition-colors"
              >
                Xóa bộ lọc
              </button>
            </div>
          </aside>

          {/* Job Cards Section */}
          <div className="flex-grow space-y-6">
            {loading ? (
              <div className="text-center py-20 bg-surface-container-lowest rounded-xl border border-outline-variant/10">
                <div className="w-10 h-10 border-4 border-secondary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-on-surface-variant font-medium">Đang tải danh sách việc làm...</p>
              </div>
            ) : currentJobs.length > 0 ? (
              <>
                {currentJobs.map((job, index) => (
                  <React.Fragment key={job.id}>
                    <div className={`group bg-surface-container-lowest p-6 rounded-2xl border shadow-sm relative transition-all hover:scale-[1.01] hover:shadow-md ${job.plan === 'premium' || job.plan === 'pro' ? 'border-secondary/30' : 'border-outline-variant/10'}`}>
                      {(job.plan === 'premium' || job.plan === 'pro') && (
                        <div className="absolute -top-3 right-6 flex gap-2">
                          {job.plan === 'premium' && <span className="bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">Premium</span>}
                          <span className="bg-primary text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">Nổi bật</span>
                        </div>
                      )}
                      
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className={`w-20 h-20 shrink-0 bg-white rounded-xl shadow-sm border border-outline-variant/10 overflow-hidden flex items-center justify-center z-10 ${job.plan === 'premium' || job.plan === 'pro' ? '-mt-10 md:mt-0' : ''}`}>
                          {job.companyLogo ? (
                            <img className="w-full h-full object-cover" src={job.companyLogo} alt={job.company} referrerPolicy="no-referrer" />
                          ) : (
                            <div className="w-full h-full bg-primary text-white flex items-center justify-center font-black text-2xl">
                              {job.company?.charAt(0).toUpperCase() || 'C'}
                            </div>
                          )}
                        </div>
                        <div className="flex-grow">
                          <div className="flex justify-between items-start">
                            <div>
                              <Link to={`/job/${job.id}`}>
                                <h3 className="text-xl font-bold font-headline text-primary group-hover:text-secondary transition-colors line-clamp-1">{job.title}</h3>
                              </Link>
                              <p className="text-on-surface-variant font-semibold mt-1">{job.company}</p>
                            </div>
                            <button className="text-outline hover:text-error transition-colors">
                              <span className="material-symbols-outlined">favorite</span>
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-3 mt-4">
                            <span className="flex items-center gap-1.5 text-xs font-medium text-on-surface-variant bg-surface-container-low px-3 py-1 rounded-lg">
                              <span className="material-symbols-outlined text-base">location_on</span> {job.location}
                            </span>
                            <span className="flex items-center gap-1.5 text-xs font-medium text-on-surface-variant bg-surface-container-low px-3 py-1 rounded-lg">
                              <span className="material-symbols-outlined text-base">work</span> {job.type}
                            </span>
                            <span className="flex items-center gap-1.5 text-xs font-medium text-on-surface-variant bg-surface-container-low px-3 py-1 rounded-lg">
                              <span className="material-symbols-outlined text-base">schedule</span> {job.duration || '3 tháng'}
                            </span>
                          </div>
                          <p className="text-sm text-on-surface-variant mt-4 line-clamp-2 leading-relaxed">
                            {job.description?.substring(0, 150)}...
                          </p>
                          <div className="flex justify-between items-center mt-6">
                            <div className="text-xs text-on-surface-variant">
                              Hạn nộp: <span className="font-bold text-on-surface">{job.deadline || 'Đang cập nhật'}</span>
                            </div>
                            <Link 
                              to={`/job/${job.id}`} 
                              className={`px-6 py-2 rounded-xl font-bold text-sm transition-all ${
                                job.plan === 'premium' || job.plan === 'pro'
                                  ? 'bg-secondary text-white hover:bg-on-secondary-fixed-variant'
                                  : 'bg-surface-container-high text-primary hover:bg-primary hover:text-white'
                              }`}
                            >
                              Xem chi tiết
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Sponsored Banner every 3 items */}
                    {(index + 1) % 3 === 0 && (
                      <div className="relative overflow-hidden rounded-xl bg-[#1B263B] p-8 flex flex-col md:flex-row items-center justify-between gap-6 group">
                        <div className="absolute inset-0 bg-gradient-to-r from-secondary/10 to-transparent pointer-events-none"></div>
                        <div className="relative z-10 text-center md:text-left">
                          <span className="text-tertiary-fixed text-[10px] font-bold uppercase tracking-widest">Khóa học kỹ năng</span>
                          <h4 className="text-white text-xl font-bold font-headline mt-2">Workshop viết CV hiệu quả dành cho SV Kinh tế</h4>
                          <p className="text-slate-300 text-sm mt-1">Cải thiện 80% tỷ lệ phản hồi từ nhà tuyển dụng chỉ sau 2 buổi học.</p>
                        </div>
                        <div className="relative z-10 shrink-0">
                          <Link to="#" className="bg-[#f6c260] text-primary px-8 py-3 rounded-xl font-extrabold text-sm transition-transform hover:scale-105 active:scale-95 shadow-lg block">
                            Đăng ký ngay
                          </Link>
                        </div>
                      </div>
                    )}
                  </React.Fragment>
                ))}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 pt-8">
                    <button 
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant text-outline hover:bg-surface-container-low transition-colors disabled:opacity-50"
                    >
                      <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                      <button 
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-10 h-10 flex items-center justify-center rounded-lg font-bold transition-all ${currentPage === page ? 'bg-primary text-white' : 'border border-outline-variant hover:bg-surface-container-low text-on-surface-variant'}`}
                      >
                        {page}
                      </button>
                    ))}
                    <button 
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                      className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant text-outline hover:bg-surface-container-low transition-colors disabled:opacity-50"
                    >
                      <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20 bg-surface-container-lowest rounded-xl border border-dashed border-outline-variant">
                <span className="material-symbols-outlined text-5xl text-outline mb-4">search_off</span>
                <h3 className="text-xl font-bold text-primary">Không tìm thấy kết quả</h3>
                <p className="text-on-surface-variant mt-2">Vui lòng thử lại với từ khóa hoặc bộ lọc khác.</p>
                <button onClick={clearFilters} className="mt-6 px-6 py-2 bg-primary text-white rounded-xl font-bold hover:opacity-90 transition-all">
                  Xóa tất cả bộ lọc
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#1B263B] dark:bg-black w-full mt-auto flex flex-col items-center py-12 px-8 gap-6 font-inter text-sm text-white">
        <div className="text-xl font-bold text-[#f6c260]">FTU Internship Hub</div>
        <div className="flex flex-wrap justify-center gap-8">
          <Link className="text-slate-300 hover:text-white transition-all underline decoration-[#f6c260] underline-offset-4" to="#">Về chúng tôi</Link>
          <Link className="text-slate-300 hover:text-white transition-all underline decoration-[#f6c260] underline-offset-4" to="#">Điều khoản</Link>
          <Link className="text-slate-300 hover:text-white transition-all underline decoration-[#f6c260] underline-offset-4" to="#">Bảo mật</Link>
          <Link className="text-slate-300 hover:text-white transition-all underline decoration-[#f6c260] underline-offset-4" to="#">Liên hệ</Link>
        </div>
        <div className="w-full max-w-lg h-px bg-slate-700"></div>
        <div className="flex flex-col items-center gap-4">
          <p className="text-slate-400">Kết nối với chúng tôi:</p>
          <div className="flex gap-4">
            <button className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary transition-colors">
              <span className="material-symbols-outlined text-white">public</span>
            </button>
            <button className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary transition-colors">
              <span className="material-symbols-outlined text-white">share</span>
            </button>
            <button className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary transition-colors">
              <span className="material-symbols-outlined text-white">contact_mail</span>
            </button>
          </div>
        </div>
        <p className="text-slate-500 mt-4 text-xs">© 2024 FTU Internship Hub. All rights reserved.</p>
      </footer>
    </div>
  );
}
