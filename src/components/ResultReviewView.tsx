import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, XCircle, MinusCircle, RotateCcw, ArrowLeft, Flag } from 'lucide-react';
import { ExamAttempt, Question } from '../types/exam';
import { getSubjectById, loadSubjectBank, mapQuestionsByIds } from '../data/examBank';
import { formatDuration, formatThaiDate, getAttemptById } from '../utils/storage';
import { InstitutionCrest } from './InstitutionCrest';
import { MathText } from './MathText';

interface ResultReviewViewProps {
  attempts: ExamAttempt[];
}

type ReviewFilter = 'all' | 'wrong' | 'correct' | 'flagged';

export function ResultReviewView({ attempts }: ResultReviewViewProps) {
  const { attemptId = '' } = useParams<{ attemptId: string }>();
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoadingBank, setIsLoadingBank] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [retryToken, setRetryToken] = useState(0);

  const attempt =
    attempts.find((a) => a.id === attemptId) ?? getAttemptById(attemptId);

  useEffect(() => {
    if (!attempt) {
      setQuestions([]);
      setIsLoadingBank(false);
      return;
    }

    let cancelled = false;
    setIsLoadingBank(true);
    setLoadError(false);

    loadSubjectBank(attempt.subjectId)
      .then((bank) => {
        if (cancelled) return;
        setQuestions(mapQuestionsByIds(bank, attempt.questionIds));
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
  }, [attempt, retryToken]);

  if (!attempt) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <p className="text-lg font-bold text-[#0F294A]">ไม่พบข้อมูลผลสอบรหัสนี้</p>
        <p className="text-sm text-slate-600">
          รายการผลสอบอาจถูกลบออกจากเบราว์เซอร์แล้ว หรือลิงก์ไม่ถูกต้อง
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/history"
            className="rounded-lg border border-[#0F294A] bg-white px-4 py-2 text-sm font-semibold text-[#0F294A] hover:bg-slate-50"
          >
            ดูประวัติคะแนนทั้งหมด
          </Link>
          <Link
            to="/programs"
            className="rounded-lg bg-[#BE185D] px-5 py-2 text-sm font-semibold text-white hover:bg-[#9D174D]"
          >
            ไปที่คลังข้อสอบ
          </Link>
        </div>
      </div>
    );
  }

  const subject = getSubjectById(attempt.subjectId);
  const isEnglish = attempt.subjectId.includes('english');
  const choiceLabels = isEnglish ? ['A', 'B', 'C', 'D'] : ['ก', 'ข', 'ค', 'ง'];

  const percentage = attempt.total > 0 ? Math.round((attempt.score / attempt.total) * 100) : 0;
  const passedBenchmark = percentage >= 60;

  const getCorrectDisplayIndex = (q: Question) => {
    const order = attempt.choiceOrders?.[q.id] ?? [0, 1, 2, 3];
    return order.indexOf(q.correctIndex);
  };

  const wrongCount = questions.filter((q) => attempt.answers[q.id] !== getCorrectDisplayIndex(q)).length;
  const correctCount = attempt.score;
  const flaggedCount = questions.filter((q) => attempt.flaggedIds.includes(q.id)).length;

  const filteredQuestions = questions.filter((q) => {
    const userAns = attempt.answers[q.id];
    const isCorrect = userAns === getCorrectDisplayIndex(q);
    if (filter === 'wrong') return !isCorrect;
    if (filter === 'correct') return isCorrect;
    if (filter === 'flagged') return attempt.flaggedIds.includes(q.id);
    return true;
  });

  const topicStats = (subject?.topics ?? [])
    .map((topic) => {
      const topicQs = questions.filter((q) => q.topicId === topic.id);
      if (topicQs.length === 0) return null;
      const right = topicQs.filter((q) => attempt.answers[q.id] === getCorrectDisplayIndex(q)).length;
      const pct = Math.round((right / topicQs.length) * 100);
      return {
        topicId: topic.id,
        title: topic.title,
        standards: topic.standards,
        right,
        total: topicQs.length,
        pct,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const retakeUrl =
    attempt.mode === 'drill' && attempt.topicId
      ? `/exam/${attempt.subjectId}?mode=drill&topic=${attempt.topicId}`
      : `/exam/${attempt.subjectId}?mode=mock&count=${attempt.total === 15 ? '15' : 'full'}`;

  const backProgramUrl = `/${attempt.programId.toLowerCase()}`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to={backProgramUrl}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F294A] hover:text-[#BE185D]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>กลับไปคลังข้อสอบ {attempt.programId}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/history"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F294A] hover:bg-slate-50"
          >
            ดูประวัติคะแนนทั้งหมด
          </Link>
          <Link
            to={retakeUrl}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#BE185D] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#9D174D]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ทำชุดนี้อีกครั้ง</span>
          </Link>
        </div>
      </div>

      {/* Score Summary Card */}
      <section className="rounded-xl border border-slate-200 border-t-4 border-t-[#BE185D] bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-100 pb-6 md:flex-row md:items-center">
          <div className="flex items-start gap-3.5">
            <InstitutionCrest className="h-12 w-12 shrink-0" />
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-bold text-[#BE185D]">{attempt.programId}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-semibold text-[#0F294A] tabular-nums">
                  รหัสวิชา {attempt.subjectCode}
                </span>
                <span aria-hidden="true">·</span>
                <span>{attempt.mode === 'mock' ? 'จำลองสอบทั้งวิชา' : 'ฝึกทำรายหัวข้อย่อย'}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{formatThaiDate(attempt.timestamp)}</span>
              </div>
              <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0F294A]">
                ผลการทดสอบวิชา{attempt.subjectName}
              </h1>
              {attempt.topicTitle && (
                <p className="mt-1 text-sm text-slate-600">หัวข้อ: {attempt.topicTitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-baseline gap-4 shrink-0">
            <div className="text-right">
              <p className="text-xs font-medium text-slate-500">คะแนนที่ได้</p>
              <p className="text-3xl sm:text-4xl font-bold text-[#0F294A] tabular-nums">
                {attempt.score}
                <span className="text-lg font-medium text-slate-400"> / {attempt.total}</span>
              </p>
            </div>
            <div className="h-12 w-px bg-slate-200" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-slate-500">ร้อยละ</p>
              <p
                className={`text-3xl sm:text-4xl font-bold tabular-nums ${
                  passedBenchmark ? 'text-emerald-700' : 'text-[#BE185D]'
                }`}
              >
                {percentage}%
              </p>
            </div>
          </div>
        </div>

        {/* Result Metrics */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div>
            <p className="text-xs text-slate-500">สถานะประเมินผล</p>
            <p
              className={`mt-1 inline-flex items-center gap-1.5 text-sm font-bold ${
                passedBenchmark ? 'text-emerald-700' : 'text-[#BE185D]'
              }`}
            >
              {passedBenchmark ? (
                <>
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>ผ่านเกณฑ์เป้าหมาย (≥ 60%)</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4" aria-hidden="true" />
                  <span>ควรทบทวนเพิ่มเติม (&lt; 60%)</span>
                </>
              )}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">ตอบถูกต้อง</p>
            <p className="mt-1 text-sm font-bold text-emerald-700 tabular-nums">
              {correctCount} ข้อ
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">ตอบผิด / เว้นว่าง</p>
            <p className="mt-1 text-sm font-bold text-red-600 tabular-nums">
              {Math.max(0, attempt.total - correctCount)} ข้อ
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">เวลาที่ใช้ทำข้อสอบ</p>
            <p className="mt-1 font-mono text-sm font-bold text-[#0F294A] tabular-nums">
              {formatDuration(attempt.durationSeconds)} นาที
            </p>
          </div>
        </div>
      </section>

      {/* Topic Breakdown Table */}
      {topicStats.length > 0 && (
        <section className="overflow-hidden rounded-xl border border-slate-200 border-t-4 border-t-[#0F294A] bg-white">
          <div className="border-b border-slate-200 px-6 py-4">
            <h2 className="text-base sm:text-lg font-bold text-[#0F294A]">
              วิเคราะห์คะแนนแยกตามสาระการเรียนรู้
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-6 py-3">สาระการเรียนรู้</th>
                  <th className="px-6 py-3">มาตรฐาน</th>
                  <th className="px-6 py-3 text-right">คะแนน</th>
                  <th className="px-6 py-3 text-right">ความแม่นยำ</th>
                  <th className="px-6 py-3 text-right">ฝึกซ้ำ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {topicStats.map((stat) => (
                  <tr key={stat.topicId}>
                    <td className="px-6 py-3.5 font-bold text-[#0F294A]">{stat.title}</td>
                    <td className="px-6 py-3.5 font-mono text-xs text-slate-500">{stat.standards}</td>
                    <td className="px-6 py-3.5 text-right font-semibold text-slate-800 tabular-nums">
                      {stat.right}/{stat.total}
                    </td>
                    <td
                      className={`px-6 py-3.5 text-right font-bold tabular-nums ${
                        stat.pct >= 60 ? 'text-emerald-700' : 'text-[#BE185D]'
                      }`}
                    >
                      {stat.pct}%
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <Link
                        to={`/exam/${attempt.subjectId}?mode=drill&topic=${stat.topicId}`}
                        className="text-xs font-semibold text-[#BE185D] hover:underline whitespace-nowrap"
                      >
                        ฝึกเฉพาะหัวข้อนี้
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Detailed Solutions Section */}
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-[#0F294A]">เฉลยละเอียดรายข้อ</h2>
            <p className="text-xs text-slate-500">
              แสดงคำตอบที่คุณเลือก คำตอบที่ถูกต้อง และคำอธิบายหลักวิชาการครบทุกข้อ
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 self-start">
            {(
              [
                { id: 'all', label: `ทั้งหมด (${questions.length})` },
                { id: 'wrong', label: `ข้อที่ผิด (${wrongCount})` },
                { id: 'correct', label: `ข้อที่ถูก (${correctCount})` },
                { id: 'flagged', label: `ปักธง (${flaggedCount})` },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0F294A] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#0F294A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {loadError ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-[#0F294A]">
              ไม่สามารถโหลดรายละเอียดคำอธิบายเฉลยได้
            </p>
            <button
              type="button"
              onClick={() => setRetryToken((t) => t + 1)}
              className="rounded-lg bg-[#BE185D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9D174D] cursor-pointer"
            >
              โหลดเฉลยอีกครั้ง
            </button>
          </div>
        ) : isLoadingBank ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center space-y-3">
            <div className="mx-auto h-7 w-7 animate-spin rounded-full border-4 border-pink-100 border-t-[#BE185D]" />
            <p className="text-sm text-slate-600">กำลังโหลดเฉลยละเอียดและสูตรคำนวณ...</p>
          </div>
        ) : filteredQuestions.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
            ไม่มีข้อสอบในตัวกรองที่เลือก
          </div>
        ) : (
          <div className="space-y-6">
            {filteredQuestions.map((q) => {
              const originalIndex = questions.findIndex((item) => item.id === q.id);
              const order = attempt.choiceOrders?.[q.id] ?? [0, 1, 2, 3];
              const correctDisplayIdx = order.indexOf(q.correctIndex);
              const userChoice = attempt.answers[q.id];
              const isUnanswered = userChoice === undefined;
              const isCorrect = userChoice === correctDisplayIdx;
              const isFlagged = attempt.flaggedIds.includes(q.id);
              const topicTitle =
                subject?.topics.find((t) => t.id === q.topicId)?.title ?? '';

              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-bold text-[#0F294A] tabular-nums">
                        ข้อที่ {originalIndex + 1}
                      </span>
                      {topicTitle && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{topicTitle}</span>
                        </>
                      )}
                      {q.sourceTag && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#BE185D]">{q.sourceTag}</span>
                        </>
                      )}
                      {q.examYear && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#0F294A] tabular-nums">
                            {q.examYear}
                          </span>
                        </>
                      )}
                      {isFlagged && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#BE185D]">
                            <Flag className="h-3 w-3" aria-hidden="true" />
                            <span>ปักธงไว้</span>
                          </span>
                        </>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                        isCorrect
                          ? 'text-emerald-700'
                          : isUnanswered
                          ? 'text-amber-700'
                          : 'text-red-600'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>ตอบถูกต้อง</span>
                        </>
                      ) : isUnanswered ? (
                        <>
                          <MinusCircle className="h-4 w-4" aria-hidden="true" />
                          <span>ไม่ได้ตอบ</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          <span>ตอบไม่ถูกต้อง</span>
                        </>
                      )}
                    </span>
                  </div>

                  {q.passage && (
                    <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50/60 p-4 text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                      {q.passageTitle && (
                        <p className="mb-1.5 font-bold text-[#0F294A]">{q.passageTitle}</p>
                      )}
                      <MathText text={q.passage} />
                    </div>
                  )}
                  {q.codeSnippet && (
                    <pre className="mt-4 overflow-x-auto rounded-lg bg-[#0F294A] p-4 font-mono text-xs text-slate-100">
                      <code>{q.codeSnippet}</code>
                    </pre>
                  )}

                  <h3 className="mt-4 whitespace-pre-line text-base font-semibold text-[#0F294A] leading-[1.85]">
                    <MathText text={q.prompt} />
                  </h3>

                  <div className="mt-4 space-y-2">
                    {order.map((origIdx, displayIdx) => {
                      const choiceText = q.choices[origIdx];
                      const isRightChoice = displayIdx === correctDisplayIdx;
                      const isUserSelected = displayIdx === userChoice;

                      let containerStyle = 'border-slate-200 bg-white text-slate-700';
                      if (isRightChoice) {
                        containerStyle = 'border-emerald-300 bg-emerald-50/70 text-emerald-950';
                      } else if (isUserSelected && !isCorrect) {
                        containerStyle = 'border-red-300 bg-red-50/70 text-red-950';
                      }

                      return (
                        <div
                          key={`${q.id}-${displayIdx}`}
                          className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm ${containerStyle}`}
                        >
                          <div className="flex items-start gap-3">
                            <span className="font-bold tabular-nums">{choiceLabels[displayIdx]}.</span>
                            <span className="leading-[1.8]">
                              <MathText text={choiceText} />
                            </span>
                          </div>
                          <div className="shrink-0 text-xs font-semibold">
                            {isRightChoice && (
                              <span className="text-emerald-700">✓ เฉลยที่ถูก</span>
                            )}
                            {isUserSelected && !isRightChoice && (
                              <span className="text-red-700">✕ คำตอบของคุณ</span>
                            )}
                            {isUserSelected && isRightChoice && (
                              <span className="ml-2 text-emerald-700">(คุณเลือกข้อนี้)</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 rounded-lg border border-pink-200/80 bg-pink-50/40 p-4">
                    <p className="text-xs font-bold text-[#BE185D]">คำอธิบายและเฉลยละเอียด</p>
                    <p className="mt-1 whitespace-pre-line text-sm text-slate-800 leading-[1.9]">
                      <MathText text={q.explanation} />
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
