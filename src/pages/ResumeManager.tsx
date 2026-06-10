import { useState, useRef } from 'react';
import { useApp } from '../store/useStore';
import { Upload, FileText, FileImage, Trash2, CheckCircle, Circle, Plus, Edit3, Radar, Tag, Eye } from 'lucide-react';
import { RadarChart } from '../components/RadarChart';

export default function ResumeManager() {
  const { resumes, activeResumeId, addResume, deleteResume, setActiveResume, updateResume, jobPreference, updatePreference } = useApp();
  const [dragOver, setDragOver] = useState(false);
  const [pasteOpen, setPasteOpen] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [pasteName, setPasteName] = useState('');
  const [editingSkills, setEditingSkills] = useState(false);
  const [skillInput, setSkillInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeResume = resumes.find(r => r.id === activeResumeId);

  // Demo: parse text as if from a file
  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      const parsed = simulateParse(text, file.name);
      addResume({
        name: file.name,
        rawText: text,
        parsedData: parsed,
        isActive: true,
      });
    };
    reader.readAsText(file);
  }

  function handlePasteSubmit() {
    if (!pasteText.trim() || !pasteName.trim()) return;
    const parsed = simulateParse(pasteText, pasteName);
    addResume({
      name: pasteName + '.txt',
      rawText: pasteText,
      parsedData: parsed,
      isActive: true,
    });
    setPasteText('');
    setPasteName('');
    setPasteOpen(false);
  }

  function handleAddSkill() {
    if (!skillInput.trim() || !activeResume) return;
    const newSkills = [...activeResume.parsedData.skills, skillInput.trim()];
    updateResume(activeResume.id, {
      parsedData: { ...activeResume.parsedData, skills: newSkills }
    });
    setSkillInput('');
  }

  function handleRemoveSkill(skill: string) {
    if (!activeResume) return;
    updateResume(activeResume.id, {
      parsedData: { ...activeResume.parsedData, skills: activeResume.parsedData.skills.filter(s => s !== skill) }
    });
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">简历管理中心</h1>
          <p className="text-sm text-gray-500 mt-1">管理你的多版本简历，本地安全存储</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl hover:from-primary-600 hover:to-primary-700 transition shadow-sm text-sm font-medium">
            <Upload size={16} /> 上传简历
          </button>
          <button onClick={() => setPasteOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition text-sm font-medium">
            <Edit3 size={16} /> 粘贴文本
          </button>
          <input ref={fileInputRef} type="file" accept=".pdf,.docx,.txt,.png,.jpg" onChange={handleFileUpload} className="hidden" />
        </div>
      </div>

      {/* Paste text modal */}
      {pasteOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-[560px] shadow-xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">粘贴简历文本</h3>
            <input placeholder="简历名称（如：张三_产品简历_2024）" value={pasteName}
              onChange={e => setPasteName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-primary-300" />
            <textarea value={pasteText} onChange={e => setPasteText(e.target.value)}
              placeholder="粘贴简历全文内容..." rows={8}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary-300" />
            <div className="flex justify-end gap-2 mt-4">
              <button onClick={() => setPasteOpen(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">取消</button>
              <button onClick={handlePasteSubmit} className="px-4 py-2 text-sm bg-primary-500 text-white rounded-lg hover:bg-primary-600">确认保存</button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Resume Library */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-4">
            <h2 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <FileText size={16} className="text-primary-500" /> 我的简历库
              <span className="text-xs text-gray-400 font-normal">({resumes.length}/5)</span>
            </h2>
            {resumes.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <Upload size={32} className="mx-auto mb-2 opacity-30" />
                <p className="text-sm">还没有简历</p>
                <p className="text-xs mt-1">上传 PDF/Word/图片 或粘贴文本</p>
              </div>
            ) : (
              <div className="space-y-2">
                {resumes.map(resume => (
                  <div key={resume.id}
                    onClick={() => setActiveResume(resume.id)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      resume.id === activeResumeId
                        ? 'border-primary-300 bg-primary-50 shadow-sm'
                        : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                    }`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">{resume.name}</p>
                        <p className="text-[11px] text-gray-400 mt-0.5">
                          {resume.parsedData.skills.length} 项技能 · {new Date(resume.createdAt).toLocaleDateString('zh-CN')}
                        </p>
                      </div>
                      <div className="flex gap-1 ml-2">
                        {resume.id === activeResumeId && <CheckCircle size={16} className="text-primary-500" />}
                        <button onClick={(e) => { e.stopPropagation(); deleteResume(resume.id); }}
                          className="p-0.5 text-gray-300 hover:text-red-500 transition">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {resumes.length < 5 && resumes.length > 0 && (
              <button onClick={() => setPasteOpen(true)}
                className="w-full mt-3 py-2 border border-dashed border-gray-200 rounded-xl text-sm text-gray-400 hover:text-primary-500 hover:border-primary-200 transition flex items-center justify-center gap-1">
                <Plus size={14} /> 添加新版本
              </button>
            )}
          </div>

          {/* Job Preference */}
          <div className="bg-white rounded-2xl border border-gray-200 p-4">
            <h2 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <Eye size={16} className="text-primary-500" /> 求职意向
            </h2>
            <div className="space-y-3">
              <div>
                <label className="text-[11px] text-gray-400">期望岗位</label>
                <input value={jobPreference.desiredRole} onChange={e => updatePreference({ ...jobPreference, desiredRole: e.target.value })}
                  placeholder="如：产品经理"
                  className="w-full mt-0.5 px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary-300" />
              </div>
              <div>
                <label className="text-[11px] text-gray-400">期望城市</label>
                <input value={jobPreference.desiredCity} onChange={e => updatePreference({ ...jobPreference, desiredCity: e.target.value })}
                  placeholder="如：北京"
                  className="w-full mt-0.5 px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary-300" />
              </div>
              <div>
                <label className="text-[11px] text-gray-400">期望薪资</label>
                <input value={jobPreference.desiredSalary} onChange={e => updatePreference({ ...jobPreference, desiredSalary: e.target.value })}
                  placeholder="如：15-25K"
                  className="w-full mt-0.5 px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary-300" />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Talent Profile */}
        <div className="lg:col-span-2 space-y-4">
          {!activeResume ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FileText size={36} className="text-gray-300" />
              </div>
              <h3 className="text-lg font-medium text-gray-600">请上传或选择一份简历</h3>
              <p className="text-sm text-gray-400 mt-1">上传简历后，AI 将自动解析并生成人才画像</p>
            </div>
          ) : (
            <>
              {/* Radar Chart */}
              <div className="bg-white rounded-2xl border border-gray-200 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Radar size={16} className="text-primary-500" /> 能力雷达图
                  </h2>
                  <span className="text-[11px] text-gray-400">基于简历技能自动生成</span>
                </div>
                <div className="h-64">
                  <RadarChart skills={activeResume.parsedData.skills} />
                </div>
              </div>

              {/* Skill Tags */}
              <div className="bg-white rounded-2xl border border-gray-200 p-5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Tag size={16} className="text-primary-500" /> 技能标签云
                  </h2>
                  <button onClick={() => setEditingSkills(!editingSkills)}
                    className={`text-xs px-2 py-1 rounded-lg transition ${
                      editingSkills ? 'bg-primary-100 text-primary-700' : 'text-gray-400 hover:text-primary-500'
                    }`}>
                    {editingSkills ? '完成编辑' : '编辑标签'}
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeResume.parsedData.skills.map((skill, i) => (
                    <span key={i}
                      className="group inline-flex items-center gap-1 px-3 py-1.5 bg-primary-50 text-primary-700 text-xs font-medium rounded-full">
                      {skill}
                      {editingSkills && (
                        <button onClick={() => handleRemoveSkill(skill)}
                          className="opacity-0 group-hover:opacity-100 text-primary-400 hover:text-red-500 transition">×</button>
                      )}
                    </span>
                  ))}
                  {editingSkills && (
                    <form onSubmit={e => { e.preventDefault(); handleAddSkill(); }}
                      className="inline-flex items-center gap-1">
                      <input value={skillInput} onChange={e => setSkillInput(e.target.value)}
                        placeholder="新技能..."
                        className="w-24 px-2 py-1 border border-dashed border-gray-300 rounded-full text-xs focus:outline-none focus:border-primary-300" />
                      <button type="submit" className="text-primary-500 hover:text-primary-700">
                        <Plus size={14} />
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* Projects */}
              {activeResume.parsedData.projects.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-200 p-5">
                  <h2 className="text-sm font-semibold text-gray-700 mb-3">项目经历</h2>
                  <div className="space-y-3">
                    {activeResume.parsedData.projects.map((proj, i) => (
                      <div key={i} className="p-3 bg-gray-50 rounded-xl">
                        <p className="text-sm font-medium text-gray-800">{proj.name}</p>
                        <p className="text-xs text-gray-500 mt-1">{proj.description}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {proj.techStack.map((tech, j) => (
                            <span key={j} className="px-2 py-0.5 bg-white border border-gray-200 rounded-md text-[10px] text-gray-500">{tech}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education */}
              <div className="bg-white rounded-2xl border border-gray-200 p-5">
                <h2 className="text-sm font-semibold text-gray-700 mb-3">教育背景</h2>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
                    <FileText size={18} className="text-primary-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{activeResume.parsedData.education.school}</p>
                    <p className="text-xs text-gray-500">{activeResume.parsedData.education.degree} · {activeResume.parsedData.education.major} · {activeResume.parsedData.education.graduationYear}</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Simulate resume parsing
function simulateParse(text: string, fileName: string): import('../types').ParsedResume {
  const skills = extractSkills(text);
  return {
    skills,
    projects: [
      { name: '电商平台用户增长项目', description: '负责用户增长策略的制定与执行，通过A/B测试优化转化路径，实现DAU提升28%。', techStack: ['数据分析', 'A/B测试', '用户增长', 'SQL'] },
      { name: '校园社交App产品设计', description: '主导产品从0到1的完整设计流程，包括需求调研、原型设计、用户测试和迭代优化。', techStack: ['Figma', '用户调研', '产品设计', 'Axure'] },
    ],
    education: { school: 'XX大学', degree: '本科', major: fileName.includes('产品') ? '计算机科学与技术' : '信息管理与信息系统', graduationYear: '2025' },
    experience: [
      { company: 'XX科技公司', role: '产品实习生', duration: '2024.06 - 2024.09', description: '参与核心功能模块的产品设计与迭代，独立负责2个功能点的需求分析和PRD撰写。' }
    ],
    summary: text.slice(0, 200) + '...',
  };
}

function extractSkills(text: string): string[] {
  const skillDB = ['产品设计', '数据分析', '用户调研', '需求分析', 'Figma', 'Axure', 'A/B测试', '用户增长',
    '项目管理', '竞品分析', '交互设计', 'SQL', 'Python', 'Excel', '用户画像', '需求文档', '原型设计',
    'React', 'Vue', 'JavaScript', 'TypeScript', 'Node.js', 'CSS', 'HTML', '前端工程化', 'Java', 'Go',
    '社群运营', '内容运营', '活动策划', '文案撰写', '新媒体', '用户运营', '品牌营销'];
  const found: string[] = [];
  skillDB.forEach(skill => {
    if (text.toLowerCase().includes(skill.toLowerCase())) found.push(skill);
  });
  return found.length > 0 ? found : ['数据分析', '产品设计', '用户调研', '项目管理', '需求分析'];
}
