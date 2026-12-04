import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { SCHOOL_INFO } from '../data/programs';
import { InstitutionCrest } from './InstitutionCrest';

export function Footer() {
  return (
    <footer className="border-t-2 border-[#0F294A] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-9 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
          <div className="flex items-start gap-4 max-w-2xl">
            <InstitutionCrest className="h-11 w-11 shrink-0" />
            <div className="space-y-1.5">
              <p className="text-sm font-bold text-[#0F294A]">
                {SCHOOL_INFO.fullName} — เว็บจำลองข้อสอบเข้า ม.4 (Unofficial Website)
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {SCHOOL_INFO.disclaimer}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-4 text-xs font-semibold">
                <a
                  href={SCHOOL_INFO.officialWebsite}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#0F294A] hover:text-[#BE185D] hover:underline"
                >
                  <span>tns.ac.th</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <a
                  href={SCHOOL_INFO.admissionPortal}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#BE185D] hover:underline"
                >
                  <span>reg.tns.ac.th</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-xs font-semibold text-[#0F294A] shrink-0 sm:grid-cols-3">
            <Link to="/" className="hover:text-[#BE185D] whitespace-nowrap">
              หน้าแรก
            </Link>
            <Link to="/programs" className="hover:text-[#BE185D] whitespace-nowrap">
              รวม 3 โครงการ
            </Link>
            <Link to="/ismt" className="hover:text-[#BE185D] whitespace-nowrap">
              โครงการ ISMT
            </Link>
            <Link to="/ilec" className="hover:text-[#BE185D] whitespace-nowrap">
              โครงการ ILEC
            </Link>
            <Link to="/idgt" className="hover:text-[#BE185D] whitespace-nowrap">
              โครงการ IDGT
            </Link>
            <Link to="/blueprint" className="hover:text-[#BE185D] whitespace-nowrap">
              Test Blueprint 2569
            </Link>
            <Link to="/history" className="hover:text-[#BE185D] whitespace-nowrap">
              ประวัติคะแนน
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
