import { useState } from 'react';
import { useUserStore } from '../../store/userStore';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const login = useUserStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(username, password);
      navigate('/home');
    } catch (err) {
      setError('用户名或密码错误');
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Side: Visual/Branding */}
      <div className="w-full md:w-1/2 bg-[#F3F4F6] flex items-center justify-center p-8 md:p-12 min-h-[400px] md:min-h-screen relative overflow-hidden">
        <div className="relative w-full max-w-md" style={{ aspectRatio: '1/1' }}>
          {/* Purple Rectangle Character */}
          <div className="character-float absolute top-[10%] left-[10%] w-32 h-40 bg-[#8B5CF6] rounded-2xl shadow-xl flex flex-col items-center justify-center gap-4 border-4 border-black/5">
            <div className="flex gap-3">
              <div className="w-4 h-4 bg-white rounded-full"></div>
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
            <div className="w-12 h-2 bg-white/40 rounded-full"></div>
          </div>

          {/* Black Rectangle Character */}
          <div className="character-float-delayed absolute bottom-[15%] right-[5%] w-36 h-44 bg-[#111827] rounded-3xl shadow-2xl flex flex-col items-center justify-center gap-5 z-10">
            <div className="flex gap-4">
              <div className="w-5 h-5 bg-white rounded-full relative overflow-hidden">
                <div className="absolute top-1 left-1 w-2 h-2 bg-black rounded-full"></div>
              </div>
              <div className="w-5 h-5 bg-white rounded-full relative overflow-hidden">
                <div className="absolute top-1 left-1 w-2 h-2 bg-black rounded-full"></div>
              </div>
            </div>
            <div className="w-10 h-6 border-b-4 border-white/80 rounded-full"></div>
          </div>

          {/* Orange Semicircle Character */}
          <div className="character-float absolute top-[10%] right-[15%] w-40 h-20 bg-[#F97316] rounded-t-full shadow-lg flex items-center justify-center gap-3 border-b-8 border-black/10">
            <div className="w-3 h-3 bg-white rounded-full mt-2"></div>
            <div className="w-3 h-3 bg-white rounded-full mt-2"></div>
          </div>

          {/* Yellow Shape Character */}
          <div className="character-float-delayed absolute bottom-[10%] left-[15%] w-36 h-36 bg-[#FACC15] shadow-xl flex flex-col items-center justify-center gap-2" style={{ borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }}>
            <div className="flex gap-2 mb-2">
              <div className="w-4 h-4 bg-black rounded-full"></div>
              <div className="w-4 h-4 bg-black rounded-full"></div>
            </div>
            <div className="w-8 h-8 rounded-full border-t-4 border-black"></div>
          </div>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full md:w-1/2 bg-white flex flex-col justify-center px-8 sm:px-16 lg:px-32 py-16">
        <div className="max-w-md w-full mx-auto">
          <div className="mb-10">
            <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-2">欢迎回来！</h1>
            <p className="text-slate-500">请输入您的详细信息以登录。</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="input-border-focus">
              <label htmlFor="email" className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Account</label>
              <input
                type="text"
                id="email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="student01"
                className="w-full py-3 bg-transparent border-b-2 border-slate-100 focus:outline-none placeholder:text-slate-300 text-slate-800 transition-all"
                required
              />
            </div>

            <div className="input-border-focus">
              <label htmlFor="password" className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full py-3 bg-transparent border-b-2 border-slate-100 focus:outline-none placeholder:text-slate-300 text-slate-800 transition-all"
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center">
                  <input
                    type="checkbox"
                    id="remember"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="sr-only"
                  />
                  <div className={`w-5 h-5 border-2 rounded-md transition-all flex items-center justify-center ${
                    rememberMe ? 'bg-black border-black' : 'border-slate-200'
                  }`}>
                    <svg className={`w-3 h-3 text-white transition-transform ${
                      rememberMe ? 'scale-100' : 'scale-0'
                    }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">Remember for 30 days</span>
              </label>
              <a href="#" className="text-sm font-semibold text-slate-900 hover:underline">Forgot password?</a>
            </div>

            {error && (
              <div className="text-red-600 text-sm bg-red-50 px-4 py-2 rounded-lg">
                {error}
              </div>
            )}

            <div className="space-y-4 pt-4">
              <button
                type="submit"
                className="w-full bg-black text-white py-4 rounded-xl font-semibold hover:bg-slate-800 transition-all active:scale-[0.98] shadow-lg shadow-black/5"
              >
                Log in
              </button>
            </div>
          </form>

          <p className="mt-12 text-center text-slate-500">
            Don't have an account?{' '}
            <a href="#" className="text-slate-900 font-bold hover:underline">Sign Up</a>
          </p>
        </div>
      </div>
    </div>
  );
}
