import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { db } from '../firebase';
import { doc, getDoc, collection, query, where, limit, getDocs } from 'firebase/firestore';
import { MOCK_JOBS } from '../lib/mockData';

export default function JobDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [job, setJob] = useState<any | null>(null);
  const [relatedJobs, setRelatedJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobAndRelated = async () => {
      if (!id) return;
      setLoading(true);
      try {
        if (id.startsWith('mock-')) {
          const mockJob = MOCK_JOBS.find(j => j.id === id);
          if (mockJob) {
            setJob(mockJob);
            setRelatedJobs(MOCK_JOBS.filter(j => j.id !== id).slice(0, 4));
            setLoading(false);
            return;
          }
        }

        const docRef = doc(db, 'jobs', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const jobData = { id: docSnap.id, ...docSnap.data() };
          setJob(jobData);

          // Fetch related jobs (same industry or just recent ones)
          const jobsRef = collection(db, 'jobs');
          const q = query(
            jobsRef, 
            where('status', '==', 'active'),
            limit(5)
          );
          const relatedSnap = await getDocs(q);
          const relatedData = relatedSnap.docs
            .map(doc => ({ id: doc.id, ...doc.data() }))
            .filter(j => j.id !== id)
            .slice(0, 4);
          setRelatedJobs([...MOCK_JOBS.slice(0, 2), ...relatedData].slice(0, 4));
        } else {
          navigate('/jobs');
        }
      } catch (error) {
        console.error("Error fetching job:", error);
        navigate('/jobs');
      } finally {
        setLoading(false);
      }
    };

    fetchJobAndRelated();
    window.scrollTo(0, 0);
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="bg-background text-on-surface min-h-screen flex flex-col font-body">
        <Navbar />
        <main className="flex-1 pt-32 pb-16 px-4 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            <p className="text-on-surface-variant font-medium">Đang tải thông tin chi tiết...</p>
          </div>
        </main>
      </div>
    );
  }

  if (!job) return null;

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col font-body selection:bg-secondary-container">
      <Navbar />
      
      <main className="pt-32 pb-20 max-w-7xl mx-auto px-8 w-full">
        {/* Job Header Section */}
        <header className="mb-12">
          <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm relative overflow-hidden border border-outline-variant/10">
            {job.plan === 'premium' && (
              <div className="absolute top-0 right-0">
                <div className="bg-tertiary-fixed text-on-tertiary-fixed px-6 py-2 rounded-bl-xl font-headline font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  Premium
                </div>
              </div>
            )}
            <div className="flex flex-col md:flex-row md:items-start gap-8">
              <div className="relative">
                <div className="w-24 h-24 rounded-xl bg-surface-container-low flex items-center justify-center p-4 shadow-sm border border-outline-variant/20 overflow-hidden">
                  {job.companyLogo ? (
                    <img src={job.companyLogo} alt={job.company} className="w-full h-auto object-contain" referrerPolicy="no-referrer" />
                  ) : (
                    <div className="w-full h-full bg-primary text-white flex items-center justify-center font-black text-3xl">
                      {job.company?.charAt(0).toUpperCase() || 'C'}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    {job.industry || 'Thực tập sinh'}
                  </span>
                  <span className="text-on-surface-variant flex items-center gap-1 text-sm">
                    <span className="material-symbols-outlined text-base">schedule</span>
                    Hạn nộp: {job.deadline || '30/12/2024'}
                  </span>
                </div>
                <h1 className="text-4xl font-extrabold text-primary font-headline tracking-tight mb-4">{job.title}</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-y-3 gap-x-6 text-on-surface-variant mb-8">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary">domain</span>
                    <span className="font-semibold text-on-surface">{job.company}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary">location_on</span>
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary">work</span>
                    <span>{job.type}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4">
                  <button onClick={() => alert('Đã ứng tuyển thành công!')} className="px-8 py-3.5 bg-gradient-to-br from-primary to-primary-container text-white font-bold rounded-xl flex items-center gap-2 shadow-xl hover:scale-[1.02] transition-transform active:scale-95">
                    Ứng tuyển ngay
                    <span className="material-symbols-outlined">send</span>
                  </button>
                  <button onClick={() => alert('Đã lưu tin!')} className="px-8 py-3.5 border-2 border-outline-variant/30 text-primary font-bold rounded-xl flex items-center gap-2 hover:bg-surface-container transition-colors active:scale-95">
                    <span className="material-symbols-outlined">bookmark</span>
                    Lưu tin
                  </button>
                  <button onClick={() => alert('Đã sao chép đường dẫn!')} className="p-3.5 border-2 border-outline-variant/30 text-primary rounded-xl hover:bg-surface-container transition-colors active:scale-95">
                    <span className="material-symbols-outlined">share</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-10 gap-12">
          {/* Main Content (70%) */}
          <div className="lg:col-span-7 space-y-12">
            {/* Mô tả công việc */}
            <section>
              <h2 className="text-2xl font-bold text-primary font-headline mb-6 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-secondary rounded-full"></span>
                Mô tả công việc
              </h2>
              <div className="bg-surface-container-low p-8 rounded-xl space-y-4 text-on-surface-variant leading-relaxed">
                <div className="whitespace-pre-line">
                  {job.description || 'Thông tin mô tả đang được cập nhật...'}
                </div>
              </div>
            </section>

            {/* Yêu cầu ứng viên */}
            <section>
              <h2 className="text-2xl font-bold text-primary font-headline mb-6 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-secondary rounded-full"></span>
                Yêu cầu ứng viên
              </h2>
              <div className="bg-surface-container-low p-8 rounded-xl space-y-4 text-on-surface-variant leading-relaxed">
                {job.requirements ? (
                  <ul className="space-y-4 list-none">
                    {(typeof job.requirements === 'string' ? job.requirements.split('\n') : job.requirements).filter((r: string) => r.trim()).map((req: string, idx: number) => (
                      <li key={idx} className="flex gap-3">
                        <span className="material-symbols-outlined text-secondary mt-1">school</span>
                        {req}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>Thông tin yêu cầu đang được cập nhật...</p>
                )}
              </div>
            </section>

            {/* Quyền lợi */}
            <section>
              <h2 className="text-2xl font-bold text-primary font-headline mb-6 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-secondary rounded-full"></span>
                Quyền lợi
              </h2>
              <div className="bg-surface-container-low p-8 rounded-xl space-y-4 text-on-surface-variant leading-relaxed mb-6">
                <div className="whitespace-pre-line">
                  {job.benefits || 'Thông tin quyền lợi đang được cập nhật...'}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-secondary">payments</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Phụ cấp thực tập</h3>
                    <p className="text-sm text-on-surface-variant">{job.salary || 'Hỗ trợ chi phí ăn trưa và đi lại hàng tháng.'}</p>
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-secondary">psychology</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Đào tạo bài bản</h3>
                    <p className="text-sm text-on-surface-variant">Được hướng dẫn bởi các Mentor dày dặn kinh nghiệm.</p>
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-secondary">verified</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Cơ hội chính thức</h3>
                    <p className="text-sm text-on-surface-variant">Được xem xét trở thành nhân viên chính thức sau kỳ thực tập.</p>
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 shadow-sm flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-secondary">coffee</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Môi trường trẻ trung</h3>
                    <p className="text-sm text-on-surface-variant">Tham gia các hoạt động teambuilding sôi động.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Kỹ năng ưu tiên */}
            {job.skills && job.skills.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-primary font-headline mb-6 flex items-center gap-3">
                  <span className="w-1.5 h-8 bg-secondary rounded-full"></span>
                  Kỹ năng ưu tiên
                </h2>
                <div className="flex flex-wrap gap-3">
                  {job.skills.map((skill: string) => (
                    <span key={skill} className="px-6 py-2 bg-secondary-fixed text-on-secondary-fixed font-semibold rounded-full border border-secondary/20">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar (30%) */}
          <aside className="lg:col-span-3 space-y-8">
            {/* Company Info Card */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10">
              <h3 className="text-lg font-bold text-primary font-headline mb-6">Thông tin công ty</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary text-white flex items-center justify-center font-black text-xl overflow-hidden">
                    {job.companyLogo ? (
                      <img src={job.companyLogo} alt={job.company} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      job.company?.charAt(0).toUpperCase() || 'C'
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-primary line-clamp-1">{job.company}</p>
                    <p className="text-xs text-on-surface-variant">{job.industry || 'Lĩnh vực chưa cập nhật'}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-on-surface-variant">Lĩnh vực:</span>
                    <span className="font-semibold text-primary">{job.industry || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-on-surface-variant">Quy mô:</span>
                    <span className="font-semibold text-primary">100 - 500 nhân viên</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-on-surface-variant">Khu vực:</span>
                    <span className="font-semibold text-primary">{job.location}</span>
                  </div>
                </div>
                <hr className="border-outline-variant/20"/>
                <Link className="block text-center text-secondary font-bold text-sm hover:underline" to={`/jobs?q=${job.company}`}>Xem trang công ty</Link>
              </div>
            </div>

            {/* Recommended Courses Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-primary font-headline">Khóa học đề xuất</h3>
              {/* Course Card 1 */}
              <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline-variant/10 group cursor-pointer">
                <div className="h-32 bg-slate-200 relative">
                  <img alt="Data Course" className="w-full h-full object-cover" src="https://picsum.photos/seed/data/400/200" referrerPolicy="no-referrer" />
                  <div className="absolute top-2 right-2 bg-tertiary-fixed/90 backdrop-blur-sm text-on-tertiary-fixed px-2 py-1 rounded-lg text-[10px] font-bold">Đối tác liên kết</div>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-primary leading-tight mb-2 group-hover:text-secondary transition-colors">Excel cho sinh viên từ cơ bản đến nâng cao</h4>
                  <p className="text-xs text-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">person</span>
                    Giảng viên: Dr. Nam Nguyen
                  </p>
                </div>
              </div>
              {/* Course Card 2 */}
              <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline-variant/10 group cursor-pointer">
                <div className="h-32 bg-slate-200 relative">
                  <img alt="SQL Course" className="w-full h-full object-cover" src="https://picsum.photos/seed/sql/400/200" referrerPolicy="no-referrer" />
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-primary leading-tight mb-2 group-hover:text-secondary transition-colors">Phân tích dữ liệu cơ bản với SQL</h4>
                  <p className="text-xs text-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">person</span>
                    Giảng viên: Ms. Thuy Le
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Jobs Section */}
        {relatedJobs.length > 0 && (
          <section className="mt-24">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-3xl font-extrabold text-primary font-headline tracking-tight">Việc làm tương tự</h2>
                <p className="text-on-surface-variant mt-2">Dành riêng cho sinh viên quan tâm đến {job.industry || 'lĩnh vực này'}</p>
              </div>
              <Link className="text-secondary font-bold flex items-center gap-1 hover:gap-2 transition-all" to="/jobs">
                Xem tất cả
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedJobs.map(rJob => (
                <Link key={rJob.id} to={`/job/${rJob.id}`} className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 hover:shadow-md transition-shadow group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center font-bold overflow-hidden">
                      {rJob.companyLogo ? (
                        <img src={rJob.companyLogo} alt={rJob.company} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        rJob.company?.charAt(0).toUpperCase() || 'C'
                      )}
                    </div>
                    <button onClick={(e) => { e.preventDefault(); alert('Đã lưu tin!'); }} className="text-outline hover:text-secondary transition-colors">
                      <span className="material-symbols-outlined">bookmark_add</span>
                    </button>
                  </div>
                  <h3 className="font-bold text-primary group-hover:text-secondary transition-colors mb-2 line-clamp-1">{rJob.title}</h3>
                  <p className="text-xs text-on-surface-variant mb-4 font-semibold uppercase line-clamp-1">{rJob.company}</p>
                  <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    {rJob.location}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full py-12 mt-20 bg-surface-container-low border-t border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-12">
          <div>
            <div className="text-lg font-bold text-[#1B263B] font-headline mb-4">FTU Internship Hub</div>
            <p className="text-on-surface-variant font-body text-sm leading-relaxed max-w-sm">
              Nền tảng kết nối sinh viên FTU với những cơ hội thực tập hàng đầu tại Việt Nam và quốc tế.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-4 md:justify-end">
            <Link className="text-on-surface-variant hover:text-secondary transition-colors text-sm font-medium" to="#">Về chúng tôi</Link>
            <Link className="text-on-surface-variant hover:text-secondary transition-colors text-sm font-medium" to="#">Điều khoản sử dụng</Link>
            <Link className="text-on-surface-variant hover:text-secondary transition-colors text-sm font-medium" to="#">Chính sách bảo mật</Link>
            <Link className="text-on-surface-variant hover:text-secondary transition-colors text-sm font-medium" to="#">Liên hệ</Link>
          </div>
          <div className="md:col-span-2 pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-on-surface-variant font-body text-sm leading-relaxed">© 2024 FTU Internship Hub. All rights reserved.</p>
            <div className="flex gap-4">
              <span className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center cursor-pointer hover:bg-secondary hover:text-white transition-colors">
                <span className="material-symbols-outlined text-sm">share</span>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
