import { useState, useRef } from 'react';
import { useApp } from '../store/useStore';
import { getStorageUsage, exportAllData, importAllData, resetAllData } from '../store/storage';
import { Database, Download, Upload, Trash2, Key, Shield, HardDrive, FileText, Activity, Kanban, AlertTriangle, Check, Settings, Globe } from 'lucide-react';

export default function DataCenter() {
  const { resumes, customJDs, diagnosisHistory, kanbanCards, interviewRecords, settings, updateSettings } = useApp();
  const [showReset, setShowReset] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const storage = getStorageUsage();

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const success = await importAllData(file);
    setImportStatus(success ? '数据导入成功！刷新页面查看' : '导入失败，请检查文件格式');
    setTimeout(() => setImportStatus(null), 3000);
    if (success) setTimeout(() => window.location.reload(), 1500);
  }

  function handleReset() {
    resetAllData();
    window.location.reload();
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">数据管理与导出中心</h1>
        <p className="text-sm text-gray-500 mt-1">管理你的本地数据，完全掌控数据主权</p>
      </div>

      {/* Storage Dashboard */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5">
        <h2 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <HardDrive size={16} className="text-primary-500" /> 本地数据概览
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-4 bg-gray-50 rounded-xl text-center">
            <FileText size={20} className="mx-auto mb-1 text-blue-500" />
            <p className="text-xl font-bold text-gray-900">{resumes.length}</p>
            <p className="text-[11px] text-gray-400">简历版本</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl text-center">
            <Database size={20} className="mx-auto mb-1 text-purple-500" />
            <p className="text-xl font-bold text-gray-900">{customJDs.length}</p>
            <p className="text-[11px] text-gray-400">自定义JD</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl text-center">
            <Activity size={20} className="mx-auto mb-1 text-green-500" />
            <p className="text-xl font-bold text-gray-900">{diagnosisHistory.length}</p>
            <p className="text-[11px] text-gray-400">诊断历史</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl text-center">
            <Kanban size={20} className="mx-auto mb-1 text-amber-500" />
            <p className="text-xl font-bold text-gray-900">{kanbanCards.length}</p>
            <p className="text-[11px] text-gray-400">看板岗位</p>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
          <div className="flex-1">
            <p className="text-[11px] text-gray-400">存储空间占用</p>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-primary-500 rounded-full" style={{ width: '35%' }} />
              </div>
              <span className="text-xs text-gray-500">{storage.used}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Data operations */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">数据操作</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button onClick={exportAllData}
            className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl hover:bg-green-100 transition">
            <Download size={20} className="text-green-600" />
            <div className="text-left">
              <p className="text-sm font-medium text-green-700">导出全部数据</p>
              <p className="text-[10px] text-green-500">下载 .json 备份文件</p>
            </div>
          </button>
          <button onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 transition">
            <Upload size={20} className="text-blue-600" />
            <div className="text-left">
              <p className="text-sm font-medium text-blue-700">导入恢复数据</p>
              <p className="text-[10px] text-blue-500">上传备份文件恢复</p>
            </div>
          </button>
          <input ref={fileInputRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
          <button onClick={() => setShowReset(true)}
            className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl hover:bg-red-100 transition">
            <Trash2 size={20} className="text-red-600" />
            <div className="text-left">
              <p className="text-sm font-medium text-red-700">重置所有数据</p>
              <p className="text-[10px] text-red-500">清空所有本地数据</p>
            </div>
          </button>
        </div>
        {importStatus && (
          <div className={`mt-3 p-2 rounded-lg text-xs ${importStatus.includes('成功') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
            {importStatus}
          </div>
        )}
      </div>

      {/* Reset confirm */}
      {showReset && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-[400px] shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                <AlertTriangle size={20} className="text-red-500" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900">确认重置所有数据？</h3>
                <p className="text-xs text-red-500">此操作不可撤销！</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">将清除所有简历、JD、诊断历史、看板数据和面试记录。</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowReset(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">取消</button>
              <button onClick={handleReset} className="px-4 py-2 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600">确认重置</button>
            </div>
          </div>
        </div>
      )}

      {/* API Key Settings */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5">
        <h2 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <Key size={16} className="text-primary-500" /> AI 服务配置
        </h2>
        <p className="text-xs text-gray-400 mb-4">API Key 仅存储在本地浏览器，不会上传到任何服务器</p>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-gray-600">服务商</label>
            <select value={settings.aiProvider} onChange={e => updateSettings({ aiProvider: e.target.value as any })}
              className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-300">
              <option value="openai">OpenAI</option>
              <option value="deepseek">DeepSeek</option>
              <option value="zhipu">智谱 AI (GLM)</option>
              <option value="custom">自定义端点</option>
            </select>
          </div>

          {settings.aiProvider === 'custom' && (
            <div>
              <label className="text-xs font-medium text-gray-600">API 端点</label>
              <input value={settings.apiEndpoint} onChange={e => updateSettings({ apiEndpoint: e.target.value })}
                placeholder="https://api.example.com/v1/chat/completions"
                className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-300" />
            </div>
          )}

          <div>
            <label className="text-xs font-medium text-gray-600">API Key</label>
            <input type="password" value={settings.apiKey} onChange={e => updateSettings({ apiKey: e.target.value })}
              placeholder={settings.mockMode ? '演示模式无需API Key' : '输入你的API Key...'}
              className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-300" />
          </div>

          {/* Mock mode toggle */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-2">
              <div className={`w-2.5 h-2.5 rounded-full ${settings.mockMode ? 'bg-amber-400' : 'bg-green-400'}`} />
              <span className="text-xs font-medium text-gray-700">演示模式</span>
            </div>
            <button onClick={() => updateSettings({ mockMode: !settings.mockMode })}
              className={`relative w-12 h-6 rounded-full transition-colors ${settings.mockMode ? 'bg-gray-300' : 'bg-green-500'}`}>
              <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${settings.mockMode ? 'left-0.5' : 'left-[26px]'}`} />
            </button>
          </div>

          <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
            <div className="flex items-start gap-2">
              <Shield size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[11px] font-medium text-blue-700">数据主权说明</p>
                <p className="text-[10px] text-blue-600 mt-0.5">
                  所有数据（简历、JD、诊断记录）仅存储在浏览器 LocalStorage 中，不上传任何服务器。
                  API Key 也仅用于本地发起 API 请求。建议定期导出数据备份。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
