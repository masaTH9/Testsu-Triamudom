import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PROGRAMS, SCHOOL_INFO } from '../data/programs';
import { ProgramId } from '../types/exam';
import { InstitutionCrest } from './InstitutionCrest';

export function BlueprintView() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryProg = searchParams.get('program')?.toUpperCase();
  const initialProgram: ProgramId =
    queryProg === 'ISMT' || queryProg === 'ILEC' || queryProg === 'IDGT'
      ? queryProg
      : 'ILEC';
  const [selectedProgram, setSelectedProgram] = useState<ProgramId>(initialProgram);

  const handleSelectProgram = (id: ProgramId) => {
    setSelectedProgram(id);
    setSearchParams({ program: id }, { replace: true });
  };

  const activeProgram = PROGRAMS.find((p) => p.id === selectedProgram) ?? PROGRAMS[1];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div className="flex items-start gap-4">
          <InstitutionCrest className="h-12 w-12 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-[#BE185D]">
              กรอบเนื้อหาข้อสอบ (Test Blueprint) · ปีการศึกษา {SCHOOL_INFO.academicYear}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F294A]">
              โครงสร้างข้อสอบ รหัสวิชา และตารางตัวชี้วัด
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              อ้างอิงตามประกาศรับสมัครคัดเลือกนักเรียนชั้นมัธยมศึกษาปีที่ 4 {SCHOOL_INFO.fullName} (หลักสูตรแกนกลาง พ.ศ. 2551 ปรับปรุง 2560)
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="เลือกดู Test Blueprint รายโครงการ"
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 self-start shrink-0"
        >
          {PROGRAMS.map((prog) => {
            const active = prog.id === activeProgram.id;
            return (
              <button
                key={prog.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => handleSelectProgram(prog.id)}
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

      {/* Overview Weighting Table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 border-t-4 border-t-[#BE185D] bg-white">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="text-lg font-bold text-[#0F294A]">
            โครงสร้างรายวิชาและสัดส่วนคะแนน — โครงการ {activeProgram.codeName}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">{activeProgram.thaiName}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-6 py-3">รหัสวิชา</th>
                <th className="px-6 py-3">รายวิชา</th>
                <th className="px-6 py-3 text-right">น้ำหนักคะแนน</th>
                <th className="px-6 py-3 text-right">จำนวนข้อจริง</th>
                <th className="px-6 py-3 text-right">เวลาสอบจริง</th>
                <th className="px-6 py-3 text-right">ดำเนินการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activeProgram.subjects.map((subj) => (
                <tr key={subj.id} className="hover:bg-slate-50/70">
                  <td className="px-6 py-3.5 font-mono font-bold text-[#0F294A] tabular-nums whitespace-nowrap">
                    {subj.code}
                  </td>
                  <td className="px-6 py-3.5 font-bold text-[#0F294A]">{subj.name}</td>
                  <td className="px-6 py-3.5 text-right font-bold text-[#BE185D] tabular-nums">
                    {subj.weightPercent}%
                  </td>
                  <td className="px-6 py-3.5 text-right text-slate-700 tabular-nums">
                    {subj.officialQuestions} ข้อ
                  </td>
                  <td className="px-6 py-3.5 text-right text-slate-700 tabular-nums">
                    {subj.officialMinutes} นาที
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <Link
                      to={`/exam/${subj.id}?mode=mock&count=full`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F294A] hover:text-[#BE185D] hover:underline whitespace-nowrap"
                    >
                      <span>ลองสอบชุดเต็ม ({subj.officialQuestions} ข้อ)</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#BE185D]" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
              <tr className="bg-slate-50/50 text-slate-600">
                <td className="px-6 py-3 font-mono text-xs">—</td>
                <td className="px-6 py-3 font-medium">สอบสัมภาษณ์ (เฉพาะผู้ผ่านการสอบข้อเขียน)</td>
                <td className="px-6 py-3 text-right font-bold text-[#BE185D] tabular-nums">
                  {activeProgram.interviewPercent}%
                </td>
                <td className="px-6 py-3 text-right">—</td>
                <td className="px-6 py-3 text-right">—</td>
                <td className="px-6 py-3 text-right text-xs text-slate-400">ประเมินรายบุคคล</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Detailed Topic Blueprints Per Subject */}
      <div className="space-y-8">
        {activeProgram.subjects.map((subject) => (
          <section
            key={subject.id}
            className="overflow-hidden rounded-xl border border-slate-200 border-t-4 border-t-[#0F294A] bg-white"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50/70 px-6 py-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0F294A]">
                  วิชา{subject.name} (รหัสวิชา {subject.code})
                </h3>
                <p className="text-xs text-slate-500">
                  {subject.formatNotes.join(' · ')}
                </p>
              </div>
              <Link
                to={`/exam/${subject.id}?mode=mock&count=full`}
                className="rounded-lg bg-[#BE185D] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#9D174D] transition-colors whitespace-nowrap shrink-0"
              >
                จำลองสอบทั้งวิชา ({subject.officialQuestions} ข้อ)
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <tr>
                    <th className="px-6 py-3">สาระการเรียนรู้ / หัวข้อ</th>
                    <th className="px-6 py-3">มาตรฐาน / ตัวชี้วัด</th>
                    <th className="px-6 py-3">รายละเอียดขอบเขตเนื้อหา</th>
                    <th className="px-6 py-3 text-right">จำนวนข้อ (จริง)</th>
                    <th className="px-6 py-3 text-right">ฝึกทำ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {subject.topics.map((topic) => (
                    <tr key={topic.id} className="align-top hover:bg-slate-50/60">
                      <td className="px-6 py-4 font-bold text-[#0F294A] min-w-[200px]">
                        {topic.title}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-slate-600 whitespace-nowrap">
                        {topic.standards}
                      </td>
                      <td className="px-6 py-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        <p>{topic.description}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          {topic.subpoints.join(' · ')}
                        </p>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-[#0F294A] tabular-nums whitespace-nowrap">
                        {topic.officialCount} ข้อ
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <Link
                          to={`/exam/${subject.id}?mode=drill&topic=${topic.id}`}
                          className="inline-block rounded-md border border-[#0F294A] px-3 py-1 text-xs font-semibold text-[#0F294A] hover:bg-[#0F294A] hover:text-white transition-colors"
                        >
                          กดสอบหัวข้อนี้
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>

      {/* Official Source Citation */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white px-6 py-4 text-xs text-slate-600 sm:flex-row sm:items-center">
        <span>
          หมายเหตุ: สำหรับเอกสารระเบียบการรับสมัครฉบับเต็มและประกาศเปลี่ยนแปลงกำหนดการ โปรดตรวจสอบโดยตรงจากเว็บไซต์รับสมัครของโรงเรียน
        </span>
        <a
          href={SCHOOL_INFO.admissionPortal}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-[#BE185D] hover:underline whitespace-nowrap shrink-0"
        >
          <span>เปิดระบบรับสมัคร reg.tns.ac.th</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
