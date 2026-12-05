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
import {
  clearSeenHistory,
  clearSubjectSeenHistory,
  loadSeenQuestionIds,
  markQuestionsSeen,
} from './utils/seenStorage';

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [attempts, setAttempts] = useState<ExamAttempt[]>(() => loadAttempts());
  const [seenIds, setSeenIds] = useState<Set<string>>(() =>
    loadSeenQuestionIds(loadAttempts())
  );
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

  const handleMarkSeen = useCallback((questionIds: readonly string[]) => {
    setSeenIds(markQuestionsSeen(questionIds));
  }, []);

  const handleClearAllSeen = useCallback(() => {
    setSeenIds(clearSeenHistory());
  }, []);

  const handleClearSubjectSeen = useCallback((subjectId: string) => {
    setSeenIds(clearSubjectSeenHistory(subjectId));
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
            element={
              <ExamBankView
                programId="ISMT"
                attempts={attempts}
                seenIds={seenIds}
                onClearSubjectSeen={handleClearSubjectSeen}
              />
            }
          />
          <Route
            path="/ilec"
            element={
              <ExamBankView
                programId="ILEC"
                attempts={attempts}
                seenIds={seenIds}
                onClearSubjectSeen={handleClearSubjectSeen}
              />
            }
          />
          <Route
            path="/idgt"
            element={
              <ExamBankView
                programId="IDGT"
                attempts={attempts}
                seenIds={seenIds}
                onClearSubjectSeen={handleClearSubjectSeen}
              />
            }
          />
          <Route path="/blueprint" element={<BlueprintView />} />
          <Route
            path="/history"
            element={
              <HistoryView
                attempts={attempts}
                seenCount={seenIds.size}
                onDeleteAttempt={handleDeleteAttempt}
                onClearAll={handleClearAllAttempts}
                onClearAllSeen={handleClearAllSeen}
              />
            }
          />
          <Route
            path="/exam/:subjectId"
            element={
              <ExamWorkspace
                seenIds={seenIds}
                onMarkSeen={handleMarkSeen}
                onRecordAttempt={handleRecordAttempt}
              />
            }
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
