import express from 'express';
import cors from 'cors';
import path from 'path';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // 1. Sửa lỗi CORS (Quan trọng)
  // Cho phép tất cả các domain truy cập (hoặc bạn có thể chỉ định domain của Stitch)
  app.use(cors({
    origin: '*', // Cho phép domain từ Stitch truy cập
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));

  app.use(express.json());

  // Mock database
  const users = [
    { email: 'student@ftu.edu.vn', password: 'password123', name: 'Sinh viên FTU', role: 'student' },
    { email: 'recruiter@company.com', password: 'password123', name: 'Nhà tuyển dụng', role: 'recruiter' }
  ];

  // 2. Kiểm tra Logic Đăng nhập (Backend)
  app.post('/api/register', (req, res) => {
    const { email, password, name, role } = req.body;
    
    if (users.find(u => u.email === email)) {
      return res.status(400).json({
        success: false,
        message: 'Email đã được sử dụng'
      });
    }

    const newUser = { email, password, name: name || email.split('@')[0], role };
    users.push(newUser);

    res.json({
      success: true,
      message: 'Đăng ký thành công',
      user: {
        email: newUser.email,
        name: newUser.name,
        role: newUser.role
      }
    });
  });

  app.post('/api/login', (req, res) => {
    const { email, password, role } = req.body;
    
    console.log('Login attempt received:', { email, password, role });

    // Handle mock role-based login if requested
    if (role === 'student' && !email && !password) {
      return res.json({
        success: true,
        message: 'Đăng nhập thành công (Mock)',
        user: {
          email: 'student@ftu.edu.vn',
          name: 'Sinh viên FTU',
          role: 'student'
        }
      });
    }

    if (role === 'recruiter' && !email && !password) {
      return res.json({
        success: true,
        message: 'Đăng nhập thành công (Mock)',
        user: {
          email: 'recruiter@company.com',
          name: 'Nhà tuyển dụng',
          role: 'recruiter'
        }
      });
    }

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      // Đăng nhập thành công
      res.json({
        success: true,
        message: 'Đăng nhập thành công',
        user: {
          email: user.email,
          name: user.name,
          role: user.role
        }
      });
    } else {
      // Sai thông tin
      res.status(401).json({
        success: false,
        message: 'Sai email hoặc mật khẩu'
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
