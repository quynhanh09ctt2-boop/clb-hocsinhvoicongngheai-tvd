import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import { User } from './types';
import { loginWithSchoolAccount, loginAsGuest, subscribeToAuth } from './services/storage';
import { LogIn, School, UserCircle2, Loader2, AlertTriangle } from 'lucide-react';

// --- PHẦN 1: ÁO GIÁP CHỐNG LỖI (ERROR BOUNDARY) ---
// Giúp hiển thị bảng lỗi đỏ thay vì màn hình đen chết chóc
class ErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean, error: any}> {
  constructor(props: any) { super(props); this.state = { hasError: false, error: null }; }
  static getDerivedStateFromError(error: any) { return { hasError: true, error }; }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-6 text-center">
          <AlertTriangle size={64} className="text-red-500 mb-4" />
          <h1 className="text-2xl font-bold mb-2">Đã xảy ra lỗi hệ thống!</h1>
          <p className="mb-4 text-gray-400">Hãy chụp màn hình này gửi cho Admin hoặc thử Reset bên dưới:</p>
          <div className="bg-black p-4 rounded border border-red-500 text-left font-mono text-sm text-red-300 w-full max-w-2xl overflow-auto mb-6">
            {this.state.error?.toString()}
          </div>
          <button 
            onClick={() => { localStorage.clear(); window.location.reload(); }} 
            className="bg-indigo-600 px-6 py-3 rounded-xl hover:bg-indigo-700 font-bold transition-all shadow-lg shadow-indigo-500/30"
          >
            Xóa Cache & Tải lại trang (Fix Lỗi)
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// --- PHẦN 2: NỘI DUNG CHÍNH (APP CONTENT) ---
function AppContent() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGuestLoading, setIsGuestLoading] = useState(false);
  
  // State quan trọng: Chặn màn hình đăng nhập hiện ra khi đang kiểm tra bộ nhớ
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    // Lắng nghe trạng thái đăng nhập
    const unsubscribe = subscribeToAuth((u) => {
      setUser(u);
      // Khi đã lấy được kết quả (dù có user hay null), tắt màn hình chờ đi
      setIsCheckingAuth(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsLoading(true);
    try {
      const loggedInUser = await loginWithSchoolAccount(email, name);
      setUser(loggedInUser); 
    } catch (error: any) {
      alert(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestAccess = async () => {
    setIsGuestLoading(true);
    try {
      const guestUser = await loginAsGuest();
      setUser(guestUser); 
    } catch (error: any) {
      alert("Lỗi truy cập khách: " + error.message);
    } finally {
      setIsGuestLoading(false);
    }
  };

  // 1. Màn hình chờ (Loading) - Hiện ra khi mới vào web để tránh bị "chớp"
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <Loader2 className="animate-spin text-white w-10 h-10" />
      </div>
    );
  }

  // 2. Nếu đã đăng nhập -> Hiện Dashboard
  if (user) {
    return <Dashboard user={user} onLogout={() => setUser(null)} />;
  }

  // 3. Nếu chưa đăng nhập -> Hiện màn hình Login
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4 font-sans">
      <div className="bg-white dark:bg-white/5 backdrop-blur-xl w-full max-w-md p-8 rounded-3xl shadow-2xl border border-white/10">
        
        {/* Logo / Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/30 transform rotate-3">
            <School className="text-white w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">CLB-Học sinh với trí tuệ nhân tạo AI</h1>
          <p className="text-gray-500 dark:text-gray-400">Trường Tiểu học Trần Văn Dư</p>
        </div>

        {/* Form Đăng nhập Chính */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nhập Gmail</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-gray-900 dark:text-white transition-all"
              placeholder="example@gmail.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Họ và tên (Tùy chọn)</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-gray-900 dark:text-white transition-all"
              placeholder="Nhập tên hiển thị..."
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || isGuestLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/30 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? <Loader2 className="animate-spin" /> : <LogIn size={20} />}
            Đăng nhập thành viên
          </button>
        </form>

        {/* Dòng phân cách */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200 dark:border-white/10"></div></div>
          <div className="relative flex justify-center text-sm"><span className="px-2 bg-white dark:bg-[#1e293b] text-gray-500 rounded">Hoặc</span></div>
        </div>

        {/* NÚT KHÁCH */}
        <button
          onClick={handleGuestAccess}
          disabled={isLoading || isGuestLoading}
          className="w-full bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-800 dark:text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 border border-transparent hover:border-gray-300 dark:hover:border-white/30"
        >
          {isGuestLoading ? <Loader2 className="animate-spin" /> : <UserCircle2 size={20} />}
          Vào xem với tư cách Khách
        </button>

        <p className="text-center text-xs text-gray-400 mt-6">
          Dành cho GV-PHHS và Học sinh trường TH Trần Văn Dư
        </p>
      </div>
    </div>
  );
}

// --- PHẦN 3: BỌC ỨNG DỤNG TRONG ERROR BOUNDARY ---
export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
