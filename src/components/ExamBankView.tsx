import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Play, Layers, Zap, ArrowLeft, RotateCcw } from 'lucide-react';
import { PROGRAMS } from '../data/programs';
import {
  getSubjectManifest,
  getSubjectQuestionCount,
  getTopicQuestionCount,
} from '../data/examBank';
import { getSubjectSeenStats } from '../utils/seenStorage';
import { ExamAttempt, ProgramId } from '../types/exam';
import { InstitutionCrest } from './InstitutionCrest';

interface ExamBankViewProps {
  programId: ProgramId;
  attempts: ExamAttempt[];
  seenIds: ReadonlySet<string>;
  onClearSubjectSeen: (subjectId: string) => void;
}

export function ExamBankView({
  programId,
  attempts,
  seenIds,
  onClearSubjectSeen,
}: ExamBankViewProps) {
  const [confirmResetSubjectId, setConfirmResetSubjectId] = useState<string | null>(null);
  const activeProgram = PROGRAMS.find((p) => p.id === programId) ?? PROGRAMS[1];
  const totalProgramItems = activeProgram.subjects.reduce(
    (sum, s) => sum + getSubjectQuestionCount(s.id),
    0
  );

  const getBestTopicAttempt = (topicId: string) => {
    const matched = attempts.filter((a) => a.mode === 'drill' && a.topicId === topicId);
    if (matched.length === 0) return null;
    const best = matched.reduce((prev, curr) =>
      curr.score / curr.total > prev.score / prev.total ? curr : prev
    );
    return {
      score: best.score,
      total: best.total,
      percent: Math.round((best.score / best.total) * 100),
    };
  };

  const getBestMockAttempt = (subjectId: string) => {
    const matched = attempts.filter((a) => a.mode === 'mock' && a.subjectId === subjectId);
    if (matched.length === 0) return null;
    const best = matched.reduce((prev, curr) =>
      curr.score / curr.total > prev.score / prev.total ? curr : prev
    );
    return {
      score: best.score,
      total: best.total,
      percent: Math.round((best.score / best.total) * 100),
    };
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb Back Link */}
      <div className="mb-4">
        <Link
          to="/programs"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#BE185D]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>กลับหน้ารวม 3 โครงการ</span>
        </Link>
      </div>

      {/* Header & Dedicated Program URL Switcher */}
      <div className="flex flex-col justify-between gap-5 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div className="flex items-start gap-4">
          <InstitutionCrest className="h-12 w-12 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-[#BE185D]">
              คลังข้อสอบโครงการ {activeProgram.codeName} · คลังทั้งหมด {totalProgramItems} ข้อ (สุ่มคัดข้อสอบจริงและสลับตัวเลือกทุกครั้ง)
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F294A]">
              {activeProgram.thaiName}
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              เลือกฝึกทำเจาะจงทีละหัวข้อย่อย (ไม่จับเวลา) หรือกดจำลองสอบจับเวลาจริง โดยระบบจะคัดข้อสอบเก่าจริงมาสุ่มลำดับข้อและตัวเลือกใหม่ทุกรอบ
            </p>
          </div>
        </div>

        <nav
          aria-label="สลับหน้าโครงการ"
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 self-start shrink-0"
        >
          {PROGRAMS.map((prog) => {
            const active = prog.id === activeProgram.id;
            return (
              <Link
                key={prog.id}
                to={`/${prog.id.toLowerCase()}`}
                className={`rounded-md px-4 py-1.5 text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0F294A] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#0F294A]'
                }`}
              >
                {prog.codeName}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Flat Program Meta Strip */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 text-sm">
        <div className="text-slate-600">
          <span className="font-semibold text-[#0F294A]">{activeProgram.englishName}</span>
          <span className="mx-2 text-slate-300">|</span>
          <span>{activeProgram.overview}</span>
        </div>
        <div className="text-xs font-semibold text-[#BE185D] tabular-nums shrink-0">
          ข้อเขียน {activeProgram.writtenPercent}% · สัมภาษณ์ {activeProgram.interviewPercent}%
        </div>
      </div>

      {/* Subjects & Topic Drills */}
      <div className="mt-8 space-y-10">
        {activeProgram.subjects.map((subject) => {
          const totalBank = getSubjectQuestionCount(subject.id);
          const manifest = getSubjectManifest(subject.id);
          const seenStats = getSubjectSeenStats(subject.id, seenIds);
          const bestMock = getBestMockAttempt(subject.id);

          return (
            <section
              key={subject.id}
              className="overflow-hidden rounded-xl border border-slate-200 border-t-4 border-t-[#0F294A] bg-white"
            >
              {/* Subject Header */}
              <div className="flex flex-col justify-between gap-5 border-b border-slate-200 bg-slate-50/70 px-6 py-5 lg:flex-row lg:items-center">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-bold text-[#0F294A] tabular-nums">
                      รหัสวิชา {subject.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-bold text-[#BE185D] tabular-nums">
                      สัดส่วน {subject.weightPercent}%
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      คลัง {totalBank} ข้อ · สุ่มสอบ {subject.officialQuestions} ข้อ ({subject.officialMinutes} นาที)
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#0F294A] tabular-nums">
                      ยังไม่เคยทำ {seenStats.unseen}/{seenStats.total} ข้อ
                    </span>
                    {bestMock && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-emerald-700 tabular-nums">
                          จำลองสอบสูงสุด: {bestMock.score}/{bestMock.total} ({bestMock.percent}%)
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="text-xl font-bold text-[#0F294A]">{subject.name}</h2>
                  <p className="text-sm text-slate-600">{subject.summary}</p>
                  {manifest && (
                    <p className="text-xs font-medium text-slate-500">
                      คลังข้อสอบย้อนหลัง: {manifest.yearRangeLabel} (ข้อสอบอ้างอิงจริง {manifest.verifiedCount} ข้อ)
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-start gap-2 shrink-0 lg:items-end">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      to={`/exam/${subject.id}?mode=mock&count=15`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#BE185D] bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#BE185D] hover:bg-pink-50 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Zap className="h-4 w-4" aria-hidden="true" />
                      <span>ชุดซ้อมด่วน (15 ข้อ · 20 นาที)</span>
                    </Link>
                    <Link
                      to={`/exam/${subject.id}?mode=mock&count=full`}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#BE185D] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#9D174D] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Clock className="h-4 w-4" aria-hidden="true" />
                      <span>
                        จำลองสอบชุดเต็ม ({subject.officialQuestions} ข้อ · {subject.officialMinutes} นาที)
                      </span>
                    </Link>
                  </div>
                  {seenStats.seen > 0 && (
                    confirmResetSubjectId === subject.id ? (
                      <div className="flex items-center gap-2 rounded-lg border border-pink-200 bg-pink-50 px-3 py-1 text-xs">
                        <span className="font-medium text-[#0F294A]">
                          รีเซ็ตข้อที่เคยทำแล้ว {seenStats.seen} ข้อ?
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onClearSubjectSeen(subject.id);
                            setConfirmResetSubjectId(null);
                          }}
                          className="rounded bg-[#BE185D] px-2 py-0.5 font-semibold text-white hover:bg-[#9D174D] cursor-pointer"
                        >
                          ยืนยัน
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmResetSubjectId(null)}
                          className="rounded border border-slate-200 bg-white px-2 py-0.5 font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                        >
                          ยกเลิก
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmResetSubjectId(subject.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#BE185D] transition-colors cursor-pointer"
                      >
                        <RotateCcw className="h-3 w-3" aria-hidden="true" />
                        <span className="tabular-nums">
                          ทำแล้ว {seenStats.seen} ข้อ (กดรีเซ็ตเพื่อเปิดสุ่มใหม่ทั้งหมด)
                        </span>
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Topics List */}
              <div className="divide-y divide-slate-100">
                {subject.topics.map((topic, index) => {
                  const topicCount = getTopicQuestionCount(subject.id, topic.id);
                  const bestTopic = getBestTopicAttempt(topic.id);

                  return (
                    <div
                      key={topic.id}
                      className="flex flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center hover:bg-slate-50/50 transition-colors"
                    >
                      <div className="space-y-1.5 max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-mono font-bold text-[#BE185D] tabular-nums">
                            0{index + 1}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>มาตรฐาน {topic.standards}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#0F294A] tabular-nums">
                            คลัง {topicCount} ข้อ (สัดส่วนสอบจริง {topic.officialCount} ข้อ)
                          </span>
                          {bestTopic && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-emerald-700 tabular-nums">
                                สถิติสูงสุด: {bestTopic.score}/{bestTopic.total} ({bestTopic.percent}%)
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="text-base font-bold text-[#0F294A]">{topic.title}</h3>
                        <p className="text-sm text-slate-600">{topic.description}</p>
                        <p className="text-xs text-slate-500">
                          ขอบเขตสำคัญ: {topic.subpoints.join(' · ')}
                        </p>
                      </div>

                      <div className="shrink-0">
                        <Link
                          to={`/exam/${subject.id}?mode=drill&topic=${topic.id}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#0F294A] bg-white px-4 py-2 text-sm font-semibold text-[#0F294A] hover:bg-[#0F294A] hover:text-white transition-colors whitespace-nowrap shrink-0"
                        >
                          <Play className="h-3.5 w-3.5 text-[#BE185D]" aria-hidden="true" />
                          <span>ฝึกทำหัวข้อนี้ ({topicCount} ข้อ)</span>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Format notes footer */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-100 bg-slate-50/40 px-6 py-3 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F294A]">
                  <Layers className="h-3.5 w-3.5 text-[#BE185D]" aria-hidden="true" />
                  หมายเหตุข้อสอบ:
                </span>
                {subject.formatNotes.map((note, idx) => (
                  <span key={idx}>{note}</span>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
