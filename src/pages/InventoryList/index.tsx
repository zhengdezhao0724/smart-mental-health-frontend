import { useState, useEffect } from 'react';
import { getInventoryList } from '../../services/inventoryService';

interface Inventory {
  id: number;
  name: string;
  isRecommended: boolean;
  schoolStage: string;
  module: string;
  type: string;
  description: string;
}

export default function InventoryList() {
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

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getInventoryList({ page, size: 10, ...filters });
      setInventories(res.data.records);
      setTotal(res.data.total);
    } catch (error) {
      console.error('Failed to fetch inventories:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page, filters]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">量表列表</h2>

      <div className="mb-6 flex gap-4">
        <select
          className="px-4 py-2 border rounded"
          value={filters.schoolStage}
          onChange={(e) => setFilters({...filters, schoolStage: e.target.value})}
        >
          <option value="">全学段</option>
          <option value="小学">小学</option>
          <option value="初中">初中</option>
          <option value="高中">高中</option>
        </select>

        <select
          className="px-4 py-2 border rounded"
          value={filters.module}
          onChange={(e) => setFilters({...filters, module: e.target.value})}
        >
          <option value="">全部</option>
          <option value="心理筛查">心理筛查</option>
          <option value="探查关注">探查关注</option>
        </select>

        <select
          className="px-4 py-2 border rounded"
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
          className="px-4 py-2 border rounded flex-1"
          value={filters.name}
          onChange={(e) => setFilters({...filters, name: e.target.value})}
        />
      </div>

      {loading ? (
        <div className="text-center py-8">加载中...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {inventories.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-lg">{item.name}</h3>
                {item.isRecommended && (
                  <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">推荐使用</span>
                )}
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                <p>学段: {item.schoolStage}</p>
                <p>模块: {item.module}</p>
                <p>类型: {item.type}</p>
                {item.description && <p className="mt-2">{item.description}</p>}
              </div>
              <button className="mt-4 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
                发布
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 flex justify-center gap-2">
        <button
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          上一页
        </button>
        <span className="px-4 py-2">第 {page} 页</span>
        <button
          onClick={() => setPage(p => p + 1)}
          disabled={page * 10 >= total}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          下一页
        </button>
      </div>
    </div>
  );
}
