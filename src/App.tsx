import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ChatBot from './components/ChatBot';
import ResumeManager from './pages/ResumeManager';
import JobMatchSquare from './pages/JobMatchSquare';
import DiagnosisEngine from './pages/DiagnosisEngine';
import ResumeWorkshop from './pages/ResumeWorkshop';
import PipelineBoard from './pages/PipelineBoard';
import InterviewSim from './pages/InterviewSim';
import DataCenter from './pages/DataCenter';

export default function App() {
  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/resumes" replace />} />
          <Route path="/resumes" element={<ResumeManager />} />
          <Route path="/jobs" element={<JobMatchSquare />} />
          <Route path="/diagnosis" element={<DiagnosisEngine />} />
          <Route path="/workshop" element={<ResumeWorkshop />} />
          <Route path="/pipeline" element={<PipelineBoard />} />
          <Route path="/interview" element={<InterviewSim />} />
          <Route path="/data" element={<DataCenter />} />
        </Routes>
      </Layout>
      <ChatBot />
    </>
  );
}
