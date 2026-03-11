import { Link, useLocation } from 'react-router-dom';

const menuItems = [
  { icon: '📋', label: '量表列表', path: '/inventory' },
  { icon: '📝', label: '任务管理', path: '/tasks' },
  { icon: '🔍', label: '探查关注', path: '/explore' }
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 bg-white border-r border-gray-200 min-h-screen p-4">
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
    </div>
  );
}
