import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getTaskList, createTask, updateTask, deleteTask } from '../../services/taskService';
import { getInventoryList } from '../../services/inventoryService';

interface Task {
  id: number;
  inventoryId: number;
  taskName: string;
  taskStatus: string;
  startTime: string;
  endTime: string;
  targetStudents: string;
  schoolYear: string;
  semester: string;
  taskLevel: string;
  description: string;
}

export default function TaskManagement() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({
    taskLevel: '',
    schoolYear: '',
    semester: '',
    name: ''
  });
  const listSectionRef = useRef<HTMLElement>(null);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [inventories, setInventories] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    taskName: '',
    inventoryId: '',
    taskStatus: '未开始',
    startTime: '',
    endTime: '',
    schoolYear: '',
    semester: '第一学期',
    taskLevel: '本区任务',
    description: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await getTaskList({ page, size: 8, ...filters });
        setTasks(res.data.records);
        setTotal(res.data.total);
      } catch (error) {
        console.error('Failed to fetch tasks:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [page, filters]);

  useEffect(() => {
    const fetchInventories = async () => {
      try {
        const res = await getInventoryList({ page: 1, size: 100 });
        setInventories(res.data.records);
      } catch (error) {
        console.error('Failed to fetch inventories:', error);
      }
    };
    fetchInventories();
  }, []);

  useEffect(() => {
    const inventoryId = searchParams.get('inventoryId');
    if (inventoryId && inventories.length > 0) {
      setFormData({...formData, inventoryId});
      setShowModal(true);
      setSearchParams({});
    }
  }, [inventories, searchParams]);

  const handleSubmit = async () => {
    try {
      const submitData = {
        ...formData,
        inventoryId: Number(formData.inventoryId),
        startTime: formData.startTime + 'T00:00:00',
        endTime: formData.endTime + 'T23:59:59',
        targetStudents: ''
      };
      if (editingTask) {
        await updateTask({ ...submitData, id: editingTask.id });
      } else {
        await createTask(submitData);
      }
      setShowModal(false);
      setEditingTask(null);
      setFormData({ taskName: '', inventoryId: '', taskStatus: '未开始', startTime: '', endTime: '', schoolYear: '', semester: '第一学期', taskLevel: '本区任务', description: '' });
      const res = await getTaskList({ page, size: 8, ...filters });
      setTasks(res.data.records);
      setTotal(res.data.total);
    } catch (error) {
      console.error('Failed to save task:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('确定要删除这个任务吗？')) {
      try {
        await deleteTask(id);
        const res = await getTaskList({ page, size: 8, ...filters });
        setTasks(res.data.records);
        setTotal(res.data.total);
      } catch (error) {
        console.error('Failed to delete task:', error);
      }
    }
  };

  useLayoutEffect(() => {
    if (listSectionRef.current && !loading) {
      listSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [page, loading]);

  const statusColors: Record<string, string> = {
    '未开始': 'bg-slate-100 text-slate-600',
    '进行中': 'bg-blue-50 text-blue-600',
    '已结束': 'bg-green-50 text-green-600'
  };

  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-10">
      <section ref={listSectionRef} className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">任务管理</h2>
            <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full">{total} 个任务</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg">🔍</span>
              <input
                type="text"
                placeholder="搜索任务名称..."
                value={filters.name}
                onChange={(e) => setFilters({...filters, name: e.target.value})}
                className="pl-12 pr-4 py-2.5 w-64 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm bg-white"
              />
            </div>
            <button onClick={() => { setShowModal(true); setEditingTask(null); setFormData({ taskName: '', inventoryId: '', taskStatus: '未开始', startTime: '', endTime: '', schoolYear: '', semester: '第一学期', taskLevel: '本区任务', description: '' }); }} className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition-all">
              <span>➕</span><span>创建任务</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 items-center bg-white p-4 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2">任务层级:</span>
            <button onClick={() => setFilters({...filters, taskLevel: ''})} className={`px-3 py-1 rounded-full text-xs font-semibold ${filters.taskLevel === '' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}>不限</button>
            <button onClick={() => setFilters({...filters, taskLevel: '本区任务'})} className={`px-3 py-1 rounded-full text-xs font-semibold ${filters.taskLevel === '本区任务' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}>本区任务</button>
            <button onClick={() => setFilters({...filters, taskLevel: '上级任务'})} className={`px-3 py-1 rounded-full text-xs font-semibold ${filters.taskLevel === '上级任务' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}>上级任务</button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tasks.map((task) => (
              <div key={task.id} className="group bg-white rounded-[1.5rem] border border-slate-100 p-6 hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-500 text-2xl">📋</div>
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${statusColors[task.taskStatus]}`}>{task.taskStatus}</span>
                </div>
                <div className="space-y-2 flex-1">
                  <h4 className="text-base font-bold text-slate-900 line-clamp-2 leading-tight group-hover:text-indigo-600 transition-colors">{task.taskName}</h4>
                  <p className="text-xs text-slate-500 line-clamp-2">{task.description || '暂无描述'}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-semibold rounded-md">{task.schoolYear}</span>
                  <span className="px-2 py-1 bg-amber-50 text-amber-600 text-[10px] font-semibold rounded-md">{task.semester}</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setEditingTask(task); setFormData({ taskName: task.taskName, inventoryId: task.inventoryId.toString(), taskStatus: task.taskStatus, startTime: task.startTime.split('T')[0], endTime: task.endTime.split('T')[0], schoolYear: task.schoolYear, semester: task.semester, taskLevel: task.taskLevel, description: task.description }); setShowModal(true); }} className="flex-1 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-medium hover:bg-slate-200 transition-colors">编辑</button>
                  <button onClick={() => handleDelete(task.id)} className="flex-1 py-2 bg-red-50 text-red-600 rounded-xl text-xs font-medium hover:bg-red-100 transition-colors">删除</button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-center pt-10">
          <div className="flex items-center gap-2">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:border-indigo-500 hover:text-indigo-600 transition-all disabled:opacity-50">←</button>
            {(() => {
              const totalPages = Math.ceil(total / 8);
              const pages = [];
              if (totalPages <= 5) {
                for (let i = 1; i <= totalPages; i++) pages.push(i);
              } else {
                for (let i = 1; i <= 4; i++) pages.push(i);
                if (totalPages > 5) pages.push('...', totalPages);
              }
              return pages.map((p, idx) =>
                p === '...' ? (
                  <span key={idx} className="px-2 text-slate-400">...</span>
                ) : (
                  <button key={p} onClick={() => setPage(p as number)} className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm transition-all ${page === p ? 'bg-slate-900 text-white' : 'border border-slate-200 text-slate-600 hover:border-indigo-500 hover:text-indigo-600'}`}>{p}</button>
                )
              );
            })()}
            <button onClick={() => setPage(p => p + 1)} disabled={page * 8 >= total} className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:border-indigo-500 hover:text-indigo-600 transition-all disabled:opacity-50">→</button>
          </div>
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold mb-4">{editingTask ? '编辑任务' : '创建任务'}</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">任务名称</label>
                <input type="text" value={formData.taskName} onChange={(e) => setFormData({...formData, taskName: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">关联量表</label>
                <select value={formData.inventoryId} onChange={(e) => setFormData({...formData, inventoryId: e.target.value})} className="w-full px-3 py-2 border rounded-lg">
                  <option value="">请选择量表</option>
                  {inventories.map(inv => <option key={inv.id} value={inv.id}>{inv.name}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">任务状态</label>
                  <select value={formData.taskStatus} onChange={(e) => setFormData({...formData, taskStatus: e.target.value})} className="w-full px-3 py-2 border rounded-lg">
                    <option value="未开始">未开始</option>
                    <option value="进行中">进行中</option>
                    <option value="已结束">已结束</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">任务层级</label>
                  <select value={formData.taskLevel} onChange={(e) => setFormData({...formData, taskLevel: e.target.value})} className="w-full px-3 py-2 border rounded-lg">
                    <option value="本区任务">本区任务</option>
                    <option value="上级任务">上级任务</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">开始时间</label>
                  <input type="date" value={formData.startTime} onChange={(e) => setFormData({...formData, startTime: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">结束时间</label>
                  <input type="date" value={formData.endTime} onChange={(e) => setFormData({...formData, endTime: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">学年</label>
                  <input type="text" placeholder="如：2024-2025" value={formData.schoolYear} onChange={(e) => setFormData({...formData, schoolYear: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">学期</label>
                  <select value={formData.semester} onChange={(e) => setFormData({...formData, semester: e.target.value})} className="w-full px-3 py-2 border rounded-lg">
                    <option value="第一学期">第一学期</option>
                    <option value="第二学期">第二学期</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">任务描述</label>
                <textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full px-3 py-2 border rounded-lg" rows={3}></textarea>
              </div>
              <div className="flex gap-3 pt-4">
                <button onClick={() => setShowModal(false)} className="flex-1 py-2 border rounded-lg hover:bg-slate-50">取消</button>
                <button onClick={handleSubmit} className="flex-1 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800">保存</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
