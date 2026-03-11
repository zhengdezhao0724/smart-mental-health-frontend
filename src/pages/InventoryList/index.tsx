import { useState, useEffect } from 'react';
import { getInventoryList, getRecommendedInventories } from '../../services/inventoryService';

interface Inventory {
  id: number;
  name: string;
  isRecommended: boolean;
  schoolStage: string;
  module: string;
  type: string;
  description: string;
}

const gradients = [
  'from-yellow-400 to-orange-400',
  'from-blue-400 to-indigo-500',
  'from-green-400 to-teal-500',
  'from-purple-400 to-pink-500',
  'from-cyan-400 to-blue-500',
  'from-red-400 to-rose-500'
];

export default function InventoryList() {
  const [recommended, setRecommended] = useState<Inventory[]>([]);
  const [inventories, setInventories] = useState<Inventory[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({
    schoolStage: '',
    module: '',
    type: '',
    name: ''
  });

  const fetchRecommended = async () => {
    try {
      const res = await getRecommendedInventories();
      setRecommended(res.data);
    } catch (error) {
      console.error('Failed to fetch recommended:', error);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getInventoryList({ page, size: 9, ...filters });
      setInventories(res.data.records);
      setTotal(res.data.total);
    } catch (error) {
      console.error('Failed to fetch inventories:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommended();
  }, []);

  useEffect(() => {
    fetchData();
  }, [page, filters]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* 量表推荐 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">量表推荐</h2>
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">创建任务</button>
          </div>
          <p className="text-gray-500 mb-6">为您推荐学段、常用的量表组合</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommended.map((item, idx) => (
              <div key={item.id} className={`bg-gradient-to-br ${gradients[idx % gradients.length]} rounded-2xl p-6 text-white shadow-lg relative overflow-hidden`}>
                <div className="absolute top-2 left-2 flex gap-1">
                  {item.schoolStage?.split('、').map((stage, i) => (
                    <span key={i} className="px-2 py-1 bg-white/20 rounded text-xs">{stage}</span>
                  ))}
                </div>
                <div className="mt-12 mb-4">
                  <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                </div>
                <div className="flex gap-2 mb-4">
                  <span className="px-2 py-1 bg-white/30 rounded text-xs">{item.module}</span>
                  <span className="px-2 py-1 bg-white/30 rounded text-xs">推荐使用</span>
                </div>
                <p className="text-sm text-white/80 mb-4">四年级以上适用</p>
                <button className="w-full bg-white/90 text-blue-600 py-2 rounded-lg font-medium hover:bg-white">发布</button>
              </div>
            ))}
          </div>
        </div>

        {/* 量表列表 */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">量表列表</h2>

          <div className="mb-6 flex gap-4 flex-wrap">
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg bg-white"
              value={filters.schoolStage}
              onChange={(e) => setFilters({...filters, schoolStage: e.target.value})}
            >
              <option value="">全学段</option>
              <option value="小学">小学</option>
              <option value="初中">初中</option>
              <option value="高中">高中</option>
              <option value="职教">职教</option>
            </select>

            <select
              className="px-4 py-2 border border-gray-300 rounded-lg bg-white"
              value={filters.module}
              onChange={(e) => setFilters({...filters, module: e.target.value})}
            >
              <option value="">全部</option>
              <option value="心理筛查">心理筛查</option>
              <option value="探查关注">探查关注</option>
            </select>

            <select
              className="px-4 py-2 border border-gray-300 rounded-lg bg-white"
              value={filters.type}
              onChange={(e) => setFilters({...filters, type: e.target.value})}
            >
              <option value="">全部</option>
              <option value="筛查量表">筛查量表</option>
              <option value="评估量表">评估量表</option>
              <option value="诊断量表">诊断量表</option>
            </select>

            <input
              type="text"
              placeholder="请输入量表名称"
              className="px-4 py-2 border border-gray-300 rounded-lg flex-1 min-w-[200px]"
              value={filters.name}
              onChange={(e) => setFilters({...filters, name: e.target.value})}
            />
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {inventories.map((item, idx) => (
                <div key={item.id} className={`bg-gradient-to-br ${gradients[idx % gradients.length]} rounded-2xl p-6 text-white shadow-lg relative overflow-hidden`}>
                  <div className="absolute top-3 left-3 flex gap-1 flex-wrap">
                    {item.schoolStage?.split('、').map((stage, i) => (
                      <span key={i} className="px-2 py-1 bg-white/20 rounded text-xs">{stage}</span>
                    ))}
                  </div>
                  <div className="mt-12 mb-3">
                    <h3 className="text-lg font-bold">{item.name}</h3>
                  </div>
                  <p className="text-sm text-white/80 mb-4 line-clamp-2">{item.description}</p>
                  <button className="w-full bg-white/90 text-blue-600 py-2 rounded-lg font-medium hover:bg-white transition">
                    发布
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 flex justify-center items-center gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              上一页
            </button>
            <span className="px-4 py-2 text-gray-600">第 {page} 页</span>
            <button
              onClick={() => setPage(p => p + 1)}
              disabled={page * 9 >= total}
              className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              下一页
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
