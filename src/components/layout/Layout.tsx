import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useUserStore } from '../../store/userStore';

export default function Layout() {
  const { user, logout } = useUserStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <span className="text-xl font-bold text-blue-600">智慧心育</span>
              </div>
              <div className="ml-6 flex space-x-8">
                <Link to="/home" className="inline-flex items-center px-1 pt-1 text-gray-900 hover:text-blue-600">
                  首页
                </Link>
                <Link to="/inventory" className="inline-flex items-center px-1 pt-1 text-gray-900 hover:text-blue-600">
                  心育测评
                </Link>
              </div>
            </div>
            <div className="flex items-center">
              <span className="text-gray-700 mr-4">{user?.realName}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm text-gray-700 hover:text-gray-900"
              >
                退出
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
