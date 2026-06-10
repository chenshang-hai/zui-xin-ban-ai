export interface Resume {
  id: string;
  name: string;
  rawText: string;
  parsedData: ParsedResume;
  createdAt: string;
  isActive: boolean;
}

export interface ParsedResume {
  skills: string[];
  projects: Project[];
  education: Education;
  experience: Experience[];
  summary: string;
}

export interface Project {
  name: string;
  description: string;
  techStack: string[];
}

export interface Education {
  school: string;
  degree: string;
  major: string;
  graduationYear: string;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  description: string;
}

export interface JobPosting {
  id: string;
  title: string;
  company: string;
  city: string;
  salary: string;
  type: '校招' | '实习' | '社招';
  category: string;
  description: string;
  requirements: string[];
  keywords: string[];
  postedDate: string;
}

export interface CustomJD {
  id: string;
  title: string;
  company: string;
  rawText: string;
  keywords: string[];
  createdAt: string;
}

export interface DiagnosisResult {
  id: string;
  resumeId: string;
  jobId: string;
  matchScore: number;
  hardConditions: HardCondition[];
  skillGaps: SkillGap[];
  experienceScores: ExperienceScore[];
  missingKeywords: string[];
  quantifiableIssues: string[];
  suggestions: Suggestion[];
  aiComment: string;
  createdAt: string;
}

export interface HardCondition {
  item: string;
  required: string;
  actual: string;
  matched: boolean;
}

export interface SkillGap {
  skill: string;
  jdLevel: number; // 0-3
  resumeLevel: number; // 0-3
}

export interface ExperienceScore {
  project: string;
  score: number;
  comment: string;
}

export interface Suggestion {
  priority: 'P0' | 'P1' | 'P2';
  category: string;
  content: string;
  action: string;
}

export interface KanbanCard {
  id: string;
  company: string;
  title: string;
  matchScore: number;
  resumeVersion: string;
  notes: string;
  appliedDate?: string;
  interviewRounds?: InterviewRound[];
  status: KanbanColumn;
}

export interface InterviewRound {
  round: string;
  date?: string;
  notes: string;
}

export type KanbanColumn = 'interested' | 'applied' | 'preparing' | 'interviewing' | 'finished';

export interface InterviewRecord {
  id: string;
  jdTitle: string;
  type: string;
  difficulty: string;
  rounds: InterviewQA[];
  overallScore: number;
  feedback: string;
  createdAt: string;
}

export interface InterviewQA {
  question: string;
  userAnswer: string;
  aiScore: { content: number; logic: number; expression: number };
  aiComment: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface AppSettings {
  aiProvider: 'openai' | 'deepseek' | 'zhipu' | 'custom';
  apiKey: string;
  apiEndpoint: string;
  mockMode: boolean;
}

export interface AppData {
  resumes: Resume[];
  customJDs: CustomJD[];
  diagnosisHistory: DiagnosisResult[];
  kanbanCards: KanbanCard[];
  interviewRecords: InterviewRecord[];
  chatHistory: ChatMessage[];
  settings: AppSettings;
  jobPreference: JobPreference;
}

export interface JobPreference {
  desiredRole: string;
  desiredCity: string;
  desiredSalary: string;
  industry: string;
}
