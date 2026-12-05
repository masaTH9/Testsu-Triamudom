import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Trash2, BookOpen, RotateCcw } from 'lucide-react';
import { getTotalQuestionCount } from '../data/examBank';
import { ExamAttempt, ProgramId } from '../types/exam';
import { formatDuration, formatThaiDate } from '../utils/storage';
import { InstitutionCrest } from './InstitutionCrest';

interface HistoryViewProps {
  attempts: ExamAttempt[];
  seenCount: number;
  onDeleteAttempt: (attemptId: string) => void;
  onClearAll: () => void;
  onClearAllSeen: () => void;
}

export function HistoryView({
  attempts,
  seenCount,
  onDeleteAttempt,
  onClearAll,
  onClearAllSeen,
}: HistoryViewProps) {
  const [filterProgram, setFilterProgram] = useState<'ALL' | ProgramId>('ALL');
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmClearSeen, setConfirmClearSeen] = useState(false);

  const totalBankQuestions = getTotalQuestionCount();

  const filtered =
    filterProgram === 'ALL'
      ? attempts
      : attempts.filter((a) => a.programId === filterProgram);

  const totalExams = attempts.length;
  const totalAnsweredQuestions = attempts.reduce((sum, a) => sum + a.total, 0);
  const totalCorrect = attempts.reduce((sum, a) => sum + a.score, 0);
  const averagePercent =
    totalAnsweredQuestions > 0 ? Math.round((totalCorrect / totalAnsweredQuestions) * 100) : 0;
  const bestAttemptPercent =
    attempts.length > 0
      ? Math.max(...attempts.map((a) => Math.round((a.score / a.total) * 100)))
      : 0;
  const totalPracticeSeconds = attempts.reduce((sum, a) => sum + a.durationSeconds, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
        <div className="flex items-start gap-4">
          <InstitutionCrest className="h-12 w-12 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-[#BE185D]">บันทึกบนเบราว์เซอร์อัตโนมัติ (Cookies &amp; LocalStorage)</p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F294A]">
              สถิติและประวัติการทำข้อสอบ
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              คะแนนและรายการข้อสอบที่เคยทำแล้วถูกบันทึกใน Cookies และ LocalStorage เพื่อให้การสุ่มสอบรอบถัดไปคัดข้อใหม่ที่ไม่ซ้ำเดิมก่อนเสมอ
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {seenCount > 0 && (
            !confirmClearSeen ? (
              <button
                type="button"
                onClick={() => setConfirmClearSeen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-[#BE185D] hover:text-[#BE185D] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>รีเซ็ตประวัติข้อที่เคยทำ (Cookies)</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-lg border border-pink-200 bg-pink-50 px-3 py-1.5 text-xs">
                <span className="font-medium text-[#0F294A]">รีเซ็ตความจำข้อสอบที่เคยทำแล้ว?</span>
                <button
                  type="button"
                  onClick={() => {
                    onClearAllSeen();
                    setConfirmClearSeen(false);
                  }}
                  className="rounded bg-[#BE185D] px-2.5 py-1 font-semibold text-white hover:bg-[#9D174D] cursor-pointer"
                >
                  ยืนยัน
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearSeen(false)}
                  className="rounded bg-white px-2.5 py-1 font-medium text-slate-700 border border-slate-200 hover:bg-slate-50 cursor-pointer"
                >
                  ยกเลิก
                </button>
              </div>
            )
          )}

          {attempts.length > 0 && (
            !confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-red-300 hover:text-red-700 transition-colors cursor-pointer"
              >
                ล้างประวัติคะแนนทั้งหมด
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs">
                <span className="font-medium text-red-800">ยืนยันการลบประวัติคะแนนทั้งหมด?</span>
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="rounded bg-red-600 px-2.5 py-1 font-semibold text-white hover:bg-red-700 cursor-pointer"
                >
                  ลบทั้งหมด
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="rounded bg-white px-2.5 py-1 font-medium text-slate-700 border border-slate-200 hover:bg-slate-50 cursor-pointer"
                >
                  ยกเลิก
                </button>
              </div>
            )
          )}
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 gap-4 rounded-xl border border-slate-200 border-t-4 border-t-[#0F294A] bg-white p-6 lg:grid-cols-5 lg:gap-6">
        <div>
          <p className="text-xs font-medium text-slate-500">จำนวนครั้งที่สอบแล้ว</p>
          <p className="mt-1 text-2xl font-bold text-[#0F294A] tabular-nums">{totalExams} ครั้ง</p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">ความแม่นยำเฉลี่ยรวม</p>
          <p className="mt-1 text-2xl font-bold text-[#BE185D] tabular-nums">{averagePercent}%</p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">คะแนนสูงสุดที่ทำได้</p>
          <p className="mt-1 text-2xl font-bold text-emerald-700 tabular-nums">{bestAttemptPercent}%</p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">ข้อสอบไม่ซ้ำที่ทำแล้ว</p>
          <p className="mt-1 text-2xl font-bold text-[#0F294A] tabular-nums">
            {seenCount}
            <span className="text-sm font-medium text-slate-400"> / {totalBankQuestions}</span>
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500">เวลาฝึกฝนสะสม</p>
          <p className="mt-1 text-2xl font-bold text-[#0F294A] font-mono tabular-nums">
            {formatDuration(totalPracticeSeconds)}
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      {attempts.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1">
            {(['ALL', 'ISMT', 'ILEC', 'IDGT'] as const).map((prog) => {
              const active = filterProgram === prog;
              return (
                <button
                  key={prog}
                  type="button"
                  onClick={() => setFilterProgram(prog)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F294A] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#0F294A]'
                  }`}
                >
                  {prog === 'ALL' ? 'ทุกโครงการ' : prog}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            แสดง {filtered.length} รายการ
          </p>
        </div>
      )}

      {/* Attempt Table or Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
          <BookOpen className="mx-auto h-10 w-10 text-[#BE185D]" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-bold text-[#0F294A]">
            {attempts.length === 0
              ? 'ยังไม่มีประวัติการทำข้อสอบ'
              : 'ไม่พบประวัติการสอบในโครงการที่เลือก'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            เริ่มต้นเลือกหัวข้อหรือจำลองสอบเพื่อบันทึกคะแนนและดูเฉลยละเอียดได้ทันที
          </p>
          <Link
            to="/programs"
            className="mt-5 inline-block rounded-lg bg-[#BE185D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9D174D] transition-colors"
          >
            ไปที่คลังข้อสอบ 3 โครงการ
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 border-t-4 border-t-[#BE185D] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-6 py-3">วัน-เวลาที่สอบ</th>
                  <th className="px-6 py-3">โครงการ / วิชา</th>
                  <th className="px-6 py-3">รูปแบบ / หัวข้อ</th>
                  <th className="px-6 py-3 text-right">คะแนน</th>
                  <th className="px-6 py-3 text-right">เวลาที่ใช้</th>
                  <th className="px-6 py-3 text-right">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((attempt) => {
                  const pct = Math.round((attempt.score / attempt.total) * 100);
                  const passed = pct >= 60;
                  return (
                    <tr key={attempt.id} className="hover:bg-slate-50/70">
                      <td className="px-6 py-4 text-xs text-slate-600 whitespace-nowrap tabular-nums">
                        {formatThaiDate(attempt.timestamp)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-[#0F294A]">
                          {attempt.programId} · {attempt.subjectName}
                        </div>
                        <div className="text-xs font-mono text-slate-500 tabular-nums">
                          รหัส {attempt.subjectCode}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        <div className="font-medium">
                          {attempt.mode === 'mock' ? 'จำลองสอบทั้งวิชา' : 'ฝึกทำรายหัวข้อย่อย'}
                        </div>
                        {attempt.topicTitle && (
                          <div className="text-xs text-slate-500 line-clamp-1">
                            {attempt.topicTitle}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap tabular-nums">
                        <span
                          className={`font-bold ${
                            passed ? 'text-emerald-700' : 'text-[#BE185D]'
                          }`}
                        >
                          {attempt.score}/{attempt.total} ({pct}%)
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {formatDuration(attempt.durationSeconds)}
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            to={`/result/${attempt.id}`}
                            className="inline-flex items-center gap-1 rounded-md border border-[#0F294A] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F294A] hover:bg-[#0F294A] hover:text-white transition-colors"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>ดูเฉลย</span>
                          </Link>
                          <button
                            type="button"
                            aria-label="ลบประวัติรายการนี้"
                            onClick={() => onDeleteAttempt(attempt.id)}
                            className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
