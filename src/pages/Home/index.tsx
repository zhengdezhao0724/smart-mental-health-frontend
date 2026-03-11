import { useEffect } from 'react';
import { useUserStore } from '../../store/userStore';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Home() {
  const { user, logout } = useUserStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-4xl mx-auto"
      >
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">欢迎回来，{user?.realName}</h1>
          <div className="space-y-4">
            <p className="text-gray-600">用户名: {user?.username}</p>
            <p className="text-gray-600">用户类型: {user?.userType}</p>
          </div>
          <button
            onClick={handleLogout}
            className="mt-6 px-6 py-2 bg-secondary hover:bg-opacity-80 text-white rounded-lg transition"
          >
            退出登录
          </button>
        </div>
      </motion.div>
    </div>
  );
}
