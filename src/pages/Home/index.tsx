import { useEffect } from 'react';
import { useUserStore } from '../../store/userStore';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Home() {
  const { user } = useUserStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  return (
    <div className="p-8">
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
        </div>
      </motion.div>
    </div>
  );
}
