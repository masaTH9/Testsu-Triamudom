/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { ProgramsIndexView } from './components/ProgramsIndexView';
import { ExamBankView } from './components/ExamBankView';
import { BlueprintView } from './components/BlueprintView';
import { HistoryView } from './components/HistoryView';
import { ExamWorkspace } from './components/ExamWorkspace';
import { ResultReviewView } from './components/ResultReviewView';
import { Footer } from './components/Footer';
import { ExamAttempt } from './types/exam';
import {
  clearAllAttempts,
  deleteAttempt,
  loadAttempts,
  saveAttempt,
} from './utils/storage';

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [attempts, setAttempts] = useState<ExamAttempt[]>(() => loadAttempts());
  const location = useLocation();
  const isExamMode = location.pathname.startsWith('/exam/');

  const handleRecordAttempt = useCallback((attempt: ExamAttempt) => {
    const updated = saveAttempt(attempt);
    setAttempts(updated);
  }, []);

  const handleDeleteAttempt = useCallback((attemptId: string) => {
    const updated = deleteAttempt(attemptId);
    setAttempts(updated);
  }, []);

  const handleClearAllAttempts = useCallback(() => {
    const updated = clearAllAttempts();
    setAttempts(updated);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA] text-[#0F172A]">
      <ScrollToTopOnRoute />
      {!isExamMode && <Navbar />}

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomeView attempts={attempts} />} />
          <Route path="/programs" element={<ProgramsIndexView attempts={attempts} />} />
          <Route
            path="/ismt"
            element={<ExamBankView programId="ISMT" attempts={attempts} />}
          />
          <Route
            path="/ilec"
            element={<ExamBankView programId="ILEC" attempts={attempts} />}
          />
          <Route
            path="/idgt"
            element={<ExamBankView programId="IDGT" attempts={attempts} />}
          />
          <Route path="/blueprint" element={<BlueprintView />} />
          <Route
            path="/history"
            element={
              <HistoryView
                attempts={attempts}
                onDeleteAttempt={handleDeleteAttempt}
                onClearAll={handleClearAllAttempts}
              />
            }
          />
          <Route
            path="/exam/:subjectId"
            element={<ExamWorkspace onRecordAttempt={handleRecordAttempt} />}
          />
          <Route
            path="/result/:attemptId"
            element={<ResultReviewView attempts={attempts} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!isExamMode && <Footer />}
    </div>
  );
}
