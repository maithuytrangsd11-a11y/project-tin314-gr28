export const MOCK_JOBS = [
  {
    id: 'mock-1',
    title: 'Thực tập sinh Marketing',
    company: 'TechCorp VN',
    companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCopz7NFzR78MZPuDRprv-QpZYL_TiovSIchX58jsIVNXp_vZ_yDJ4Oysbnb31rU_3Ga9dbGUtYSAJM1suGbT9SXH0ffoh5s9UDFqtZqsmJ2V_FRcBfFMYYGwrq3CksV8G-u7Ok4pZPl2mf7bUb2FBHAM_VSObcaCIfhZ_qRU1stqF5XQwn8rpGaIaFvnRXxx4vZYb_xYGg2y48uEVX1iRCMY-eaADCzpZfMHI5YxE1Y99bBlyIRvdg5BBppAGdSNG78LF6_I8IQOjU',
    location: 'Hà Nội',
    type: 'Thực tập',
    salary: '3.000.000 - 5.000.000 VNĐ',
    deadline: '2026-05-01',
    industry: 'Marketing',
    createdAt: { toMillis: () => Date.now() - 100000, toDate: () => new Date(Date.now() - 100000) },
    status: 'active'
  },
  {
    id: 'mock-2',
    title: 'UI/UX Designer Intern',
    company: 'Creative Studio',
    companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCopz7NFzR78MZPuDRprv-QpZYL_TiovSIchX58jsIVNXp_vZ_yDJ4Oysbnb31rU_3Ga9dbGUtYSAJM1suGbT9SXH0ffoh5s9UDFqtZqsmJ2V_FRcBfFMYYGwrq3CksV8G-u7Ok4pZPl2mf7bUb2FBHAM_VSObcaCIfhZ_qRU1stqF5XQwn8rpGaIaFvnRXxx4vZYb_xYGg2y48uEVX1iRCMY-eaADCzpZfMHI5YxE1Y99bBlyIRvdg5BBppAGdSNG78LF6_I8IQOjU',
    location: 'TP. Hồ Chí Minh',
    type: 'Thực tập',
    salary: 'Thỏa thuận',
    deadline: '2026-04-15',
    industry: 'Thiết kế',
    createdAt: { toMillis: () => Date.now() - 200000, toDate: () => new Date(Date.now() - 200000) },
    status: 'active'
  },
  {
    id: 'mock-3',
    title: 'Data Analyst Fresher',
    company: 'DataViet',
    companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCopz7NFzR78MZPuDRprv-QpZYL_TiovSIchX58jsIVNXp_vZ_yDJ4Oysbnb31rU_3Ga9dbGUtYSAJM1suGbT9SXH0ffoh5s9UDFqtZqsmJ2V_FRcBfFMYYGwrq3CksV8G-u7Ok4pZPl2mf7bUb2FBHAM_VSObcaCIfhZ_qRU1stqF5XQwn8rpGaIaFvnRXxx4vZYb_xYGg2y48uEVX1iRCMY-eaADCzpZfMHI5YxE1Y99bBlyIRvdg5BBppAGdSNG78LF6_I8IQOjU',
    location: 'Hà Nội',
    type: 'Full-time',
    salary: '10.000.000 - 15.000.000 VNĐ',
    deadline: '2026-04-30',
    industry: 'Data',
    createdAt: { toMillis: () => Date.now() - 300000, toDate: () => new Date(Date.now() - 300000) },
    status: 'active'
  },
  {
    id: 'mock-4',
    title: 'Thực tập sinh Nhân sự (HR Intern)',
    company: 'Global HR Solutions',
    companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCopz7NFzR78MZPuDRprv-QpZYL_TiovSIchX58jsIVNXp_vZ_yDJ4Oysbnb31rU_3Ga9dbGUtYSAJM1suGbT9SXH0ffoh5s9UDFqtZqsmJ2V_FRcBfFMYYGwrq3CksV8G-u7Ok4pZPl2mf7bUb2FBHAM_VSObcaCIfhZ_qRU1stqF5XQwn8rpGaIaFvnRXxx4vZYb_xYGg2y48uEVX1iRCMY-eaADCzpZfMHI5YxE1Y99bBlyIRvdg5BBppAGdSNG78LF6_I8IQOjU',
    location: 'Đà Nẵng',
    type: 'Thực tập',
    salary: '2.000.000 VNĐ',
    deadline: '2026-05-15',
    industry: 'Nhân sự',
    createdAt: { toMillis: () => Date.now() - 400000, toDate: () => new Date(Date.now() - 400000) },
    status: 'active'
  },
  {
    id: 'mock-5',
    title: 'Frontend Developer Intern',
    company: 'Tech Innovators',
    companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCopz7NFzR78MZPuDRprv-QpZYL_TiovSIchX58jsIVNXp_vZ_yDJ4Oysbnb31rU_3Ga9dbGUtYSAJM1suGbT9SXH0ffoh5s9UDFqtZqsmJ2V_FRcBfFMYYGwrq3CksV8G-u7Ok4pZPl2mf7bUb2FBHAM_VSObcaCIfhZ_qRU1stqF5XQwn8rpGaIaFvnRXxx4vZYb_xYGg2y48uEVX1iRCMY-eaADCzpZfMHI5YxE1Y99bBlyIRvdg5BBppAGdSNG78LF6_I8IQOjU',
    location: 'Remote (Từ xa)',
    type: 'Part-time',
    salary: '4.000.000 VNĐ',
    deadline: '2026-04-20',
    industry: 'Công nghệ thông tin',
    createdAt: { toMillis: () => Date.now() - 500000, toDate: () => new Date(Date.now() - 500000) },
    status: 'active'
  }
];
