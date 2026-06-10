import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type {
  Resume, CustomJD, DiagnosisResult, KanbanCard, InterviewRecord,
  ChatMessage, AppSettings, JobPreference, KanbanColumn, ParsedResume
} from '../types';
import * as storage from './storage';

interface AppState {
  resumes: Resume[];
  customJDs: CustomJD[];
  diagnosisHistory: DiagnosisResult[];
  kanbanCards: KanbanCard[];
  interviewRecords: InterviewRecord[];
  chatHistory: ChatMessage[];
  settings: AppSettings;
  jobPreference: JobPreference;
  activeResumeId: string | null;
}

interface AppContextType extends AppState {
  // Resume actions
  addResume: (resume: Omit<Resume, 'id' | 'createdAt'>) => void;
  updateResume: (id: string, updates: Partial<Resume>) => void;
  deleteResume: (id: string) => void;
  setActiveResume: (id: string) => void;
  // JD actions
  addCustomJD: (jd: Omit<CustomJD, 'id' | 'createdAt'>) => void;
  deleteCustomJD: (id: string) => void;
  // Diagnosis
  saveDiagnosis: (result: DiagnosisResult) => void;
  // Kanban
  addKanbanCard: (card: KanbanCard) => void;
  updateKanbanCard: (id: string, updates: Partial<KanbanCard>) => void;
  deleteKanbanCard: (id: string) => void;
  // Interview
  saveInterview: (record: InterviewRecord) => void;
  // Chat
  addChatMessage: (msg: ChatMessage) => void;
  clearChatHistory: () => void;
  // Settings
  updateSettings: (s: Partial<AppSettings>) => void;
  updatePreference: (p: JobPreference) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const initData = storage.loadData();
  const initSettings = storage.loadSettings();
  const initPref = storage.loadPreference();

  const [resumes, setResumes] = useState<Resume[]>(initData.resumes || []);
  const [customJDs, setCustomJDs] = useState<CustomJD[]>(initData.customJDs || []);
  const [diagnosisHistory, setDiagnosisHistory] = useState<DiagnosisResult[]>(initData.diagnosisHistory || []);
  const [kanbanCards, setKanbanCards] = useState<KanbanCard[]>(initData.kanbanCards || []);
  const [interviewRecords, setInterviewRecords] = useState<InterviewRecord[]>(initData.interviewRecords || []);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(initData.chatHistory || []);
  const [settings, setSettings] = useState<AppSettings>(initSettings);
  const [jobPreference, setJobPreference] = useState<JobPreference>(initPref);
  const [activeResumeId, setActiveResumeId] = useState<string | null>(
    resumes.find(r => r.isActive)?.id || (resumes[0]?.id ?? null)
  );

  // Persist to localStorage
  useEffect(() => {
    storage.saveData({ resumes, customJDs, diagnosisHistory, kanbanCards, interviewRecords, chatHistory });
  }, [resumes, customJDs, diagnosisHistory, kanbanCards, interviewRecords, chatHistory]);

  useEffect(() => { storage.saveSettings(settings); }, [settings]);
  useEffect(() => { storage.savePreference(jobPreference); }, [jobPreference]);

  const addResume = useCallback((r: Omit<Resume, 'id' | 'createdAt'>) => {
    const newResume: Resume = { ...r, id: 'res-' + crypto.randomUUID(), createdAt: new Date().toISOString() };
    setResumes(prev => {
      const updated = [...prev.map(x => ({ ...x, isActive: false })), { ...newResume, isActive: true }];
      return updated;
    });
    setActiveResumeId(newResume.id);
  }, []);

  const updateResume = useCallback((id: string, updates: Partial<Resume>) => {
    setResumes(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
  }, []);

  const deleteResume = useCallback((id: string) => {
    setResumes(prev => {
      const filtered = prev.filter(r => r.id !== id);
      if (activeResumeId === id) {
        const newActive = filtered.find(r => r.isActive) || filtered[0];
        if (newActive) { newActive.isActive = true; setActiveResumeId(newActive.id); }
        else setActiveResumeId(null);
      }
      return filtered;
    });
  }, [activeResumeId]);

  const setActiveResume = useCallback((id: string) => {
    setResumes(prev => prev.map(r => ({ ...r, isActive: r.id === id })));
    setActiveResumeId(id);
  }, []);

  const addCustomJD = useCallback((jd: Omit<CustomJD, 'id' | 'createdAt'>) => {
    const newJD: CustomJD = { ...jd, id: 'jd-' + crypto.randomUUID(), createdAt: new Date().toISOString() };
    setCustomJDs(prev => [...prev, newJD]);
  }, []);

  const deleteCustomJD = useCallback((id: string) => {
    setCustomJDs(prev => prev.filter(j => j.id !== id));
  }, []);

  const saveDiagnosis = useCallback((result: DiagnosisResult) => {
    setDiagnosisHistory(prev => [result, ...prev]);
  }, []);

  const addKanbanCard = useCallback((card: KanbanCard) => {
    setKanbanCards(prev => [...prev, card]);
  }, []);

  const updateKanbanCard = useCallback((id: string, updates: Partial<KanbanCard>) => {
    setKanbanCards(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  }, []);

  const deleteKanbanCard = useCallback((id: string) => {
    setKanbanCards(prev => prev.filter(c => c.id !== id));
  }, []);

  const saveInterview = useCallback((record: InterviewRecord) => {
    setInterviewRecords(prev => [record, ...prev]);
  }, []);

  const addChatMessage = useCallback((msg: ChatMessage) => {
    setChatHistory(prev => [...prev, msg]);
  }, []);

  const clearChatHistory = useCallback(() => setChatHistory([]), []);

  const updateSettings = useCallback((s: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...s }));
  }, []);

  return (
    <AppContext.Provider value={{
      resumes, customJDs, diagnosisHistory, kanbanCards, interviewRecords,
      chatHistory, settings, jobPreference, activeResumeId,
      addResume, updateResume, deleteResume, setActiveResume,
      addCustomJD, deleteCustomJD, saveDiagnosis,
      addKanbanCard, updateKanbanCard, deleteKanbanCard,
      saveInterview, addChatMessage, clearChatHistory,
      updateSettings, updatePreference: setJobPreference,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
