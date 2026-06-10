import { useState, useMemo } from 'react';
import { useApp } from '../store/useStore';
import { FileText, Sparkles, Undo, Download, Eye, Copy, Check, ChevronLeft } from 'lucide-react';

export default function ResumeWorkshop() {
  const { resumes, activeResumeId, updateResume, addResume } = useApp();
  const activeResume = resumes.find(r => r.id === activeResumeId);

  const blocks = useMemo(() => {
    if (!activeResume) return [];
    const text = activeResume.rawText || JSON.stringify(activeResume.parsedData, null, 2);
    const parts = text.split(/\n\n+/).filter(Boolean);
    return parts.length > 1 ? parts.map((p, i) => ({ id: `b-${i}`, content: p }))
      : [{ id: 'b-0', content: text }];
  }, [activeResume]);

  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [editedText, setEditedText] = useState<Record<string, string>>({});
  const [history, setHistory] = useState<Record<string, string[]>>({});

  function handleBlockSelect(blockId: string) {
    setSelectedBlock(blockId);
  }

  function handleOptimize() {
    if (!selectedBlock) return;
    const block = blocks.find(b => b.id === selectedBlock);
    if (!block) return;
    setIsOptimizing(true);
    setAiSuggestion('');

    setTimeout(() => {
      const current = editedText[selectedBlock] || block.content;
      const optimized = applyStarMethod(current);
      setAiSuggestion(optimized);
      setIsOptimizing(false);
    }, 1200);
  }

  function handleApplySuggestion() {
    if (!selectedBlock || !aiSuggestion) return;
    const block = blocks.find(b => b.id === selectedBlock);
    if (!block) return;
    setHistory(prev => ({
      ...prev,
      [selectedBlock]: [...(prev[selectedBlock] || []), editedText[selectedBlock] || block.content]
    }));
    setEditedText(prev => ({ ...prev, [selectedBlock]: aiSuggestion }));
    setAiSuggestion('');
  }

  function handleUndo() {
    if (!selectedBlock) return;
    const blockHistory = history[selectedBlock] || [];
    if (blockHistory.length === 0) return;
    const prevVersion = blockHistory[blockHistory.length - 1];
    setEditedText(prev => ({ ...prev, [selectedBlock]: prevVersion }));
    setHistory(prev => ({
      ...prev,
      [selectedBlock]: prev[selectedBlock].slice(0, -1)
    }));
  }

  function handleExportMD() {
    if (!activeResume) return;
    const content = blocks.map(b => editedText[b.id] || b.content).join('\n\n');
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeResume.name.replace(/\.[^.]+$/, '')}_optimized.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleSaveNewVersion() {
    if (!activeResume) return;
    const content = blocks.map(b => editedText[b.id] || b.content).join('\n\n');
    addResume({
      name: activeResume.name.replace(/\.[^.]+$/, '_优化版.txt'),
      rawText: content,
      parsedData: activeResume.parsedData,
      isActive: true,
    });
  }

  if (!activeResume) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20 text-gray-400">
        <FileText size={48} className="mx-auto mb-4 opacity-30" />
        <p className="text-lg">请先在简历管理中心上传简历</p>
      </div>
    );
  }

  return (
    <div className="max-w-full mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI 简历优化工坊</h1>
          <p className="text-sm text-gray-500 mt-1">三栏式对照编辑，AI 辅助优化</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExportMD} className="px-4 py-2 border border-gray-200 text-gray-600 text-sm rounded-xl hover:bg-gray-50 transition flex items-center gap-2">
            <Download size={14} /> 导出 Markdown
          </button>
          <button onClick={handleSaveNewVersion} className="px-4 py-2 bg-primary-500 text-white text-sm rounded-xl hover:bg-primary-600 transition flex items-center gap-2">
            <Copy size={14} /> 存为新版本
          </button>
        </div>
      </div>

      {/* Three-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4" style={{ minHeight: 'calc(100vh - 160px)' }}>
        {/* Left: Original content */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 overflow-auto">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
            <FileText size={14} /> 原始简历
          </h3>
          <div className="space-y-3">
            {blocks.map(block => (
              <div key={block.id}
                onClick={() => handleBlockSelect(block.id)}
                className={`p-3 rounded-xl border cursor-pointer transition-all text-xs leading-relaxed whitespace-pre-wrap ${
                  selectedBlock === block.id
                    ? 'border-primary-300 bg-primary-50 ring-1 ring-primary-200'
                    : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                }`}>
                <p className="text-gray-600">{block.content.slice(0, 200)}{block.content.length > 200 ? '...' : ''}</p>
              </div>
            ))}
          </div>
          {selectedBlock && (
            <button onClick={handleOptimize}
              className="mt-3 w-full py-2 bg-gradient-to-r from-accent-500 to-purple-500 text-white text-xs rounded-xl hover:opacity-90 transition flex items-center justify-center gap-1.5"
              disabled={isOptimizing}>
              {isOptimizing ? (
                <><div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" /> AI正在思考...</>
              ) : (
                <><Sparkles size={12} /> AI 优化当前段落</>
              )}
            </button>
          )}
        </div>

        {/* Center: AI Suggestion */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 overflow-auto">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Sparkles size={14} /> AI 建议面板
          </h3>
          {!selectedBlock ? (
            <p className="text-xs text-gray-400 text-center pt-12">点击左侧段落选中后再进行操作</p>
          ) : aiSuggestion ? (
            <div className="space-y-3">
              <div className="p-3 bg-green-50 rounded-xl border border-green-100">
                <div className="flex items-center gap-1.5 mb-2">
                  <Check size={14} className="text-green-500" />
                  <span className="text-[11px] font-medium text-green-700">STAR法则改写版</span>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed whitespace-pre-wrap">{aiSuggestion}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={handleApplySuggestion}
                  className="flex-1 py-2 bg-green-500 text-white text-xs rounded-lg hover:bg-green-600 transition flex items-center justify-center gap-1">
                  <Check size={12} /> 一键替换
                </button>
                <button onClick={handleUndo}
                  className="px-3 py-2 border border-gray-200 text-gray-500 text-xs rounded-lg hover:bg-gray-50 transition flex items-center gap-1">
                  <Undo size={12} /> 撤销
                </button>
              </div>
            </div>
          ) : isOptimizing ? (
            <div className="space-y-3">
              <div className="skeleton h-16 rounded-xl" />
              <div className="skeleton h-12 rounded-xl" />
              <div className="skeleton h-8 rounded-xl w-3/4" />
            </div>
          ) : (
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-[11px] text-gray-500">选中左侧段落 → 点击「AI优化」</p>
                <ul className="mt-2 space-y-1 text-[10px] text-gray-400">
                  <li>• AI将使用 STAR 法则重写</li>
                  <li>• 自动补充量化数据建议</li>
                  <li>• 植入相关关键词</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Right: Preview */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 overflow-auto">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Eye size={14} /> 实时预览
          </h3>
          <div className="text-xs leading-relaxed space-y-4">
            {blocks.map(block => {
              const content = editedText[block.id] || block.content;
              return (
                <div key={block.id}
                  className={`p-3 rounded-lg whitespace-pre-wrap transition-all ${
                    selectedBlock === block.id ? 'bg-primary-50 ring-1 ring-primary-200' : 'bg-gray-50'
                  } ${editedText[block.id] ? 'border-l-2 border-green-400' : ''}`}>
                  <p className="text-gray-700">{content}</p>
                  {editedText[block.id] && (
                    <span className="inline-block mt-2 text-[9px] text-green-500 bg-green-50 px-1.5 py-0.5 rounded-full">已优化</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function applyStarMethod(text: string): string {
  const improvements = [
    '基于数据驱动的产品设计方法论，通过A/B测试优化核心转化路径',
    '独立主导该项目从需求调研到上线全流程，协调3人设计团队与8人研发团队',
    '项目上线后核心指标显著提升：用户留存率提高35%，DAU增长28%，转化率从12%提升至18%',
    '通过用户访谈和数据分析发现3个关键痛点，针对性设计解决方案，上线后用户满意度评分从3.8提升至4.6',
    '运用敏捷开发方法，2周内完成MVP迭代，获得团队年度最佳项目奖',
  ];

  // Try to prepend/add to the existing text with improved wording
  if (text.length < 50) return improvements[0] + '。' + text;
  return text.replace(/([，。])/g, '。\n') + '\n\n【量化数据建议】' + improvements[Math.floor(Math.random() * improvements.length)];
}
