import { useState, useRef } from 'react';
import { useApp } from '../store/useStore';
import { interviewQuestions } from '../data/interviewQuestions';
import { InterviewRecord, InterviewQA } from '../types';
import { MessageSquare, Mic, MicOff, Volume2, Play, Square, ChevronRight, Clock, Star, History, Send, Bot, User, RefreshCw } from 'lucide-react';

export default function InterviewSim() {
  const { interviewRecords, saveInterview } = useApp();

  const [mode, setMode] = useState<'config' | 'interview' | 'result' | 'history'>('config');
  const [category, setCategory] = useState('通用');
  const [difficulty, setDifficulty] = useState('中等');
  const [round, setRound] = useState('一面');

  const [qaList, setQaList] = useState<InterviewQA[]>([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [currentResult, setCurrentResult] = useState<InterviewRecord | null>(null);

  const categories = [...new Set(interviewQuestions.map(q => q.category))];

  function startInterview() {
    const allQs = interviewQuestions.find(q => q.category === category)?.questions ||
      interviewQuestions.find(q => q.category === '通用')!.questions;
    const selected = allQs.slice(0, difficulty === '简单' ? 2 : difficulty === '中等' ? 3 : 5);
    setQaList(selected.map((q, i) => ({
      question: q,
      userAnswer: '',
      aiScore: { content: 0, logic: 0, expression: 0 },
      aiComment: '',
    })));
    setCurrentQ(0);
    setMode('interview');
  }

  function submitAnswer() {
    if (!userAnswer.trim()) return;
    const updated = [...qaList];
    // Simulate AI scoring
    const scores = {
      content: Math.floor(Math.random() * 4) + 5,
      logic: Math.floor(Math.random() * 4) + 5,
      expression: Math.floor(Math.random() * 4) + 5,
    };
    updated[currentQ] = {
      ...updated[currentQ],
      userAnswer,
      aiScore: scores,
      aiComment: generateComment(scores),
    };
    setQaList(updated);
    setUserAnswer('');

    if (currentQ < qaList.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      // Finish
      const overall = Math.floor(updated.reduce((sum, qa) =>
        sum + (qa.aiScore.content + qa.aiScore.logic + qa.aiScore.expression) / 3, 0
      ) / updated.length);
      const record: InterviewRecord = {
        id: 'int-' + crypto.randomUUID(),
        jdTitle: `${category}岗位 - ${round}`,
        type: '文字模拟',
        difficulty,
        rounds: updated,
        overallScore: overall,
        feedback: overall >= 7 ? '表现良好，逻辑清晰，继续保持！' : overall >= 5 ? '有一定基础，建议加强结构化表达和深度思考。' : '需要多加练习，建议针对薄弱环节重点准备。',
        createdAt: new Date().toISOString(),
      };
      saveInterview(record);
      setCurrentResult(record);
      setMode('result');
    }
  }

  function toggleRecording() {
    if (!isRecording) {
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.lang = 'zh-CN';
        recognition.interimResults = false;
        recognition.onresult = (event: any) => {
          setUserAnswer(prev => prev + event.results[0][0].transcript);
        };
        recognition.start();
        setIsRecording(true);
        setTimeout(() => { recognition.stop(); setIsRecording(false); }, 10000);
      } else {
        alert('您的浏览器不支持语音识别，请使用 Chrome 浏览器');
      }
    } else {
      setIsRecording(false);
    }
  }

  if (mode === 'history') {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">面试模拟记录</h1>
            <p className="text-sm text-gray-500 mt-1">回顾过往模拟面试及AI点评</p>
          </div>
          <button onClick={() => setMode('config')}
            className="px-4 py-2 bg-primary-500 text-white text-sm rounded-xl hover:bg-primary-600 transition">返回模拟</button>
        </div>
        {interviewRecords.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <Clock size={40} className="mx-auto mb-3 opacity-30" />
            <p>暂无记录</p>
          </div>
        ) : (
          <div className="space-y-3">
            {interviewRecords.map(rec => (
              <div key={rec.id} className="bg-white rounded-2xl border border-gray-200 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">{rec.jdTitle}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{rec.type} · {rec.difficulty} · {rec.rounds.length}题</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                    rec.overallScore >= 7 ? 'bg-green-100 text-green-700' :
                    rec.overallScore >= 5 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                  }`}>{rec.overallScore}/10</div>
                </div>
                <p className="text-xs text-gray-500 mt-3">{rec.feedback}</p>
                <p className="text-[10px] text-gray-400 mt-2">{new Date(rec.createdAt).toLocaleString('zh-CN')}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (mode === 'config') {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center mb-2">
          <h1 className="text-2xl font-bold text-gray-900">面试模拟器</h1>
          <p className="text-sm text-gray-500 mt-1">AI 模拟真实面试场景，提供结构化评分</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
          <div>
            <label className="text-sm font-medium text-gray-700">岗位类型</label>
            <select value={category} onChange={e => setCategory(e.target.value)}
              className="w-full mt-1 px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-300">
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">面试轮次</label>
            <select value={round} onChange={e => setRound(e.target.value)}
              className="w-full mt-1 px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-300">
              <option value="一面">一面 - 基础能力考查</option>
              <option value="二面">二面 - 专业深度考查</option>
              <option value="HR面">HR面 - 综合素质</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">难度</label>
            <div className="flex gap-2 mt-1">
              {['简单', '中等', '困难'].map(d => (
                <button key={d} onClick={() => setDifficulty(d)}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${
                    difficulty === d ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}>{d}</button>
              ))}
            </div>
          </div>
          <button onClick={startInterview}
            className="w-full py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl font-medium hover:opacity-90 transition flex items-center justify-center gap-2 text-sm">
            <Play size={16} /> 开始模拟面试
          </button>
          <button onClick={() => setMode('history')}
            className="w-full py-3 border border-gray-200 text-gray-600 rounded-xl text-sm hover:bg-gray-50 transition flex items-center justify-center gap-2">
            <History size={16} /> 查看历史记录 ({interviewRecords.length})
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-lg font-bold text-gray-900">模拟面试中</h1>
            <p className="text-xs text-gray-400">{category} · {difficulty} · 第 {currentQ + 1}/{qaList.length} 题</p>
          </div>
          <div className="flex gap-1">
            {qaList.map((_, i) => (
              <div key={i} className={`w-2.5 h-2.5 rounded-full ${
                i < currentQ ? 'bg-green-500' : i === currentQ ? 'bg-primary-500 ring-2 ring-primary-200' : 'bg-gray-200'
              }`} />
            ))}
          </div>
        </div>

        {/* Current Question */}
        <div className="p-4 bg-gradient-to-r from-primary-50 to-white rounded-xl border border-primary-100 mb-6">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Bot size={16} className="text-white" />
            </div>
            <div>
              <p className="text-[11px] text-primary-500 font-medium mb-1">AI 面试官</p>
              <p className="text-sm text-gray-800 leading-relaxed">{qaList[currentQ].question}</p>
            </div>
          </div>
        </div>

        {/* Previous Q&A */}
        {currentQ > 0 && qaList[currentQ - 1].userAnswer && (
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 mb-6">
            <p className="text-[11px] font-medium text-gray-500 mb-2">上一题评分</p>
            <div className="flex gap-3 mb-2">
              {(['content', 'logic', 'expression'] as const).map(key => (
                <div key={key} className="flex-1 text-center">
                  <p className="text-xl font-bold text-gray-800">{qaList[currentQ - 1].aiScore[key].toFixed(1)}</p>
                  <p className="text-[9px] text-gray-400">{key === 'content' ? '内容' : key === 'logic' ? '逻辑' : '表达'}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500">{qaList[currentQ - 1].aiComment}</p>
          </div>
        )}

        {/* Answer Input */}
        <div>
          <p className="text-xs font-medium text-gray-500 mb-2">你的回答</p>
          <textarea value={userAnswer} onChange={e => setUserAnswer(e.target.value)}
            placeholder="输入你的回答..." rows={4}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary-300 mb-3" />
          <div className="flex items-center justify-between">
            <button onClick={toggleRecording}
              className={`p-2 rounded-xl transition flex items-center gap-2 text-xs ${
                isRecording ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}>
              {isRecording ? <><MicOff size={14} /> 录音中...</> : <><Mic size={14} /> 语音输入</>}
            </button>
            <button onClick={submitAnswer} disabled={!userAnswer.trim()}
              className="px-6 py-2.5 bg-primary-500 text-white text-sm rounded-xl hover:bg-primary-600 disabled:opacity-40 disabled:cursor-not-allowed transition flex items-center gap-2">
              {currentQ < qaList.length - 1 ? '下一题' : '完成面试'} <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function generateComment(scores: { content: number; logic: number; expression: number }): string {
  const avg = (scores.content + scores.logic + scores.expression) / 3;
  if (avg >= 7) return '回答内容充实，逻辑结构清晰，表达流畅。继续保持！';
  if (avg >= 5) return '有一定基础，但可以用STAR法则组织回答，使逻辑更清晰。';
  return '建议补充更多具体事例和数据支撑，加强结构化表达。';
}
