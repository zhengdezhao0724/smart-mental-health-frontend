import { useState, useEffect } from 'react';
import { getInventoryList, getRecommendedInventories, getInventoryCount } from '../../services/inventoryService';

interface Inventory {
  id: number;
  name: string;
  isRecommended: boolean;
  schoolStage: string;
  module: string;
  type: string;
  description: string;
}

export default function SuperdesignInventory() {
  const [recommended, setRecommended] = useState<Inventory[]>([]);
  const [inventories, setInventories] = useState<Inventory[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [filters, setFilters] = useState({
    schoolStage: '',
    module: '',
    type: '',
    name: ''
  });

  useEffect(() => {
    const fetchRecommended = async () => {
      try {
        const res = await getRecommendedInventories();
        setRecommended(res.data);
      } catch (error) {
        console.error('Failed to fetch recommended:', error);
      }
    };
    const fetchCount = async () => {
      try {
        const res = await getInventoryCount();
        setTotalCount(res.data);
      } catch (error) {
        console.error('Failed to fetch count:', error);
      }
    };
    fetchRecommended();
    fetchCount();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await getInventoryList({ page, size: 6, ...filters });
        setInventories(res.data.records);
        setTotal(res.data.total);
      } catch (error) {
        console.error('Failed to fetch inventories:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [page, filters]);

  const gradients = [
    'from-orange-400 via-orange-300 to-yellow-200',
    'from-indigo-500 via-indigo-600 to-purple-600',
    'from-emerald-400 via-emerald-500 to-cyan-500'
  ];
  const textColors = ['text-orange-600', 'text-indigo-600', 'text-emerald-600'];

  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-10">
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">量表推荐</h2>
              <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-semibold rounded-full">HOT</span>
            </div>
            <p className="text-slate-500 text-sm ml-7">根据近期测评热度为您智能挑选的高频量表</p>
          </div>
          <a href="#" className="text-indigo-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
            查看更多 →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recommended.slice(0, 3).map((item, idx) => (
            <div key={item.id} className={`relative group overflow-hidden rounded-[2rem] p-8 h-64 flex flex-col justify-between bg-gradient-to-br ${gradients[idx]} text-white shadow-xl hover:shadow-2xl transition-all duration-300`}>
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 rounded-full blur-3xl group-hover:scale-125 transition-transform"></div>
              <div className="space-y-4 relative z-10">
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-lg text-xs font-semibold">{item.schoolStage}</span>
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-lg text-xs font-semibold">{item.module}</span>
                </div>
                <h3 className="text-2xl font-bold leading-tight">{item.name}</h3>
              </div>
              <button className={`relative z-10 bg-white ${textColors[idx]} px-6 py-2.5 rounded-full font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-lg`}>
                立即发布
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">量表列表</h2>
            <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full">{totalCount} 个量表</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg">🔍</span>
              <input
                type="text"
                placeholder="搜索量表名称、模块..."
                value={filters.name}
                onChange={(e) => setFilters({...filters, name: e.target.value})}
                className="pl-12 pr-4 py-2.5 w-64 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm bg-white"
              />
            </div>
            <div className="flex items-center bg-white rounded-xl border border-slate-200 p-1">
              <button className="px-4 py-1.5 rounded-lg text-sm font-medium bg-slate-900 text-white shadow-sm">全部</button>
              <button className="px-4 py-1.5 rounded-lg text-sm font-medium text-slate-500 hover:text-slate-900">自评量表</button>
              <button className="px-4 py-1.5 rounded-lg text-sm font-medium text-slate-500 hover:text-slate-900">他评量表</button>
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-sm font-medium text-slate-600">
              <span>🔽</span><span>筛选</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 items-center bg-white p-4 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2">适用学段:</span>
            <button onClick={() => setFilters({...filters, schoolStage: ''})} className={`px-3 py-1 rounded-full text-xs font-semibold ${filters.schoolStage === '' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}>不限</button>
            <button onClick={() => setFilters({...filters, schoolStage: '幼儿园'})} className={`px-3 py-1 rounded-full text-xs font-semibold ${filters.schoolStage === '幼儿园' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}>幼儿园</button>
            <button onClick={() => setFilters({...filters, schoolStage: '小学'})} className={`px-3 py-1 rounded-full text-xs font-semibold ${filters.schoolStage === '小学' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}>小学</button>
            <button onClick={() => setFilters({...filters, schoolStage: '初中'})} className={`px-3 py-1 rounded-full text-xs font-semibold ${filters.schoolStage === '初中' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}>初中</button>
            <button onClick={() => setFilters({...filters, schoolStage: '高中'})} className={`px-3 py-1 rounded-full text-xs font-semibold ${filters.schoolStage === '高中' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}>高中</button>
            <button onClick={() => setFilters({...filters, schoolStage: '大学'})} className={`px-3 py-1 rounded-full text-xs font-semibold ${filters.schoolStage === '大学' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}>大学</button>
          </div>
          <div className="h-4 w-[1px] bg-slate-200 hidden md:block"></div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2">所属模块:</span>
            <button onClick={() => setFilters({...filters, module: ''})} className={`px-3 py-1 rounded-full text-xs font-semibold ${filters.module === '' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}>不限</button>
            <button onClick={() => setFilters({...filters, module: '学业发展'})} className={`px-3 py-1 rounded-full text-xs font-semibold ${filters.module === '学业发展' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}>学业发展</button>
            <button onClick={() => setFilters({...filters, module: '情绪调节'})} className={`px-3 py-1 rounded-full text-xs font-semibold ${filters.module === '情绪调节' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}>情绪调节</button>
            <button onClick={() => setFilters({...filters, module: '人际交往'})} className={`px-3 py-1 rounded-full text-xs font-semibold ${filters.module === '人际交往' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}>人际交往</button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {inventories.map((item) => (
              <div key={item.id} className="group bg-white rounded-[1.5rem] border border-slate-100 p-6 hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-500 text-2xl">📋</div>
                  <span className="px-2 py-0.5 bg-slate-100 text-[10px] font-bold text-slate-500 rounded text-nowrap">{item.type}</span>
                </div>
                <div className="space-y-2 flex-1">
                  <h4 className="text-base font-bold text-slate-900 line-clamp-2 leading-tight group-hover:text-indigo-600 transition-colors">{item.name}</h4>
                  <p className="text-xs text-slate-500 line-clamp-2">{item.description}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-semibold rounded-md">{item.schoolStage}</span>
                  <span className="px-2 py-1 bg-amber-50 text-amber-600 text-[10px] font-semibold rounded-md">{item.module}</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <span className="text-xs text-slate-400">查看详情</span>
                  <a href="#" className="text-xs font-bold text-slate-900 hover:text-indigo-600">→</a>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-center pt-10">
          <div className="flex items-center gap-2">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:border-indigo-500 hover:text-indigo-600 transition-all disabled:opacity-50">←</button>
            <button className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-sm">{page}</button>
            <button onClick={() => setPage(p => p + 1)} disabled={page * 6 >= total} className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:border-indigo-500 hover:text-indigo-600 transition-all disabled:opacity-50">→</button>
          </div>
        </div>
      </section>
    </div>
  );
}
