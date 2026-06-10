import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useApp } from '../store/useStore';
import { mockJobs } from '../data/mockJobs';
import { DiagnosisResult, Suggestion } from '../types';
import { Activity, Target, AlertTriangle, CheckCircle, XCircle, ArrowRight, ArrowUp, History, ChevronRight, Sparkles, Zap, Clock, Eye } from 'lucide-react';

export default function DiagnosisEngine() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { resumes, activeResumeId, customJDs, diagnosisHistory, saveDiagnosis } = useApp();
  const activeResume = resumes.find(r => r.id === activeResumeId);
  const jobIdParam = searchParams.get('jobId');

  const [selectedJobType, setSelectedJobType] = useState<'mock' | 'custom'>('mock');
  const [selectedJobId, setSelectedJobId] = useState(jobIdParam || '');
  const [selectedCustomJDId, setSelectedCustomJDId] = useState('');
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [currentResult, setCurrentResult] = useState<DiagnosisResult | null>(null);
  const [viewingHistory, setViewingHistory] = useState(false);

  const allDiagnosisTargets = useMemo(() => {
    const mock = mockJobs.slice(0, 15).map(j => ({ id: j.id, type: 'mock' as const, label: `${j.title} @${j.company}`, keywords: j.keywords }));
    const custom = customJDs.map(j => ({ id: j.id, type: 'custom' as const, label: `${j.title} @${j.company}`, keywords: j.keywords }));
    return [...mock, ...custom];
  }, [customJDs]);

  function runDiagnosis() {
    const targetId = selectedJobType === 'mock' ? selectedJobId : selectedCustomJDId;
    if (!targetId || !activeResume) return;

    setIsDiagnosing(true);
    setCurrentResult(null);

    // Simulate API delay
    setTimeout(() => {
      const target = allDiagnosisTargets.find(t => t.id === targetId);
      const result = generateMockDiagnosis(activeResume, target?.keywords || []);
      saveDiagnosis(result);
      setCurrentResult(result);
      setIsDiagnosing(false);
    }, 2000);
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">深度诊断引擎</h1>
          <p className="text-sm text-gray-500 mt-1">AI 驱动的简历-岗位匹配度精准分析</p>
        </div>
        <button onClick={() => setViewingHistory(!viewingHistory)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition ${
            viewingHistory ? 'bg-primary-50 text-primary-700' : 'bg-white border border-gray-200 text-gray-600'
          }`}>
          <History size={16} /> {viewingHistory ? '返回诊断' : '历史记录'}
        </button>
      </div>

      {viewingHistory ? (
        <DiagnosisHistory history={diagnosisHistory} />
      ) : (
        <>
          {/* Select targets */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <Target size={16} className="text-primary-500" /> 选择诊断目标
            </h2>

            {!activeResume ? (
              <div className="text-center py-8 text-gray-400">请先在简历管理中心上传简历</div>
            ) : (
              <div className="space-y-4">
                <div className="flex gap-2 mb-3">
                  <button onClick={() => { setSelectedJobType('mock'); setSelectedJobId(''); }}
                    className={`px-4 py-2 rounded-lg text-sm transition ${
                      selectedJobType === 'mock' ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600'
                    }`}>内置岗位库</button>
                  <button onClick={() => { setSelectedJobType('custom'); setSelectedCustomJDId(''); }}
                    className={`px-4 py-2 rounded-lg text-sm transition ${
                      selectedJobType === 'custom' ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600'
                    }`} disabled={customJDs.length === 0}>自定义JD</button>
                </div>

                <select
                  value={selectedJobType === 'mock' ? selectedJobId : selectedCustomJDId}
                  onChange={e => selectedJobType === 'mock' ? setSelectedJobId(e.target.value) : setSelectedCustomJDId(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-300">
                  <option value="">请选择目标岗位...</option>
                  {selectedJobType === 'mock'
                    ? mockJobs.slice(0, 15).map(j => <option key={j.id} value={j.id}>{j.title} - {j.company} ({j.city})</option>)
                    : customJDs.map(j => <option key={j.id} value={j.id}>{j.title} @{j.company}</option>)
                  }
                </select>

                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-gray-50 rounded-xl p-3">
                    <p className="text-[11px] text-gray-400">当前简历</p>
                    <p className="text-sm font-medium text-gray-700">{activeResume.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{activeResume.parsedData.skills.length} 项技能</p>
                  </div>
                  <ArrowRight size={20} className="text-gray-300" />
                  <div className="flex-1 bg-gray-50 rounded-xl p-3">
                    <p className="text-[11px] text-gray-400">目标岗位</p>
                    <p className="text-sm font-medium text-gray-700">
                      {allDiagnosisTargets.find(t => t.id === (selectedJobType === 'mock' ? selectedJobId : selectedCustomJDId))?.label || '未选择'}
                    </p>
                  </div>
                </div>

                <button onClick={runDiagnosis}
                  disabled={!(selectedJobType === 'mock' ? selectedJobId : selectedCustomJDId) || isDiagnosing}
                  className="w-full py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-medium hover:from-primary-600 hover:to-primary-700 disabled:opacity-40 disabled:cursor-not-allowed transition flex items-center justify-center gap-2 text-sm">
                  {isDiagnosing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> 正在AI诊断中...
                    </>
                  ) : (
                    <><Zap size={16} /> 开始 AI 诊断</>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Result */}
          {currentResult && <DiagnosisReport result={currentResult} onOptimize={() => navigate('/workshop')} />}
        </>
      )}
    </div>
  );
}

function DiagnosisReport({ result, onOptimize }: { result: DiagnosisResult; onOptimize: () => void }) {
  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
      {/* Score Gauge */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center gap-6">
          <div className="relative w-36 h-36 flex-shrink-0">
            <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
              <circle cx="80" cy="80" r="70" fill="none" stroke="#e5e7eb" strokeWidth="12" />
              <circle cx="80" cy="80" r="70" fill="none" stroke={result.matchScore >= 70 ? '#10b981' : result.matchScore >= 50 ? '#f59e0b' : '#ef4444'}
                strokeWidth="12" strokeLinecap="round"
                strokeDasharray={`${(result.matchScore / 100) * 440} 440`}
                className="gauge-circle"
                style={{ '--gauge-offset': `${440 - (result.matchScore / 100) * 440}px` } as React.CSSProperties} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-gray-900">{result.matchScore}%</span>
              <span className="text-xs text-gray-400">过筛概率</span>
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">AI 一句话点评</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{result.aiComment}</p>
            <div className="flex gap-2 mt-3">
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                result.matchScore >= 70 ? 'bg-green-100 text-green-700' :
                result.matchScore >= 50 ? 'bg-amber-100 text-amber-700' :
                'bg-red-100 text-red-700'
              }`}>
                {result.matchScore >= 70 ? '匹配度较高' : result.matchScore >= 50 ? '有一定差距' : '需要大幅提升'}
              </span>
              <span className="text-xs text-gray-400">{new Date(result.createdAt).toLocaleString('zh-CN')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hard Conditions */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <AlertTriangle size={16} className="text-amber-500" /> 硬性条件对比
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {result.hardConditions.map((hc, i) => (
            <div key={i} className={`p-3 rounded-xl flex items-center gap-3 ${
              hc.matched ? 'bg-green-50 border border-green-100' : 'bg-red-50 border border-red-100'
            }`}>
              {hc.matched ? <CheckCircle size={18} className="text-green-500" /> : <XCircle size={18} className="text-red-500" />}
              <div>
                <p className="text-xs font-medium text-gray-700">{hc.item}</p>
                <p className="text-[10px] text-gray-500">要求: {hc.required} | 实际: {hc.actual}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gap Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Skill Gaps */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <Activity size={16} className="text-primary-500" /> 技能 Gap 分析
          </h3>
          <div className="space-y-3">
            {result.skillGaps.map((gap, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-gray-700">{gap.skill}</span>
                  <span className="text-[10px] text-gray-400">
                    JD要求 {gap.jdLevel}/3 · 简历 {gap.resumeLevel}/3
                  </span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden flex">
                  <div className="h-full bg-green-400 rounded-l-full" style={{ width: `${(gap.resumeLevel / 3) * 50}%` }} />
                  <div className={`h-full ${gap.jdLevel > gap.resumeLevel ? 'bg-amber-400' : 'bg-green-200'}`}
                    style={{ width: `${((gap.jdLevel - gap.resumeLevel) / 3) * 50}%` }} />
                  <div className="h-full bg-gray-200 flex-1" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Scores */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <Target size={16} className="text-primary-500" /> 经历相关度评分
          </h3>
          <div className="space-y-3">
            {result.experienceScores.map((exp, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold ${
                  exp.score >= 7 ? 'bg-green-100 text-green-700' : exp.score >= 4 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                }`}>{exp.score}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-700 truncate">{exp.project}</p>
                  <p className="text-[10px] text-gray-400">{exp.comment}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Missing Keywords & Quantifiable Issues */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <Eye size={16} className="text-red-500" /> 缺失关键词
          </h3>
          <div className="flex flex-wrap gap-2">
            {result.missingKeywords.map((kw, i) => (
              <span key={i} className="px-3 py-1.5 bg-red-50 text-red-600 text-xs rounded-full border border-red-200">{kw}</span>
            ))}
            {result.missingKeywords.length === 0 && <p className="text-xs text-gray-400">未发现明显缺失关键词</p>}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <Zap size={16} className="text-amber-500" /> 可量化建议
          </h3>
          <ul className="space-y-2">
            {result.quantifiableIssues.map((issue, i) => (
              <li key={i} className="text-xs text-gray-600 flex items-start gap-2">
                <ArrowUp size={12} className="text-amber-500 mt-0.5 flex-shrink-0" />
                {issue}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Priority Suggestions */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <ChevronRight size={16} className="text-primary-500" /> 优化优先级排序
        </h3>
        <div className="space-y-3">
          {result.suggestions.map((sug, i) => (
            <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold flex-shrink-0 ${
                sug.priority === 'P0' ? 'bg-red-100 text-red-700' :
                sug.priority === 'P1' ? 'bg-amber-100 text-amber-700' :
                'bg-blue-100 text-blue-700'
              }`}>
                {sug.priority === 'P0' ? '必须改' : sug.priority === 'P1' ? '建议改' : '锦上添花'}
              </span>
              <div className="flex-1">
                <p className="text-xs font-medium text-gray-700">{sug.category}: {sug.content}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">建议操作: {sug.action}</p>
              </div>
            </div>
          ))}
        </div>
        <button onClick={onOptimize}
          className="w-full mt-4 py-2.5 bg-primary-500 text-white text-sm rounded-xl hover:bg-primary-600 transition flex items-center justify-center gap-2">
          <Sparkles size={14} /> 去优化工坊修改简历
        </button>
      </div>
    </div>
  );
}

function DiagnosisHistory({ history }: { history: DiagnosisResult[] }) {
  if (history.length === 0) {
    return <div className="text-center py-16 text-gray-400"><Clock size={40} className="mx-auto mb-3 opacity-30" /><p>暂无诊断记录</p></div>;
  }
  return (
    <div className="space-y-3">
      {history.map(d => (
        <div key={d.id} className="bg-white rounded-2xl border border-gray-200 p-4 flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold ${
            d.matchScore >= 70 ? 'bg-green-100 text-green-700' : d.matchScore >= 50 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
          }`}>{d.matchScore}%</div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-700">诊断 #{d.id.slice(-6)}</p>
            <p className="text-xs text-gray-400">{new Date(d.createdAt).toLocaleString('zh-CN')}</p>
          </div>
          <span className="text-xs text-gray-400">{d.suggestions.length} 条优化建议</span>
        </div>
      ))}
    </div>
  );
}

function generateMockDiagnosis(resume: any, jdKeywords: string[]): DiagnosisResult {
  const resumeSkills = resume.parsedData.skills;
  const matchedKeywords = jdKeywords.filter(k => resumeSkills.includes(k));
  const missingKeywords = jdKeywords.filter(k => !resumeSkills.includes(k)).slice(0, 5);
  const matchScore = Math.floor((matchedKeywords.length / Math.max(jdKeywords.length, 1)) * 60 + Math.random() * 25);

  const suggestions: Suggestion[] = [];
  if (missingKeywords.length > 0) {
    suggestions.push({ priority: 'P0', category: '技能补充', content: `简历缺少 "${missingKeywords[0]}" 相关技能`, action: '在项目经历中融入该技能的应用场景' });
  }
  if (matchScore < 70) {
    suggestions.push({ priority: 'P1', category: '项目量化', content: '项目描述缺乏数据支撑，建议用STAR法则重写', action: '将模糊描述改为具体数据（如"提升35%"）' });
  }
  suggestions.push(
    { priority: 'P1', category: '关键词匹配', content: 'JD核心关键词在简历中出现频次偏低', action: '在技能和经历部分自然植入JD关键词' },
    { priority: 'P2', category: '排版优化', content: '建议使用更专业的简历模板', action: '前往优化工坊使用AI模板调整格式' },
  );

  return {
    id: 'diag-' + crypto.randomUUID(),
    resumeId: resume.id,
    jobId: 'mock',
    matchScore: Math.min(Math.max(matchScore, 15), 92),
    hardConditions: [
      { item: '学历', required: '本科及以上', actual: resume.parsedData.education.degree, matched: true },
      { item: '地点匹配', required: '一线城市', actual: '简历未标注/灵活', matched: true },
      { item: '相关经验', required: '1段以上', actual: `${resume.parsedData.experience?.length || 1}段`, matched: true },
    ],
    skillGaps: jdKeywords.slice(0, 6).map(skill => ({
      skill,
      jdLevel: 3,
      resumeLevel: resumeSkills.includes(skill) ? (Math.random() > 0.5 ? 2 : 3) : (Math.random() > 0.5 ? 1 : 0),
    })),
    experienceScores: resume.parsedData.projects.map((p: any) => ({
      project: p.name,
      score: Math.floor(Math.random() * 4) + 5,
      comment: matchScore > 60 ? '与目标岗位有一定关联度' : '建议补充与目标岗位更相关的项目',
    })),
    missingKeywords,
    quantifiableIssues: [
      '第2段项目经历缺少量化数据支撑，建议补充具体提升比例',
      '实习经历的成果描述不够具体，可添加用户增长/转化率等量化指标',
    ],
    suggestions,
    aiComment: matchScore > 70
      ? `你的简历与目标岗位匹配度较高，已覆盖大部分核心关键词。重点优化项目描述的量化表达，补充${missingKeywords[0] || ''}相关经验的描述，通过率有望达到80%以上。`
      : `你的简历与岗位要求存在一定差距。核心问题是${missingKeywords.slice(0, 2).join('、')}等关键技能缺失。建议先补充相应技能或在经历中侧面体现，同时加强项目描述的量化表达。`,
    createdAt: new Date().toISOString(),
  };
}
