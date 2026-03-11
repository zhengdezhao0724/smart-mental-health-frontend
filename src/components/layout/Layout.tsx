import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useUserStore } from '../../store/userStore';

const menuItems = [
  { icon: '📋', label: '量表列表', path: '/inventory' },
  { icon: '📝', label: '任务管理', path: '/tasks' },
  { icon: '👁️', label: '探查关注', path: '/explore' }
];

export default function Layout() {
  const { user, logout } = useUserStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* 侧边栏 */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col sticky top-0 h-screen z-50">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <span className="text-2xl">🧠</span>
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">智慧心育</span>
        </div>

        <nav className="flex-1 px-4 mt-4 space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                location.pathname === item.path
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
              {location.pathname === item.path && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600"></div>
              )}
            </Link>
          ))}

          <div className="pt-8 pb-4">
            <p className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider">数据分析</p>
          </div>
          <Link
            to="/reports"
            className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-900 rounded-xl transition-all"
          >
            <span className="text-xl">📊</span>
            <span>统计报表</span>
          </Link>
        </nav>

        <div className="p-4 mt-auto border-t border-slate-50">
          <div className="bg-slate-50 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden ring-2 ring-white">
              <div className="w-full h-full bg-gradient-to-br from-indigo-400 to-purple-500"></div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">{user?.realName || '用户'}</p>
              <p className="text-xs text-slate-500 truncate">{user?.userType || '咨询师'}</p>
            </div>
            <button onClick={handleLogout} className="text-slate-400 hover:text-slate-600">
              ⚙️
            </button>
          </div>
        </div>
      </aside>

      {/* 主内容区 */}
      <div className="flex-1 flex flex-col">
        {/* 顶部导航栏 */}
        <header className="h-16 px-8 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between sticky top-0 z-40">
          <h1 className="text-lg font-semibold text-slate-800">测评工作台</h1>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors relative">
              <span className="text-xl">🔔</span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-6 w-[1px] bg-slate-200"></div>
            <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-slate-800 transition-all">
              <span>➕</span>
              <span>创建测评</span>
            </button>
          </div>
        </header>

        {/* 页面内容 */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
