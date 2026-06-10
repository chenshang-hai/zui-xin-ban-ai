import { AppData, AppSettings, JobPreference } from '../types';

const STORAGE_KEY = 'offerhunter_data';
const SETTINGS_KEY = 'offerhunter_settings';
const PREFERENCE_KEY = 'offerhunter_preference';

export function loadData(): Partial<AppData> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

export function saveData(data: Partial<AppData>) {
  const existing = loadData();
  const merged = { ...existing, ...data };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? JSON.parse(raw) : getDefaultSettings();
  } catch { return getDefaultSettings(); }
}

export function saveSettings(settings: AppSettings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function loadPreference(): JobPreference {
  try {
    const raw = localStorage.getItem(PREFERENCE_KEY);
    return raw ? JSON.parse(raw) : getDefaultPreference();
  } catch { return getDefaultPreference(); }
}

export function savePreference(pref: JobPreference) {
  localStorage.setItem(PREFERENCE_KEY, JSON.stringify(pref));
}

export function getDefaultSettings(): AppSettings {
  return { aiProvider: 'deepseek', apiKey: '', apiEndpoint: '', mockMode: true };
}

export function getDefaultPreference(): JobPreference {
  return { desiredRole: '', desiredCity: '', desiredSalary: '', industry: '' };
}

export function getStorageUsage(): { used: string; itemCount: number } {
  let total = 0;
  for (const key in localStorage) {
    if (localStorage.hasOwnProperty(key) && key.startsWith('offerhunter_')) {
      total += localStorage[key].length * 2; // UTF-16
    }
  }
  const mb = (total / 1024 / 1024).toFixed(2);
  return { used: mb + ' MB', itemCount: Object.keys(localStorage).filter(k => k.startsWith('offerhunter_')).length };
}

export function exportAllData() {
  const data = {
    resumes: loadData().resumes || [],
    customJDs: loadData().customJDs || [],
    diagnosisHistory: loadData().diagnosisHistory || [],
    kanbanCards: loadData().kanbanCards || [],
    interviewRecords: loadData().interviewRecords || [],
    chatHistory: loadData().chatHistory || [],
    jobPreference: loadPreference(),
    exportedAt: new Date().toISOString(),
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `offerhunter_backup_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importAllData(file: File): Promise<boolean> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        saveData(data);
        if (data.jobPreference) savePreference(data.jobPreference);
        resolve(true);
      } catch { resolve(false); }
    };
    reader.readAsText(file);
  });
}

export function resetAllData() {
  const keys = Object.keys(localStorage).filter(k => k.startsWith('offerhunter_'));
  keys.forEach(k => localStorage.removeItem(k));
}
