import { NavLink } from 'react-router-dom';
import { useApp } from '../store/useStore';
import {
  FileText, Briefcase, Activity, Edit3, Kanban,
  MessageSquare, Database, Settings, Sparkles, User
} from 'lucide-react';

const navItems = [
  { to: '/resumes', icon: FileText, label: '简历管理中心' },
  { to: '/jobs', icon: Briefcase, label: 'JD 匹配广场' },
  { to: '/diagnosis', icon: Activity, label: '深度诊断引擎' },
  { to: '/workshop', icon: Edit3, label: '简历优化工坊' },
  { to: '/pipeline', icon: Kanban, label: '求职 Pipeline' },
  { to: '/interview', icon: MessageSquare, label: '面试模拟器' },
  { to: '/data', icon: Database, label: '数据管理中心' },
];

export default function Sidebar() {
  const { activeResumeId, resumes } = useApp();
  const activeResume = resumes.find(r => r.id === activeResumeId);

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col z-30">
      {/* Logo */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
            <Sparkles size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 tracking-tight">OfferHunter</h1>
            <p className="text-[10px] text-gray-400 -mt-0.5">求职匹配智能体</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-primary-50 text-primary-700 shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Active Resume */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center gap-2 mb-1">
          <User size={14} className="text-gray-400" />
          <span className="text-xs text-gray-400">当前激活简历</span>
        </div>
        {activeResume ? (
          <p className="text-sm font-medium text-gray-700 truncate">{activeResume.name}</p>
        ) : (
          <p className="text-sm text-gray-400 italic">未上传简历</p>
        )}
      </div>
    </aside>
  );
}
