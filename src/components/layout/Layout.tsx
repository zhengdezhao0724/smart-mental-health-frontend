import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useUserStore } from '../../store/userStore';

const menuItems = [
  { icon: '📋', label: '量表列表', path: '/inventory' },
  { icon: '📝', label: '任务管理', path: '/tasks' },
  { icon: '🔍', label: '探查关注', path: '/explore' }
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
    <div className="min-h-screen bg-gray-50 flex">
      {/* 侧边栏 */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
              智
            </div>
            <span className="font-bold text-lg">智慧心育</span>
          </div>
        </div>
        <nav className="flex-1 p-4">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
                location.pathname === item.path
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>

      {/* 主内容区 */}
      <div className="flex-1 flex flex-col">
        {/* 顶部导航栏 */}
        <nav className="bg-white shadow-sm border-b border-gray-200">
          <div className="px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-6">
              <Link to="/home" className="text-gray-700 hover:text-blue-600 font-medium">
                首页
              </Link>
              <Link to="/inventory" className="text-blue-600 font-medium">
                心育测评
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-700">{user?.realName}</span>
              <button
                onClick={handleLogout}
                className="text-gray-600 hover:text-gray-900"
              >
                退出
              </button>
            </div>
          </div>
        </nav>

        {/* 页面内容 */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
