import { useState } from 'react';
import { useApp } from '../store/useStore';
import { KanbanCard, KanbanColumn } from '../types';
import { Plus, Trash2, GripVertical, Bell, Calendar, ChevronDown, ChevronUp, BarChart3, Download, Upload } from 'lucide-react';

const COLUMNS: { id: KanbanColumn; title: string; color: string; icon: string }[] = [
  { id: 'interested', title: '意向岗位', color: 'bg-blue-50 border-blue-200', icon: '⭐' },
  { id: 'applied', title: '已投递', color: 'bg-green-50 border-green-200', icon: '📤' },
  { id: 'preparing', title: '笔试/面试准备', color: 'bg-amber-50 border-amber-200', icon: '📚' },
  { id: 'interviewing', title: '面试中', color: 'bg-purple-50 border-purple-200', icon: '💼' },
  { id: 'finished', title: '已结束', color: 'bg-gray-50 border-gray-200', icon: '✅' },
];

export default function PipelineBoard() {
  const { kanbanCards, addKanbanCard, updateKanbanCard, deleteKanbanCard, resumes, activeResumeId } = useApp();
  const activeResume = resumes.find(r => r.id === activeResumeId);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newCard, setNewCard] = useState({ company: '', title: '', notes: '' });
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [showStats, setShowStats] = useState(false);

  function handleAdd() {
    if (!newCard.company.trim() || !newCard.title.trim()) return;
    const card: KanbanCard = {
      id: 'card-' + crypto.randomUUID(),
      company: newCard.company,
      title: newCard.title,
      matchScore: Math.floor(Math.random() * 30) + 50,
      resumeVersion: activeResume?.name || '未知',
      notes: newCard.notes,
      status: 'interested',
    };
    addKanbanCard(card);
    setNewCard({ company: '', title: '', notes: '' });
    setShowAddForm(false);
  }

  function moveCard(cardId: string, to: KanbanColumn) {
    updateKanbanCard(cardId, {
      status: to,
      ...(to === 'applied' ? { appliedDate: new Date().toISOString() } : {}),
    });
  }

  function setReminder(cardId: string) {
    if ('Notification' in window && Notification.permission === 'granted') {
      const card = kanbanCards.find(c => c.id === cardId);
      if (!card) return;
      const interviewDate = prompt('请输入面试日期时间 (YYYY-MM-DD HH:mm)：');
      if (!interviewDate) return;
      const target = new Date(interviewDate);
      const now = new Date();
      const delay = target.getTime() - now.getTime() - 24 * 60 * 60 * 1000; // 1 day before
      if (delay > 0) {
        setTimeout(() => {
          new Notification('OfferHunter 面试提醒', {
            body: `明天有 ${card.company} 的 ${card.title} 面试！`,
          });
        }, delay);
        alert(`已设置提醒：面试前1天将收到浏览器通知`);
      } else {
        alert('请设置一个未来的时间');
      }
    } else {
      Notification.requestPermission().then(perm => {
        if (perm === 'granted') setReminder(cardId);
        else alert('请在浏览器设置中允许通知权限');
      });
    }
  }

  const stats = {
    total: kanbanCards.length,
    applied: kanbanCards.filter(c => c.status === 'applied' || c.status === 'preparing' || c.status === 'interviewing').length,
    interviewing: kanbanCards.filter(c => c.status === 'interviewing').length,
    finished: kanbanCards.filter(c => c.status === 'finished').length,
  };

  return (
    <div className="max-w-full mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">求职 Pipeline 看板</h1>
          <p className="text-sm text-gray-500 mt-1">拖拽管理求职进度（点击状态可移动卡片）</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowStats(!showStats)}
            className="px-4 py-2 border border-gray-200 text-gray-600 text-sm rounded-xl hover:bg-gray-50 flex items-center gap-2 transition">
            <BarChart3 size={16} /> 统计
          </button>
          <button onClick={() => setShowAddForm(true)}
            className="px-4 py-2 bg-primary-500 text-white text-sm rounded-xl hover:bg-primary-600 transition flex items-center gap-2">
            <Plus size={16} /> 添加岗位
          </button>
        </div>
      </div>

      {/* Stats */}
      {showStats && (
        <div className="bg-white rounded-2xl border border-gray-200 p-4 grid grid-cols-4 gap-4">
          {[
            { label: '总计', value: stats.total, color: 'text-blue-600' },
            { label: '进行中', value: stats.applied, color: 'text-green-600' },
            { label: '面试中', value: stats.interviewing, color: 'text-purple-600' },
            { label: '已结束', value: stats.finished, color: 'text-gray-600' },
          ].map((s, i) => (
            <div key={i} className="text-center p-3 bg-gray-50 rounded-xl">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-[11px] text-gray-400">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Add form */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-[440px] shadow-xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">添加目标岗位</h3>
            <input placeholder="公司名称" value={newCard.company} onChange={e => setNewCard(p => ({ ...p, company: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-primary-300" />
            <input placeholder="岗位名称" value={newCard.title} onChange={e => setNewCard(p => ({ ...p, title: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-primary-300" />
            <textarea placeholder="备注（选填）" value={newCard.notes} onChange={e => setNewCard(p => ({ ...p, notes: e.target.value }))}
              rows={2} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none mb-4 focus:outline-none focus:ring-2 focus:ring-primary-300" />
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowAddForm(false)} className="px-4 py-2 text-sm text-gray-600">取消</button>
              <button onClick={handleAdd} className="px-4 py-2 bg-primary-500 text-white text-sm rounded-lg hover:bg-primary-600">添加</button>
            </div>
          </div>
        </div>
      )}

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4" style={{ minHeight: '500px' }}>
        {COLUMNS.map(col => {
          const cards = kanbanCards.filter(c => c.status === col.id);
          return (
            <div key={col.id} className={`rounded-2xl border p-3 ${col.color} bg-white`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-700">
                  {col.icon} {col.title}
                </h3>
                <span className="text-xs text-gray-400 bg-white px-2 py-0.5 rounded-full">{cards.length}</span>
              </div>
              <div className="space-y-2">
                {cards.map(card => (
                  <div key={card.id} className="bg-white rounded-xl border border-gray-100 p-3 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-1">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-gray-800 truncate">{card.title}</p>
                        <p className="text-[10px] text-gray-400">{card.company}</p>
                      </div>
                      <button onClick={() => deleteKanbanCard(card.id)}
                        className="p-0.5 text-gray-300 hover:text-red-500 transition flex-shrink-0">
                        <Trash2 size={12} />
                      </button>
                    </div>

                    {/* Match score */}
                    <div className="flex items-center gap-2 my-2">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${
                          card.matchScore >= 70 ? 'bg-green-500' : card.matchScore >= 50 ? 'bg-amber-400' : 'bg-red-400'
                        }`} style={{ width: `${card.matchScore}%` }} />
                      </div>
                      <span className={`text-[10px] font-bold ${
                        card.matchScore >= 70 ? 'text-green-600' : card.matchScore >= 50 ? 'text-amber-600' : 'text-red-600'
                      }`}>{card.matchScore}%</span>
                    </div>

                    {/* Expanded section */}
                    {expandedCard === card.id && (
                      <div className="text-[10px] text-gray-500 mt-2 pt-2 border-t border-gray-100 space-y-1">
                        <p>简历: {card.resumeVersion}</p>
                        {card.appliedDate && <p>投递: {new Date(card.appliedDate).toLocaleDateString('zh-CN')}</p>}
                        {card.notes && <p>备注: {card.notes}</p>}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
                      <button onClick={() => setExpandedCard(expandedCard === card.id ? null : card.id)}
                        className="text-[10px] text-gray-400 hover:text-gray-600 flex items-center gap-0.5">
                        {expandedCard === card.id ? <ChevronUp size={10} /> : <ChevronDown size={10} />}
                        {expandedCard === card.id ? '收起' : '详情'}
                      </button>
                      <div className="flex gap-1">
                        {col.id !== 'finished' && (
                          <button onClick={() => setReminder(card.id)}
                            className="p-1 text-gray-300 hover:text-amber-500 transition" title="设置提醒">
                            <Bell size={12} />
                          </button>
                        )}
                        {/* Move to next column */}
                        {COLUMNS.filter(c => c.id !== col.id).slice(0, 2).map(next => (
                          <button key={next.id} onClick={() => moveCard(card.id, next.id)}
                            className="text-[9px] px-1.5 py-0.5 bg-gray-50 text-gray-400 rounded hover:bg-gray-100 hover:text-gray-600 transition"
                            title={`移动到"${next.title}"`}>
                            →
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
                {cards.length === 0 && (
                  <p className="text-[10px] text-gray-300 text-center py-4">暂无卡片</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
