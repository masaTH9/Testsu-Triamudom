import { Link, useLocation } from 'react-router-dom';
import { InstitutionCrest } from './InstitutionCrest';
import { SCHOOL_INFO } from '../data/programs';

const NAV_LINKS = [
  { to: '/', label: 'หน้าแรก' },
  { to: '/programs', label: 'คลังข้อสอบ 3 โครงการ' },
  { to: '/blueprint', label: 'โครงสร้างข้อสอบ 2569' },
  { to: '/history', label: 'ประวัติคะแนน' },
];

export function Navbar() {
  const location = useLocation();
  const path = location.pathname;

  const isNavActive = (to: string) => {
    if (to === '/') return path === '/';
    if (to === '/programs') {
      return (
        path === '/programs' ||
        path === '/ismt' ||
        path === '/ilec' ||
        path === '/idgt'
      );
    }
    if (to === '/history') {
      return path === '/history' || path.startsWith('/result/');
    }
    return path === to;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      {/* Formal Deep Navy + Rose-Pink Institutional Utility Ribbon */}
      <div className="border-b-2 border-[#BE185D] bg-[#0F294A] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-1.5 text-[11px] sm:px-6 lg:px-8">
          <p className="truncate font-medium text-slate-100">
            {SCHOOL_INFO.fullName} · {SCHOOL_INFO.affiliation}
          </p>
          <p className="hidden sm:block whitespace-nowrap shrink-0 font-semibold text-pink-200">
            Unofficial Exam Portal · ปีการศึกษา {SCHOOL_INFO.academicYear}
          </p>
        </div>
      </div>

      {/* Main 3-Zone Institutional Header */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Institutional Crest + Single-line Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
        >
          <InstitutionCrest className="h-10 w-10 shrink-0" />
          <div className="flex flex-col leading-tight">
            <span className="text-sm sm:text-base font-bold tracking-tight text-[#0F294A] group-hover:text-[#BE185D] transition-colors">
              เตรียมน้อมฯ โคราช Mock Exam
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              ต.อ.น.นม. · Unofficial Portal
            </span>
          </div>
        </Link>

        {/* Zone 2: Single-line Text Navigation Links */}
        <nav
          aria-label="เมนูหลัก"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((item) => {
            const active = isNavActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-[#BE185D] font-bold'
                    : 'text-[#0F294A]/80 hover:text-[#0F294A]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[19px] h-[3px] bg-[#BE185D]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <Link
            to="/programs"
            className="rounded-lg bg-[#BE185D] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#9D174D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE185D]"
          >
            เลือกโครงการสอบ
          </Link>
        </div>
      </div>

      {/* Compact Mobile Navigation Row */}
      <nav
        aria-label="เมนูหลักบนมือถือ"
        className="flex md:hidden items-center justify-around border-t border-slate-100 bg-slate-50/80 px-2 py-1.5 text-xs font-medium text-slate-600"
      >
        {NAV_LINKS.map((item) => {
          const active = isNavActive(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 transition-colors ${
                active ? 'bg-pink-50 text-[#BE185D] font-bold' : 'text-[#0F294A]/80'
              }`}
            >
              {item.label === 'คลังข้อสอบ 3 โครงการ' ? 'คลังข้อสอบ' : item.label === 'โครงสร้างข้อสอบ 2569' ? 'Blueprint' : item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
