import { useState, useMemo } from 'react';
import { useApp } from '../store/useStore';
import { mockJobs } from '../data/mockJobs';
import { JobPosting, CustomJD } from '../types';
import { Search, MapPin, Banknote, Filter, Plus, Briefcase, Trash2, X, ChevronDown, Zap, ExternalLink, FileSearch } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function JobMatchSquare() {
  const navigate = useNavigate();
  const { resumes, activeResumeId, customJDs, addCustomJD, deleteCustomJD } = useApp();
  const activeResume = resumes.find(r => r.id === activeResumeId);

  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  const [showCustomJD, setShowCustomJD] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customCompany, setCustomCompany] = useState('');
  const [customText, setCustomText] = useState('');

  const [expandedJob, setExpandedJob] = useState<string | null>(null);

  // Compute match scores (simulated)
  const jobsWithScore = useMemo(() => {
    return mockJobs.map(job => ({
      ...job,
      matchScore: activeResume
        ? Math.floor(Math.random() * 40) + 45 // 45-85 range for demo
        : 0
    }));
  }, [activeResume]);

  const filtered = useMemo(() => {
    let arr = [...jobsWithScore];
    if (search) {
      const s = search.toLowerCase();
      arr = arr.filter(j => j.title.toLowerCase().includes(s) || j.company.toLowerCase().includes(s) || j.category.toLowerCase().includes(s));
    }
    if (cityFilter) arr = arr.filter(j => j.city === cityFilter);
    if (categoryFilter) arr = arr.filter(j => j.category === categoryFilter);
    if (typeFilter) arr = arr.filter(j => j.type === typeFilter);
    arr.sort((a, b) => b.matchScore - a.matchScore);
    return arr;
  }, [search, cityFilter, categoryFilter, typeFilter, jobsWithScore]);

  const cities = [...new Set(mockJobs.map(j => j.city))];
  const categories = [...new Set(mockJobs.map(j => j.category))];

  function handleAddCustomJD() {
    if (!customText.trim() || !customTitle.trim()) return;
    const keywords = extractKeywords(customText);
    addCustomJD({ title: customTitle, company: customCompany || '自定义', rawText: customText, keywords });
    setCustomTitle('');
    setCustomCompany('');
    setCustomText('');
    setShowCustomJD(false);
  }

  function goDiagnose(job: JobPosting) {
    navigate(`/diagnosis?jobId=${job.id}`);
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">JD 匹配广场</h1>
          <p className="text-sm text-gray-500 mt-1">浏览岗位并查看匹配度，或粘贴自定义JD分析</p>
        </div>
        <button onClick={() => setShowCustomJD(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-accent-500 to-purple-500 text-white rounded-xl hover:opacity-90 transition shadow-sm text-sm font-medium">
          <FileSearch size={16} /> 我要分析特定岗位
        </button>
      </div>

      {/* Custom JD Modal */}
      {showCustomJD && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-[600px] shadow-xl max-h-[80vh] overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">自定义岗位分析</h3>
              <button onClick={() => setShowCustomJD(false)} className="p-1 text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <p className="text-xs text-gray-400 mb-4">从招聘网站复制JD全文粘贴到下方，系统将自动提取关键词并保存。</p>
            <input placeholder="岗位名称（如：产品经理实习生）" value={customTitle}
              onChange={e => setCustomTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-purple-300" />
            <input placeholder="公司名称（选填）" value={customCompany}
              onChange={e => setCustomCompany(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-purple-300" />
            <textarea value={customText} onChange={e => setCustomText(e.target.value)}
              placeholder="粘贴完整的JD内容..." rows={6}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-300" />
            <div className="flex justify-between mt-4">
              <div>
                <p className="text-[11px] text-gray-400">提示：也支持粘贴JD截图，系统会尝试提取文字（演示模式仅支持文本）</p>
              </div>
              <button onClick={handleAddCustomJD} disabled={!customText.trim() || !customTitle.trim()}
                className="px-5 py-2 bg-purple-500 text-white rounded-lg text-sm hover:bg-purple-600 disabled:opacity-40 disabled:cursor-not-allowed transition">
                保存并分析
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="搜索岗位、公司或类别..." className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-300" />
        </div>
        <select value={cityFilter} onChange={e => setCityFilter(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-300">
          <option value="">全部城市</option>
          {cities.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-300">
          <option value="">全部类型</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-300">
          <option value="">全部性质</option>
          <option value="校招">校招</option>
          <option value="实习">实习</option>
          <option value="社招">社招</option>
        </select>
        {activeResume && (
          <span className="text-xs text-primary-600 bg-primary-50 px-3 py-1.5 rounded-full font-medium">
            已激活简历：{activeResume.name}
          </span>
        )}
      </div>

      {/* Custom JDs */}
      {customJDs.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <h2 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <Zap size={16} className="text-purple-500" /> 我的目标岗位
          </h2>
          <div className="flex flex-wrap gap-2">
            {customJDs.map(jd => (
              <div key={jd.id} className="group flex items-center gap-2 px-3 py-1.5 bg-purple-50 text-purple-700 text-xs rounded-full border border-purple-200">
                <span>{jd.title}@{jd.company}</span>
                <span className="text-purple-400">{jd.keywords.length}个关键词</span>
                <button onClick={() => deleteCustomJD(jd.id)} className="opacity-0 group-hover:opacity-100 text-purple-400 hover:text-red-500 transition">×</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Match message */}
      {!activeResume && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm text-amber-700 flex items-center gap-2">
          <Zap size={16} /> 请先在「简历管理中心」上传简历，即可查看岗位匹配度评分
        </div>
      )}

      {/* Job Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(job => (
          <div key={job.id} className="bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-lg hover:border-gray-300 transition-all group">
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 text-sm truncate">{job.title}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{job.company}</p>
              </div>
              {activeResume && (
                <div className={`ml-2 px-2.5 py-1 rounded-full text-xs font-bold ${
                  job.matchScore >= 75 ? 'bg-green-100 text-green-700' :
                  job.matchScore >= 60 ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {job.matchScore}%
                </div>
              )}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 bg-gray-50 text-gray-500 rounded-full">
                <MapPin size={10} /> {job.city}
              </span>
              <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 bg-gray-50 text-gray-500 rounded-full">
                <Banknote size={10} /> {job.salary}
              </span>
              <span className="text-[10px] px-2 py-0.5 bg-primary-50 text-primary-600 rounded-full">{job.type}</span>
              <span className="text-[10px] px-2 py-0.5 bg-gray-50 text-gray-500 rounded-full">{job.category}</span>
            </div>

            {/* Description */}
            <p className="text-xs text-gray-600 line-clamp-2 mb-3">{job.description}</p>

            {/* Keywords */}
            <div className="flex flex-wrap gap-1 mb-4">
              {job.keywords.slice(0, 5).map((kw, i) => (
                <span key={i} className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded">{kw}</span>
              ))}
              {job.keywords.length > 5 && <span className="text-[10px] text-gray-400">+{job.keywords.length - 5}</span>}
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button onClick={() => goDiagnose(job)}
                className="flex-1 py-2 bg-primary-500 text-white text-xs font-medium rounded-lg hover:bg-primary-600 transition flex items-center justify-center gap-1">
                <Zap size={12} /> AI诊断
              </button>
              <button onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
                className="px-3 py-2 border border-gray-200 text-gray-500 text-xs rounded-lg hover:bg-gray-50 transition">
                <ChevronDown size={12} className={`transition-transform ${expandedJob === job.id ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Expand */}
            {expandedJob === job.id && (
              <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
                <div>
                  <p className="text-[11px] font-medium text-gray-600 mb-1.5">岗位要求</p>
                  <ul className="space-y-1">
                    {job.requirements.map((req, i) => (
                      <li key={i} className="text-xs text-gray-500 flex items-start gap-1.5">
                        <span className="text-primary-400 mt-0.5">•</span> {req}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[11px] font-medium text-gray-600 mb-1.5">核心关键词</p>
                  <div className="flex flex-wrap gap-1">
                    {job.keywords.map((kw, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 bg-primary-50 text-primary-600 rounded-full">{kw}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <Search size={40} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">没有找到匹配的岗位</p>
        </div>
      )}
    </div>
  );
}

function extractKeywords(text: string): string[] {
  const db = ['产品设计', '数据分析', '用户调研', '需求分析', 'Figma', 'Axure', 'A/B测试', '用户增长',
    '项目管理', '竞品分析', '交互设计', 'SQL', 'Python', 'Excel', '用户画像', '需求文档', '原型设计',
    'React', 'Vue', 'JavaScript', 'TypeScript', 'Node.js', 'Java', 'Go', '前端', '后端', '算法',
    '运营', '社群运营', '内容运营', '活动策划', '文案撰写', '新媒体', '机器学习', '深度学习'];
  const found: string[] = [];
  db.forEach(kw => {
    if (text.toLowerCase().includes(kw.toLowerCase())) found.push(kw);
  });
  return found.length > 0 ? found : ['岗位分析', '需求匹配'];
}
