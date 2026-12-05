import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Flag,
  Clock,
  CheckCircle2,
  AlertCircle,
  Grid,
  Shuffle,
} from 'lucide-react';
import {
  buildShuffledChoiceOrders,
  getSubjectById,
  loadSubjectBank,
  selectQuestionsForSessionFromBank,
} from '../data/examBank';
import { ExamAttempt, ExamMode, Question } from '../types/exam';
import { getRecentDrawnIds, recordRecentDrawnIds } from '../utils/seenStorage';
import { formatDuration } from '../utils/storage';
import { InstitutionCrest } from './InstitutionCrest';
import { MathText } from './MathText';

interface ExamWorkspaceProps {
  seenIds: ReadonlySet<string>;
  onMarkSeen: (questionIds: readonly string[]) => void;
  onRecordAttempt: (attempt: ExamAttempt) => void;
}

export function ExamWorkspace({
  seenIds,
  onMarkSeen,
  onRecordAttempt,
}: ExamWorkspaceProps) {
  const { subjectId = '' } = useParams<{ subjectId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const rawMode = searchParams.get('mode');
  const mode: ExamMode = rawMode === 'drill' ? 'drill' : 'mock';
  const topicId = searchParams.get('topic') ?? undefined;
  const countOption: 'full' | '15' = searchParams.get('count') === '15' ? '15' : 'full';

  const subject = getSubjectById(subjectId);
  const topic = subject?.topics.find((t) => t.id === topicId);

  const [sessionNonce, setSessionNonce] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [choiceOrders, setChoiceOrders] = useState<
    Record<string, [number, number, number, number]>
  >({});
  const [isLoadingBank, setIsLoadingBank] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const sessionKey = `${subjectId}-${mode}-${topicId ?? 'all'}-${countOption}-${sessionNonce}`;
  const [loadedSessionKey, setLoadedSessionKey] = useState('');

  const seenIdsRef = useRef(seenIds);
  seenIdsRef.current = seenIds;

  useEffect(() => {
    if (!subject) {
      setQuestions([]);
      setChoiceOrders({});
      setIsLoadingBank(false);
      setLoadError(false);
      return;
    }

    let cancelled = false;
    setIsLoadingBank(true);
    setLoadError(false);

    loadSubjectBank(subject.id)
      .then((bank) => {
        if (cancelled) return;
        const recent = getRecentDrawnIds(subject.id);
        const drawn = selectQuestionsForSessionFromBank(
          bank,
          subject.id,
          mode,
          topicId,
          countOption,
          seenIdsRef.current,
          recent
        );
        const orders = buildShuffledChoiceOrders(drawn);
        recordRecentDrawnIds(
          subject.id,
          drawn.map((q) => q.id)
        );
        setQuestions(drawn);
        setChoiceOrders(orders);
        setLoadedSessionKey(sessionKey);
        setIsLoadingBank(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadError(true);
        setIsLoadingBank(false);
      });

    return () => {
      cancelled = true;
    };
  }, [subject, mode, topicId, countOption, sessionNonce, sessionKey]);

  const totalSecondsLimit = useMemo(() => {
    if (!subject) return 60 * 60;
    if (countOption === '15') return 20 * 60;
    return subject.officialMinutes * 60;
  }, [subject, countOption]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [showReshuffleConfirm, setShowReshuffleConfirm] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);

  const hasSubmittedRef = useRef(false);
  const latestAnswersRef = useRef(answers);
  const latestFlaggedRef = useRef(flaggedIds);

  useEffect(() => {
    setCurrentIndex(0);
    setAnswers({});
    setFlaggedIds([]);
    setElapsedSeconds(0);
    setShowSubmitConfirm(false);
    setShowExitConfirm(false);
    setShowReshuffleConfirm(false);
    setShowMobileNav(false);
    hasSubmittedRef.current = false;
  }, [sessionKey]);

  useEffect(() => {
    latestAnswersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    latestFlaggedRef.current = flaggedIds;
  }, [flaggedIds]);

  const submitAttempt = (
    finalAnswers: Record<string, number>,
    finalFlagged: string[],
    durationSeconds: number
  ) => {
    if (!subject || questions.length === 0 || hasSubmittedRef.current) return;
    hasSubmittedRef.current = true;

    const score = questions.reduce((acc, q) => {
      const order = choiceOrders[q.id] ?? [0, 1, 2, 3];
      const correctDisplayIdx = order.indexOf(q.correctIndex);
      return acc + (finalAnswers[q.id] === correctDisplayIdx ? 1 : 0);
    }, 0);

    onMarkSeen(questions.map((q) => q.id));

    const attempt: ExamAttempt = {
      id: `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: Date.now(),
      programId: subject.programId,
      subjectId: subject.id,
      subjectCode: subject.code,
      subjectName: subject.name,
      mode,
      topicId: topic?.id,
      topicTitle: topic?.title,
      questionIds: questions.map((q) => q.id),
      choiceOrders,
      answers: finalAnswers,
      flaggedIds: finalFlagged,
      score,
      total: questions.length,
      durationSeconds,
    };

    onRecordAttempt(attempt);
    navigate(`/result/${attempt.id}`, { replace: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isSessionReady =
    Boolean(subject) && !isLoadingBank && !loadError && loadedSessionKey === sessionKey;

  useEffect(() => {
    if (!isSessionReady || questions.length === 0) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isSessionReady, questions.length, sessionKey]);

  useEffect(() => {
    if (
      mode === 'mock' &&
      elapsedSeconds >= totalSecondsLimit &&
      !hasSubmittedRef.current &&
      isSessionReady &&
      questions.length > 0
    ) {
      submitAttempt(latestAnswersRef.current, latestFlaggedRef.current, totalSecondsLimit);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, elapsedSeconds, totalSecondsLimit, isSessionReady, questions.length]);

  if (!subject) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <p className="text-lg font-bold text-[#0F294A]">ไม่พบชุดข้อสอบที่ระบุ</p>
        <p className="text-sm text-slate-600">
          กรุณาเลือกโครงการและหัวข้อข้อสอบใหม่อีกครั้งจากหน้าคลังข้อสอบ
        </p>
        <Link
          to="/programs"
          className="inline-block rounded-lg bg-[#BE185D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9D174D]"
        >
          กลับไปเลือกโครงการสอบ
        </Link>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <p className="text-lg font-bold text-[#0F294A]">ไม่สามารถโหลดคลังข้อสอบวิชานี้ได้</p>
        <p className="text-sm text-slate-600">
          กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ตแล้วลองใหม่อีกครั้ง
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setSessionNonce((n) => n + 1)}
            className="rounded-lg bg-[#BE185D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9D174D] cursor-pointer"
          >
            ลองโหลดใหม่อีกครั้ง
          </button>
          <Link
            to={`/${subject.programId.toLowerCase()}`}
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F294A] hover:bg-slate-50"
          >
            กลับหน้าคลังข้อสอบ
          </Link>
        </div>
      </div>
    );
  }

  if (isLoadingBank || loadedSessionKey !== sessionKey) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-pink-100 border-t-[#BE185D]" />
        <p className="text-base font-bold text-[#0F294A]">
          กำลังคัดเลือกข้อสอบวิชา{subject.name} และสลับลำดับตัวเลือก...
        </p>
        <p className="text-xs text-slate-500">
          ระบบกำลังจัดชุดข้อสอบใหม่ที่ไม่ซ้ำกับข้อที่เคยทำแล้ว
        </p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <p className="text-lg font-bold text-[#0F294A]">ไม่พบข้อสอบในหัวข้อที่เลือก</p>
        <p className="text-sm text-slate-600">
          กรุณาเลือกโครงการและหัวข้อข้อสอบใหม่อีกครั้งจากหน้าคลังข้อสอบ
        </p>
        <Link
          to={`/${subject.programId.toLowerCase()}`}
          className="inline-block rounded-lg bg-[#BE185D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9D174D]"
        >
          กลับหน้าคลังข้อสอบ
        </Link>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const isEnglishSubject = subject.id.includes('english');
  const choiceLabels = isEnglishSubject ? ['A', 'B', 'C', 'D'] : ['ก', 'ข', 'ค', 'ง'];

  const remainingSeconds = Math.max(0, totalSecondsLimit - elapsedSeconds);
  const isLowTime = mode === 'mock' && remainingSeconds <= 180;
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = questions.length - answeredCount;

  const selectChoice = (choiceIdx: number) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: choiceIdx,
    }));
    onMarkSeen([currentQuestion.id]);
  };

  const toggleFlag = () => {
    if (!currentQuestion) return;
    setFlaggedIds((prev) =>
      prev.includes(currentQuestion.id)
        ? prev.filter((id) => id !== currentQuestion.id)
        : [...prev, currentQuestion.id]
    );
  };

  const currentTopicTitle =
    topic?.title ??
    subject.topics.find((t) => t.id === currentQuestion?.topicId)?.title ??
    subject.name;

  const isCurrentFlagged = flaggedIds.includes(currentQuestion.id);
  const selectedChoice = answers[currentQuestion.id];
  const currentChoiceOrder = choiceOrders[currentQuestion.id] ?? [0, 1, 2, 3];
  const backProgramRoute = `/${subject.programId.toLowerCase()}`;

  const handleRequestReshuffle = () => {
    if (answeredCount > 0 || flaggedIds.length > 0) {
      setShowReshuffleConfirm(true);
    } else {
      setSessionNonce((n) => n + 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Slim Official Exam Bar */}
      <div className="border-b-2 border-[#BE185D] bg-[#0F294A] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <InstitutionCrest withFrame className="h-9 w-9 shrink-0" />
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-pink-200">
                <span className="font-bold text-white">{subject.programId}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">รหัสวิชา {subject.code}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {mode === 'mock'
                    ? countOption === '15'
                      ? 'จำลองสอบชุดซ้อมด่วน (15 ข้อ)'
                      : `จำลองสอบชุดเต็ม (${questions.length} ข้อ)`
                    : 'ฝึกทำรายหัวข้อย่อย (ไม่จับเวลา)'}
                </span>
              </div>
              <h1 className="mt-0.5 text-base sm:text-lg font-bold text-white">
                วิชา{subject.name}
                {topic ? ` — ${topic.title}` : ''}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowMobileNav((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white lg:hidden cursor-pointer"
            >
              <Grid className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">
                ข้อ {currentIndex + 1}/{questions.length}
              </span>
            </button>

            <button
              type="button"
              onClick={handleRequestReshuffle}
              className="inline-flex items-center gap-1.5 rounded-lg border border-pink-300/40 bg-[#BE185D]/90 px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#BE185D] transition-colors cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>สุ่มลำดับข้อใหม่</span>
            </button>

            <button
              type="button"
              onClick={() => setShowExitConfirm(true)}
              className="rounded-lg border border-white/30 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              ออกจากการสอบ
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Collapsible Mobile Navigator */}
        {showMobileNav && (
          <div className="mb-5 rounded-xl border border-slate-200 bg-white p-4 lg:hidden">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0F294A] mb-3">
              <span>ผังกระดาษคำตอบ</span>
              <span className="tabular-nums">
                ทำแล้ว {answeredCount}/{questions.length} ข้อ
              </span>
            </div>
            <div className="grid max-h-60 grid-cols-6 gap-2 overflow-y-auto p-1 sm:grid-cols-10">
              {questions.map((q, idx) => {
                const isCurr = idx === currentIndex;
                const isAns = answers[q.id] !== undefined;
                const isFlg = flaggedIds.includes(q.id);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowMobileNav(false);
                    }}
                    className={`relative flex h-9 items-center justify-center rounded-md border text-xs font-semibold tabular-nums cursor-pointer ${
                      isCurr
                        ? 'border-[#0F294A] bg-[#0F294A] text-white'
                        : isAns
                        ? 'border-pink-300 bg-pink-50 text-[#9D174D]'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    {idx + 1}
                    {isFlg && (
                      <span
                        aria-hidden="true"
                        className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#BE185D] ring-2 ring-white"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Two-Zone Exam Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Zone: Question Stage */}
          <div className="rounded-xl border border-slate-200 border-t-4 border-t-[#0F294A] bg-white p-6 sm:p-8 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-bold text-[#BE185D] tabular-nums">
                  ข้อที่ {currentIndex + 1} จาก {questions.length}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#0F294A]">{currentTopicTitle}</span>
                <span aria-hidden="true">·</span>
                <span>ระดับ: {currentQuestion.difficulty}</span>
                {currentQuestion.sourceTag && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#BE185D]">{currentQuestion.sourceTag}</span>
                  </>
                )}
                {currentQuestion.examYear && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#0F294A] tabular-nums">
                      {currentQuestion.examYear}
                    </span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={toggleFlag}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  isCurrentFlagged
                    ? 'border-[#BE185D] bg-pink-50 text-[#BE185D]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isCurrentFlagged ? 'ปักธงทบทวนแล้ว' : 'ปักธงทบทวน'}</span>
              </button>
            </div>

            {currentQuestion.passage && (
              <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                {currentQuestion.passageTitle && (
                  <p className="mb-2 text-xs font-bold text-[#0F294A]">
                    {currentQuestion.passageTitle}
                  </p>
                )}
                <p className="whitespace-pre-line text-sm text-slate-800 leading-relaxed max-w-[70ch]">
                  <MathText text={currentQuestion.passage} />
                </p>
              </div>
            )}

            {currentQuestion.codeSnippet && (
              <pre className="mt-5 overflow-x-auto rounded-lg bg-[#0F294A] p-4 font-mono text-xs sm:text-sm text-slate-100 leading-relaxed">
                <code>{currentQuestion.codeSnippet}</code>
              </pre>
            )}

            <h2 className="mt-5 whitespace-pre-line text-base sm:text-lg font-semibold text-[#0F294A] leading-[1.85]">
              <MathText text={currentQuestion.prompt} />
            </h2>

            <div
              className="mt-6 space-y-3"
              role="radiogroup"
              aria-label={`ตัวเลือกข้อที่ ${currentIndex + 1}`}
            >
              {currentChoiceOrder.map((origIdx, displayIdx) => {
                const choiceText = currentQuestion.choices[origIdx];
                const isSelected = selectedChoice === displayIdx;
                return (
                  <button
                    key={`${currentQuestion.id}-${displayIdx}`}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => selectChoice(displayIdx)}
                    className={`flex w-full items-start gap-3.5 rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#BE185D] bg-pink-50/70 text-[#0F294A]'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs font-bold ${
                        isSelected
                          ? 'border-[#BE185D] bg-[#BE185D] text-white'
                          : 'border-slate-300 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {choiceLabels[displayIdx]}
                    </span>
                    <span className="pt-0.5 text-sm sm:text-base leading-[1.8]">
                      <MathText text={choiceText} />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 border-t border-slate-100 pt-5">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>ข้อก่อนหน้า</span>
              </button>

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F294A] px-5 py-2 text-sm font-semibold text-white hover:bg-[#091A31] transition-colors cursor-pointer"
                >
                  <span>ข้อถัดไป</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#BE185D] px-5 py-2 text-sm font-semibold text-white hover:bg-[#9D174D] transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>ส่งข้อสอบและดูเฉลย</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Zone: Timer & Answer Grid */}
          <aside className="space-y-5 lg:col-span-4 lg:sticky lg:top-6">
            <div className="rounded-xl border border-slate-200 border-t-4 border-t-[#BE185D] bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Clock className="h-4 w-4 text-[#BE185D]" aria-hidden="true" />
                  <span>{mode === 'mock' ? 'เวลาที่เหลือ' : 'เวลาที่ใช้ฝึกทำ'}</span>
                </span>
                {isLowTime && (
                  <span className="text-xs font-bold text-red-600">ใกล้หมดเวลา</span>
                )}
              </div>
              <p
                className={`mt-2 font-mono text-3xl font-bold tabular-nums ${
                  isLowTime ? 'text-red-600' : 'text-[#0F294A]'
                }`}
              >
                {formatDuration(mode === 'mock' ? remainingSeconds : elapsedSeconds)}
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-600 tabular-nums">
                <span>ตอบแล้ว {answeredCount} ข้อ</span>
                <span>คงเหลือ {unansweredCount} ข้อ</span>
                <span>ปักธง {flaggedIds.length} ข้อ</span>
              </div>
            </div>

            <div className="hidden lg:block rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-xs font-bold text-[#0F294A]">
                ผังกระดาษคำตอบ ({questions.length} ข้อ)
              </h3>
              <div className="mt-3 grid max-h-[340px] grid-cols-5 gap-2 overflow-y-auto p-1">
                {questions.map((q, idx) => {
                  const isCurr = idx === currentIndex;
                  const isAns = answers[q.id] !== undefined;
                  const isFlg = flaggedIds.includes(q.id);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      aria-label={`ไปยังข้อที่ ${idx + 1}${isAns ? ' ตอบแล้ว' : ''}${isFlg ? ' ปักธง' : ''}`}
                      onClick={() => setCurrentIndex(idx)}
                      className={`relative flex h-9 items-center justify-center rounded-md border text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                        isCurr
                          ? 'border-[#0F294A] bg-[#0F294A] text-white'
                          : isAns
                          ? 'border-pink-300 bg-pink-50 text-[#9D174D] hover:bg-pink-100/80'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {idx + 1}
                      {isFlg && (
                        <span
                          aria-hidden="true"
                          className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#BE185D] ring-2 ring-white"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#0F294A]" /> ข้อปัจจุบัน
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm border border-pink-300 bg-pink-50" /> ตอบแล้ว
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#BE185D]" /> ปักธงทบทวน
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowSubmitConfirm(true)}
              className="w-full rounded-xl bg-[#BE185D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#9D174D] transition-colors cursor-pointer"
            >
              ส่งข้อสอบและตรวจคะแนนทันที
            </button>
          </aside>
        </div>
      </div>

      {/* Inline Submit Confirmation Modal */}
      {showSubmitConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#BE185D]" aria-hidden="true" />
              <div>
                <h2 id="submit-dialog-title" className="text-lg font-bold text-[#0F294A]">
                  ยืนยันการส่งข้อสอบ?
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  คุณทำข้อสอบไปแล้ว{' '}
                  <strong className="text-[#0F294A] tabular-nums">
                    {answeredCount} จาก {questions.length} ข้อ
                  </strong>
                  {unansweredCount > 0 && (
                    <span>
                      {' '}
                      (ยังมีข้อที่เว้นว่างอีก{' '}
                      <strong className="text-[#BE185D] tabular-nums">{unansweredCount} ข้อ</strong>)
                    </span>
                  )}
                  {flaggedIds.length > 0 && (
                    <span>
                      {' '}
                      และปักธงทบทวนไว้{' '}
                      <strong className="text-[#BE185D] tabular-nums">{flaggedIds.length} ข้อ</strong>
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowSubmitConfirm(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                กลับไปทบทวน
              </button>
              <button
                type="button"
                onClick={() =>
                  submitAttempt(latestAnswersRef.current, latestFlaggedRef.current, elapsedSeconds)
                }
                className="rounded-lg bg-[#BE185D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#9D174D] cursor-pointer"
              >
                ยืนยันส่งข้อสอบ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Inline Exit Confirmation Modal */}
      {showExitConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <h2 id="exit-dialog-title" className="text-lg font-bold text-[#0F294A]">
              ออกจากห้องสอบกลางคัน?
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              คำตอบในรอบนี้จะยังไม่ถูกบันทึกคะแนน หากต้องการตรวจคะแนนและดูเฉลยละเอียด กรุณากดส่งข้อสอบแทน
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                ทำข้อสอบต่อ
              </button>
              <button
                type="button"
                onClick={() => navigate(backProgramRoute)}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 cursor-pointer"
              >
                ออกจากห้องสอบ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Inline Reshuffle Confirmation Modal */}
      {showReshuffleConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reshuffle-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <h2 id="reshuffle-dialog-title" className="text-lg font-bold text-[#0F294A]">
              สุ่มชุดข้อสอบและลำดับข้อใหม่?
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              ระบบจะสุ่มคัดเลือกข้อสอบชุดใหม่ สลับลำดับข้อและตัวเลือกทั้งหมด พร้อมเริ่มจับเวลาใหม่ (คำตอบที่เลือกไว้ในรอบนี้จะถูกรีเซ็ต)
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowReshuffleConfirm(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowReshuffleConfirm(false);
                  setSessionNonce((n) => n + 1);
                }}
                className="rounded-lg bg-[#BE185D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#9D174D] cursor-pointer"
              >
                ยืนยันสุ่มข้อใหม่
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
