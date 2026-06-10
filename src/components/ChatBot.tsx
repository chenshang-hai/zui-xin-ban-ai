import { useState, useRef, useEffect } from 'react';
import { useApp } from '../store/useStore';
import { ChatMessage } from '../types';
import { MessageSquare, X, Send, Sparkles, User, Bot, Trash2 } from 'lucide-react';

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const { chatHistory, addChatMessage, clearChatHistory, settings, resumes, activeResumeId, kanbanCards } = useApp();
  const messagesEnd = useRef<HTMLDivElement>(null);
  const activeResume = resumes.find(r => r.id === activeResumeId);

  useEffect(() => { messagesEnd.current?.scrollIntoView({ behavior: 'smooth' }); }, [chatHistory]);

  const quickActions = [
    { label: '📊 分析我的简历', action: () => {
      if (activeResume) sendMsg(`请分析我的简历 "${activeResume.name}"，指出优势和不足。`);
    }},
    { label: '📈 查看投递统计', action: () => {
      const total = kanbanCards.length;
      const applied = kanbanCards.filter(c => c.status === 'applied').length;
      const interviewing = kanbanCards.filter(c => c.status === 'interviewing').length;
      const finished = kanbanCards.filter(c => c.status === 'finished').length;
      sendMsg(`我的求职看板：共${total}个岗位，已投递${applied}个，面试中${interviewing}个，已结束${finished}个。请帮我分析并给出建议。`);
    }},
    { label: '🎯 求职策略建议', action: () => sendMsg('根据我的背景，请给我一些求职策略建议，包括目标岗位、准备方向等。') },
    { label: '📝 模拟面试开场', action: () => sendMsg('请为我进行一次模拟面试，先简单问问我的基本情况。') },
  ];

  function sendMsg(content: string) {
    const userMsg: ChatMessage = { id: 'msg-' + crypto.randomUUID(), role: 'user', content, timestamp: new Date().toISOString() };
    addChatMessage(userMsg);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      const reply = generateMockReply(content);
      const aiMsg: ChatMessage = { id: 'msg-' + crypto.randomUUID(), role: 'assistant', content: reply, timestamp: new Date().toISOString() };
      addChatMessage(aiMsg);
    }, 800);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    sendMsg(input.trim());
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-primary-500 to-accent-500 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all z-50 flex items-center justify-center hover:scale-105">
        <MessageSquare size={24} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-[420px] h-[600px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gradient-to-r from-primary-50 to-white">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
            <Bot size={16} className="text-white" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900">AI 求职助手</h3>
            <p className="text-[10px] text-gray-400">
              {settings.mockMode ? '演示模式' : '在线模式'}
            </p>
          </div>
        </div>
        <div className="flex gap-1">
          <button onClick={clearChatHistory} className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition" title="清空对话">
            <Trash2 size={16} />
          </button>
          <button onClick={() => setOpen(false)} className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition">
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Quick actions */}
      <div className="px-4 py-2 flex flex-wrap gap-1.5 border-b border-gray-50">
        {quickActions.map((qa, i) => (
          <button key={i} onClick={qa.action}
            className="text-[11px] px-2.5 py-1.5 bg-gray-50 hover:bg-primary-50 text-gray-600 hover:text-primary-700 rounded-lg transition border border-gray-100 hover:border-primary-200">
            {qa.label}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatHistory.length === 0 && (
          <div className="text-center text-gray-400 mt-16">
            <Sparkles size={32} className="mx-auto mb-3 opacity-40" />
            <p className="text-sm">我是你的 AI 求职助手</p>
            <p className="text-xs mt-1">点击上方快捷指令或输入问题开始对话</p>
          </div>
        )}
        {chatHistory.map(msg => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
            {msg.role === 'assistant' && (
              <div className="w-7 h-7 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Bot size={14} className="text-white" />
              </div>
            )}
            <div className={`max-w-[280px] rounded-2xl px-4 py-2.5 text-sm ${
              msg.role === 'user'
                ? 'bg-primary-500 text-white rounded-br-md'
                : 'bg-gray-100 text-gray-800 rounded-bl-md'
            }`}>
              <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
              <p className={`text-[10px] mt-1 ${msg.role === 'user' ? 'text-primary-100' : 'text-gray-400'}`}>
                {new Date(msg.timestamp).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
            {msg.role === 'user' && (
              <div className="w-7 h-7 bg-gray-300 rounded-lg flex items-center justify-center flex-shrink-0">
                <User size={14} className="text-white" />
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEnd} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-100 flex gap-2">
        <input value={input} onChange={e => setInput(e.target.value)}
          placeholder="输入你的问题..."
          className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent" />
        <button type="submit" disabled={!input.trim()}
          className="px-4 py-2.5 bg-primary-500 text-white rounded-xl hover:bg-primary-600 disabled:opacity-40 disabled:cursor-not-allowed transition flex items-center gap-1.5">
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}

function generateMockReply(content: string): string {
  if (content.includes('分析')) {
    return '好的！我来分析一下：\n\n📋 **简历优势**：\n• 技能描述清晰，有具体项目支撑\n• 实习经历与目标岗位有一定匹配度\n\n⚠️ **可改进点**：\n• 建议用STAR法则重写项目描述\n• 增加量化数据，如"提升XX%"的效果\n• 突出与JD匹配的关键技能\n\n💡 我可以帮你针对具体JD做深度诊断，要去诊断引擎试试吗？';
  }
  if (content.includes('投递统计') || content.includes('看板')) {
    return '看起来你的求职进度不错！建议：\n\n• 🎯 已投递岗位记得设置面试提醒\n• 📝 为每个岗位准备针对性简历版本\n• 📊 定期复盘面试反馈，持续优化\n\n要不要去诊断引擎针对某个目标岗位做一次精准分析？';
  }
  if (content.includes('策略') || content.includes('建议')) {
    return '基于你的情况，我的建议是：\n\n🔍 **岗位策略**：\n先确定2-3个核心方向，准备对应的简历版本\n\n📚 **准备方向**：\n• 刷目标公司的面试题库\n• 深挖1-2个核心项目，准备好话术\n• 关注行业动态和公司最新业务\n\n需要我帮你模拟面试吗？';
  }
  if (content.includes('模拟面试') || content.includes('面试题')) {
    return '好的，让我们开始模拟面试！\n\n**第一题（自我介绍）**：\n请用1-2分钟做一个自我介绍，重点突出你的核心竞争力和你为什么适合这个岗位。\n\n等你回答后，我会给出评分和反馈。';
  }
  return '收到！作为你的AI求职助手，我可以帮你：\n\n📋 分析简历优劣势\n🎯 精准匹配岗位JD\n🔍 深度诊断过筛概率\n✍️ 优化简历表述\n📈 管理求职进度\n💬 模拟面试练习\n\n请告诉我你需要什么帮助？';
}
