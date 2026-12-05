import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, BookOpen } from 'lucide-react';
import { PROGRAMS, SCHOOL_INFO } from '../data/programs';
import {
  getSubjectQuestionCount,
  getTotalQuestionCount,
  getTotalVerifiedCount,
} from '../data/examBank';
import { ExamAttempt } from '../types/exam';
import { InstitutionCrest } from './InstitutionCrest';

interface ProgramsIndexViewProps {
  attempts: ExamAttempt[];
}

export function ProgramsIndexView({ attempts }: ProgramsIndexViewProps) {
  const totalQuestions = getTotalQuestionCount();
  const totalVerified = getTotalVerifiedCount();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      {/* Page Header */}
      <div className="flex items-start gap-4 border-b border-slate-200 pb-6">
        <InstitutionCrest className="h-12 w-12 shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-bold text-[#BE185D]">
            {SCHOOL_INFO.fullName} · Unofficial Exam Portal
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F294A]">
            เลือกโครงการห้องเรียนพิเศษ ม.4 เพื่อเข้าสู่คลังข้อสอบ
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 leading-relaxed">
            รวมคลังข้อสอบทั้ง 3 โครงการ ({totalQuestions.toLocaleString()} ข้อ · อ้างอิงข้อสอบเก่าจริง {totalVerified.toLocaleString()} ข้อ)
            ผสานข้อสอบเตรียมอุดมศึกษา (TU78–TU88), O-NET ม.3 (2562–2567), สอวน., สสวท. และ HSK 1–2
            ระบบคัดข้อสอบใหม่แบบลดการซ้ำและสลับตัวเลือกทุกครั้งที่กดเข้าสอบ
          </p>
        </div>
      </div>

      {/* Three Program Cards */}
      <div className="space-y-8">
        {PROGRAMS.map((program) => {
          const totalProgramQuestions = program.subjects.reduce(
            (sum, subj) => sum + getSubjectQuestionCount(subj.id),
            0
          );
          const programAttemptsCount = attempts.filter(
            (a) => a.programId === program.id
          ).length;
          const route = `/${program.id.toLowerCase()}`;

          return (
            <section
              key={program.id}
              className="overflow-hidden rounded-xl border border-slate-200 border-t-4 border-t-[#BE185D] bg-white"
            >
              <div className="flex flex-col justify-between gap-5 border-b border-slate-200 bg-slate-50/70 px-6 py-5 lg:flex-row lg:items-center">
                <div className="space-y-1 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-bold text-[#BE185D]">{program.codeName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#0F294A]">{program.englishName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      คลังข้อสอบพร้อมทำ {totalProgramQuestions} ข้อ
                    </span>
                    {programAttemptsCount > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-emerald-700 tabular-nums">
                          ทำแล้ว {programAttemptsCount} ครั้ง
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="text-xl font-bold text-[#0F294A]">{program.thaiName}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{program.overview}</p>
                </div>

                <Link
                  to={route}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F294A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#091A31] transition-colors whitespace-nowrap shrink-0 self-start lg:self-center"
                >
                  <BookOpen className="h-4 w-4 text-pink-300" aria-hidden="true" />
                  <span>เข้าสู่คลังข้อสอบ {program.codeName}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Highlights + Quick Subject Table */}
              <div className="grid grid-cols-1 divide-y divide-slate-100 lg:grid-cols-12 lg:divide-y-0 lg:divide-x">
                <div className="p-6 lg:col-span-5 space-y-3">
                  <p className="text-xs font-bold text-[#BE185D]">โครงสร้างการคัดเลือก</p>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                    {program.highlights.map((hl, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0F294A]"
                          aria-hidden="true"
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="divide-y divide-slate-100 lg:col-span-7">
                  {program.subjects.map((subject) => {
                    const count = getSubjectQuestionCount(subject.id);
                    return (
                      <div
                        key={subject.id}
                        className="flex flex-col justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span className="font-mono font-bold text-[#0F294A] tabular-nums">
                              รหัส {subject.code}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#BE185D] tabular-nums">
                              สัดส่วน {subject.weightPercent}%
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              คลัง {count} ข้อ · สอบจริง {subject.officialQuestions} ข้อ ({subject.officialMinutes} นาที)
                            </span>
                          </div>
                          <h3 className="mt-0.5 text-sm sm:text-base font-bold text-[#0F294A]">
                            วิชา{subject.name}
                          </h3>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <Link
                            to={`/exam/${subject.id}?mode=mock&count=15`}
                            className="rounded-lg border border-[#BE185D] bg-pink-50/60 px-3 py-1.5 text-xs font-semibold text-[#BE185D] hover:bg-pink-100/70 whitespace-nowrap"
                          >
                            ซ้อม 15 ข้อ
                          </Link>
                          <Link
                            to={`/exam/${subject.id}?mode=mock&count=full`}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#BE185D] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#9D174D] whitespace-nowrap"
                          >
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>ชุดเต็ม {subject.officialQuestions} ข้อ</span>
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
