import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  BookOpenCheck,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  Zap,
} from 'lucide-react';
import { PROGRAMS, SCHOOL_INFO } from '../data/programs';
import {
  getSubjectQuestionCount,
  getTotalQuestionCount,
  getTotalVerifiedCount,
} from '../data/examBank';
import { ExamAttempt, ProgramId } from '../types/exam';
import { InstitutionCrest } from './InstitutionCrest';

interface HomeViewProps {
  attempts: ExamAttempt[];
}

export function HomeView({ attempts }: HomeViewProps) {
  const [selectedProgram, setSelectedProgram] = useState<ProgramId>('ILEC');
  const [imgError, setImgError] = useState(false);

  const totalQuestions = getTotalQuestionCount();
  const totalVerified = getTotalVerifiedCount();
  const activeProgram = PROGRAMS.find((p) => p.id === selectedProgram) ?? PROGRAMS[1];
  const programRoute = `/${activeProgram.id.toLowerCase()}`;

  const getBestScoreForSubject = (subjectId: string) => {
    const subAttempts = attempts.filter((a) => a.subjectId === subjectId);
    if (subAttempts.length === 0) return null;
    const best = subAttempts.reduce((prev, curr) =>
      curr.score / curr.total > prev.score / prev.total ? curr : prev
    );
    return `${best.score}/${best.total} (${Math.round((best.score / best.total) * 100)}%)`;
  };

  return (
    <div className="space-y-14 pb-16">
      {/* Formal Hero Section: White Institutional Surface + Rose-Pink & Deep Navy Accents */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="flex items-center gap-3.5">
                <InstitutionCrest className="h-14 w-14 shrink-0" />
                <div>
                  <p className="text-xs font-bold tracking-wide text-[#BE185D]">
                    {SCHOOL_INFO.fullName} · Unofficial Website
                  </p>
                  <p className="text-xs font-medium text-[#0F294A]">
                    ระบบเตรียมสอบคัดเลือกนักเรียนชั้นมัธยมศึกษาปีที่ 4 ปีการศึกษา {SCHOOL_INFO.academicYear}
                  </p>
                </div>
              </div>

              <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#0F294A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.18]">
                คลังแนวข้อสอบเตรียมสอบเข้า ม.4 โครงการห้องเรียนพิเศษ
              </h1>
              <p className="mt-4 max-w-2xl text-base text-slate-600 leading-relaxed">
                รวมคลังข้อสอบเก่าหลายปีการศึกษาจากสนามเตรียมอุดมศึกษา (TU78–TU88 / พ.ศ. 2558–2568), O-NET ม.3 (2562–2567), สอวน., สสวท. และ HSK 1–2
                ครบทั้ง 3 โครงการ (ISMT, ILEC และ IDGT) จำนวนรวม{' '}
                <strong className="font-bold text-[#0F294A] tabular-nums">
                  {totalQuestions.toLocaleString()} ข้อ
                </strong>{' '}
                (ข้อสอบอ้างอิงจริง {totalVerified.toLocaleString()} ข้อ) พร้อมระบบจดจำข้อที่เคยทำและสุ่มชุดใหม่ทุกรอบ
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#BE185D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9D174D] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>เลือกโครงการและเริ่มสอบ</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/blueprint"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#0F294A] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F294A] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <FileSpreadsheet className="h-4 w-4 text-[#BE185D]" aria-hidden="true" />
                  <span>ดูโครงสร้าง Test Blueprint 2569</span>
                </Link>
              </div>

              <p className="mt-6 text-xs text-slate-500 leading-relaxed">
                หมายเหตุ: เว็บไซต์จำลองการสอบอิสระ (Unofficial) จัดทำเพื่อการฝึกฝนทางวิชาการ · ตรวจสอบระเบียบการฉบับจริงที่{' '}
                <a
                  href={SCHOOL_INFO.admissionPortal}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#0F294A] underline decoration-pink-400 underline-offset-2 hover:text-[#BE185D]"
                >
                  reg.tns.ac.th
                </a>
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-64 overflow-hidden rounded-xl border-2 border-[#0F294A]/15 bg-slate-100 lg:h-full lg:min-h-[340px]">
                {!imgError ? (
                  <img
                    src={`${import.meta.env.BASE_URL}src/assets/images/academic_exam_hall_1796373114027.jpg`}
                    alt="บรรยากาศการอ่านหนังสือและเตรียมความพร้อมสอบเข้า ม.4 โรงเรียนเตรียมอุดมศึกษาน้อมเกล้า นครราชสีมา"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-pink-50 via-white to-slate-100 p-6 text-center">
                    <BookOpenCheck className="h-12 w-12 text-[#BE185D]" aria-hidden="true" />
                    <p className="mt-3 text-sm font-bold text-[#0F294A]">{SCHOOL_INFO.fullName}</p>
                    <p className="mt-1 text-xs text-slate-600">ISMT · ILEC · IDGT Practice Portal</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-column Institutional KPI Strip */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 lg:grid-cols-4 lg:gap-8">
            <div>
              <p className="text-xs font-semibold text-[#BE185D]">จำนวนข้อสอบในระบบ</p>
              <p className="mt-1 text-xl font-bold text-[#0F294A] tabular-nums">
                {totalQuestions.toLocaleString()} ข้อสมบูรณ์
              </p>
              <p className="mt-0.5 text-xs text-slate-600">ครบทั้ง 11 รายวิชา (100–115 ข้อ/วิชา)</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#BE185D]">โครงการห้องเรียนพิเศษ</p>
              <p className="mt-1 text-xl font-bold text-[#0F294A] tabular-nums">3 โครงการหลัก</p>
              <p className="mt-0.5 text-xs text-slate-600">ISMT · ILEC · IDGT</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#BE185D]">ตัวเลือกรูปแบบสอบ</p>
              <p className="mt-1 text-xl font-bold text-[#0F294A]">ชุดเต็ม / ซ้อมด่วน / รายบท</p>
              <p className="mt-0.5 text-xs text-slate-600">จับเวลาตาม Blueprint หรือ 15 ข้อ</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#BE185D]">การตรวจผลและเฉลย</p>
              <p className="mt-1 text-xl font-bold text-[#0F294A]">ตรวจคะแนนทันที</p>
              <p className="mt-0.5 text-xs text-slate-600">วิเคราะห์จุดอ่อนรายสาระอัตโนมัติ</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Program Selector & Subject Launchers */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold text-[#BE185D]">01. โครงการห้องเรียนพิเศษ ม.4</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F294A]">
              เลือกโครงการและกดเข้าทำข้อสอบรายวิชา
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="เลือกโครงการห้องเรียนพิเศษ"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 self-start"
          >
            {PROGRAMS.map((prog) => {
              const active = prog.id === activeProgram.id;
              return (
                <button
                  key={prog.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedProgram(prog.id)}
                  className={`rounded-md px-4 py-1.5 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0F294A] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#0F294A]'
                  }`}
                >
                  {prog.codeName}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 border-t-4 border-t-[#BE185D] bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 border-b border-slate-100 pb-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span className="font-bold text-[#BE185D]">{activeProgram.codeName}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#0F294A]">{activeProgram.englishName}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  ข้อเขียน {activeProgram.writtenPercent}% / สัมภาษณ์ {activeProgram.interviewPercent}%
                </span>
              </div>
              <h3 className="mt-2 text-xl font-bold text-[#0F294A]">{activeProgram.thaiName}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{activeProgram.overview}</p>
            </div>
            <Link
              to={programRoute}
              className="self-start lg:self-center inline-flex items-center gap-2 rounded-lg border border-[#0F294A] px-4 py-2 text-sm font-semibold text-[#0F294A] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <span>เปิดหน้าคลังข้อสอบ {activeProgram.codeName} ({activeProgram.subjects.length} วิชา)</span>
              <ArrowRight className="h-4 w-4 text-[#BE185D]" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {activeProgram.subjects.map((subject) => {
              const bankCount = getSubjectQuestionCount(subject.id);
              const bestScore = getBestScoreForSubject(subject.id);
              return (
                <div
                  key={subject.id}
                  className="flex flex-col justify-between gap-4 py-5 lg:flex-row lg:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-bold text-[#0F294A] tabular-nums">
                        รหัส {subject.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-bold text-[#BE185D] tabular-nums">
                        น้ำหนักคะแนน {subject.weightPercent}%
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        คลัง {bankCount} ข้อ · สอบจริง {subject.officialQuestions} ข้อ ({subject.officialMinutes} นาที)
                      </span>
                      {bestScore && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-emerald-700 tabular-nums">
                            สถิติสูงสุด: {bestScore}
                          </span>
                        </>
                      )}
                    </div>
                    <h4 className="text-base font-bold text-[#0F294A]">{subject.name}</h4>
                    <p className="text-sm text-slate-600">{subject.summary}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <Link
                      to={programRoute}
                      className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-[#0F294A] hover:text-[#0F294A] transition-colors whitespace-nowrap shrink-0"
                    >
                      ฝึกทีละหัวข้อ ({subject.topics.length})
                    </Link>
                    <Link
                      to={`/exam/${subject.id}?mode=mock&count=15`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#BE185D] bg-pink-50/70 px-3.5 py-2 text-xs font-semibold text-[#BE185D] hover:bg-pink-100/70 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>ซ้อมด่วน 15 ข้อ</span>
                    </Link>
                    <Link
                      to={`/exam/${subject.id}?mode=mock&count=full`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F294A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#091A31] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Clock className="h-3.5 w-3.5 text-pink-300" aria-hidden="true" />
                      <span>จำลองสอบเต็ม ({subject.officialQuestions} ข้อ)</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* School Profile & Interview Guide */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 border-t-4 border-t-[#0F294A] bg-white p-6 sm:p-8 lg:col-span-6">
            <p className="text-xs font-bold text-[#BE185D]">02. ข้อมูลอ้างอิงสถานศึกษา</p>
            <h2 className="mt-1 text-xl font-bold text-[#0F294A]">{SCHOOL_INFO.fullName}</h2>
            <p className="mt-2 text-sm text-slate-600">
              รวบรวมข้อมูลพื้นฐานเพื่อให้ผู้สมัครสอบและผู้ปกครองตรวจสอบรายละเอียดได้ครบถ้วนก่อนวันสอบจริง
            </p>

            <dl className="mt-6 divide-y divide-slate-100 text-sm">
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="font-medium text-slate-500 shrink-0">อักษรย่อ</dt>
                <dd className="font-bold text-[#0F294A] sm:text-right">{SCHOOL_INFO.shortName}</dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="font-medium text-slate-500 shrink-0">สังกัด</dt>
                <dd className="text-slate-800 sm:text-right">{SCHOOL_INFO.affiliation}</dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="font-medium text-slate-500 shrink-0">สีประจำโรงเรียน</dt>
                <dd className="font-bold sm:text-right">
                  <span className="text-[#0284C7]">สีฟ้า</span> –{' '}
                  <span className="text-[#BE185D]">สีชมพู</span>
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="font-medium text-slate-500 shrink-0">ปรัชญา / คติพจน์</dt>
                <dd className="text-slate-800 sm:text-right">{SCHOOL_INFO.motto}</dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="font-medium text-slate-500 shrink-0">ที่ตั้ง</dt>
                <dd className="text-slate-800 sm:text-right">{SCHOOL_INFO.address}</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-5 text-xs font-semibold">
              <a
                href={SCHOOL_INFO.officialWebsite}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#0F294A] hover:text-[#BE185D] hover:underline"
              >
                <span>เว็บไซต์โรงเรียน (tns.ac.th)</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-slate-300">|</span>
              <a
                href={SCHOOL_INFO.admissionPortal}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#BE185D] hover:underline"
              >
                <span>ระบบรับสมัครสอบ (reg.tns.ac.th)</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 border-t-4 border-t-[#BE185D] bg-white p-6 sm:p-8 lg:col-span-6">
            <p className="text-xs font-bold text-[#0F294A]">03. เตรียมความพร้อมสอบสัมภาษณ์ (5%)</p>
            <h2 className="mt-1 text-xl font-bold text-[#0F294A]">
              แนวทางสอบสัมภาษณ์โครงการ {activeProgram.codeName}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              นอกจากการสอบข้อเขียน (95%) ผู้ผ่านการคัดเลือกข้อเขียนทุกโครงการจะต้องเข้ารับการสอบสัมภาษณ์ (5%) เพื่อประเมินความเหมาะสมและความตั้งใจในการเรียน
            </p>

            <ul className="mt-6 space-y-3.5">
              {activeProgram.interviewTopics.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#BE185D]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 rounded-lg border border-pink-100 bg-pink-50/50 p-4 text-xs text-slate-700 leading-relaxed">
              คำแนะนำ: เตรียมแฟ้มสะสมผลงาน (Portfolio) ฉบับจริงหรือใบรับรองผลการเรียน ม.1–ม.3 พร้อมฝึกตอบคำถามแนะนำตัวเองและเหตุผลที่เลือกสมัครโครงการ {activeProgram.codeName} ของโรงเรียนเตรียมอุดมศึกษาน้อมเกล้า นครราชสีมา
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
