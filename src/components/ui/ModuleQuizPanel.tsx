'use client';

import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Languages,
  Printer,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { MODULE_QUIZZES } from '@/data/curriculum/quizzes';
import { MODULES_BY_ID } from '@/data/modules';
import { getVehicleById } from '@/data/vehicles';
import { usePoloStore } from '@/store/usePoloStore';

export default function ModuleQuizPanel() {
  const activeVehicleId = usePoloStore((s) => s.activeVehicleId);
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const quizScores = usePoloStore((s) => s.quizScores);
  const recordQuizScore = usePoloStore((s) => s.recordQuizScore);
  const setGlossaryOpen = usePoloStore((s) => s.setGlossaryOpen);

  const questions = MODULE_QUIZZES[activeModuleId] ?? [];
  const activeModule = MODULES_BY_ID[activeModuleId];
  const vehicle = getVehicleById(activeVehicleId);

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [learnerName, setLearnerName] = useState('');

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);
  const allAnswered =
    questions.length > 0 && answeredCount === questions.length;
  const passed = allAnswered && correctCount >= Math.ceil(questions.length * 0.66);

  const savedBest = quizScores[activeModuleId];

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (answers[questionId] !== undefined) return;
    const nextAnswers = { ...answers, [questionId]: optionIndex };
    setAnswers(nextAnswers);

    if (Object.keys(nextAnswers).length === questions.length) {
      const finalCorrect = questions.reduce(
        (acc, q) => acc + (nextAnswers[q.id] === q.correctIndex ? 1 : 0),
        0,
      );
      recordQuizScore(activeModuleId, finalCorrect, questions.length);
    }
  };

  const handleReset = () => {
    setAnswers({});
  };

  const handlePrintCertificate = () => {
    const student = learnerName.trim() || 'SpannerLab Uganda Apprentice';
    const today = new Date().toLocaleDateString('en-UG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    const printWin = window.open('', '_blank', 'width=820,height=620');
    if (!printWin) return;
    printWin.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>SpannerLab Uganda UVTAB/DIT Diagnostic Certificate</title>
          <style>
            body { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 36px; background: #f8fafc; color: #0f172a; }
            .card { max-width: 720px; margin: 0 auto; background: #fff; border: 4px double #174e67; border-radius: 16px; padding: 40px; text-align: center; }
            .tag { display: inline-block; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 700; color: #174e67; background: #e0f2fe; padding: 6px 14px; border-radius: 999px; }
            h1 { margin: 18px 0 6px; font-size: 28px; color: #0f172a; }
            .sub { color: #475569; font-size: 14px; margin-bottom: 24px; }
            .name { font-size: 26px; font-weight: 800; color: #174e67; border-bottom: 2px solid #cbd5e1; display: inline-block; padding: 6px 28px; margin: 8px 0 20px; }
            .meta { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; margin: 16px 0; text-align: left; font-size: 13px; line-height: 1.7; }
            .foot { margin-top: 28px; display: flex; justify-content: space-between; font-size: 12px; color: #64748b; }
          </style>
        </head>
        <body>
          <div class="card">
            <div class="tag">SpannerLab · 3D Automotive Academy · UVTAB / DIT Practice</div>
            <h1>Certificate of Diagnostic Competency</h1>
            <div class="sub">Awarded for completing interactive 3D cutaway inspection &amp; Uganda field fault scenarios</div>
            <div class="name">${student.replace(/[<>]/g, '')}</div>
            <div class="meta">
              <div><strong>Vehicle Track:</strong> ${vehicle.year} ${vehicle.make} ${vehicle.model} (${vehicle.code} · ${vehicle.orientation})</div>
              <div><strong>System Module:</strong> ${activeModule.title}</div>
              <div><strong>Diagnostic Score:</strong> ${correctCount} / ${questions.length} (${Math.round((correctCount / questions.length) * 100)}%)</div>
              <div><strong>Date Issued:</strong> ${today}</div>
            </div>
            <div class="foot">
              <span>SpannerLab Uganda Academy · RHD Fleet Curriculum</span>
              <span>Verified Local Assessment Record</span>
            </div>
          </div>
          <script>window.onload = function(){ window.print(); };</script>
        </body>
      </html>
    `);
    printWin.document.close();
  };

  return (
    <div className="space-y-3.5">
      {/* Header Summary */}
      <div className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
            <Award className="h-4 w-4 text-[var(--accent-primary)]" />
            <span>UVTAB / DIT Garage Quiz</span>
          </div>
          <span className="rounded-full bg-[var(--accent-primary-soft)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--accent-primary)]">
            {savedBest
              ? `Best: ${savedBest.score}/${savedBest.total}`
              : `${answeredCount}/${questions.length} Answered`}
          </span>
        </div>
        <p className="mt-1 text-[11px] leading-relaxed text-[var(--ink-muted)]">
          Real Kampala &amp; upcountry diagnostic scenarios for{' '}
          <strong className="text-[var(--ink-primary)]">
            {activeModule.shortTitle}
          </strong>
          . Score 2+ out of {questions.length} to unlock a printable completion
          certificate.
        </p>

        <button
          type="button"
          onClick={() => setGlossaryOpen(true)}
          className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
        >
          <Languages className="h-3.5 w-3.5" />
          <span>Need Luganda / Swahili term? Open Glossary</span>
        </button>
      </div>

      {/* Questions */}
      {questions.map((q, qIdx) => {
        const picked = answers[q.id];
        const isAnswered = picked !== undefined;
        const isCorrect = picked === q.correctIndex;

        return (
          <div
            key={q.id}
            className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[9px] font-bold tracking-wide text-[var(--accent-primary)] uppercase">
                Q{qIdx + 1} · {q.uvtabUnit}
              </span>
              {isAnswered &&
                (isCorrect ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                ))}
            </div>

            <p className="mt-1.5 text-xs font-semibold leading-snug text-[var(--ink-primary)]">
              {q.scenario}
            </p>

            <div className="mt-2.5 space-y-1.5">
              {q.options.map((opt, optIdx) => {
                const isSelected = picked === optIdx;
                const isRightOption = optIdx === q.correctIndex;
                let cls =
                  'border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--ink-primary)]';
                if (isAnswered) {
                  if (isRightOption) {
                    cls =
                      'border-emerald-500/60 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200 font-semibold';
                  } else if (isSelected && !isRightOption) {
                    cls =
                      'border-rose-500/60 bg-rose-500/15 text-rose-900 dark:text-rose-200';
                  } else {
                    cls =
                      'border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-muted)] opacity-70';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleSelect(q.id, optIdx)}
                    className={`flex w-full items-start gap-2 rounded-lg border px-2.5 py-2 text-left text-[11px] leading-snug transition ${
                      isAnswered ? 'cursor-default' : 'cursor-pointer'
                    } ${cls}`}
                  >
                    <span className="mt-0.5 font-mono text-[10px] font-bold opacity-75">
                      {String.fromCharCode(65 + optIdx)}.
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="mt-2.5 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] p-2.5 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                <span className="font-bold text-[var(--ink-primary)]">
                  {isCorrect ? 'Correct! ' : 'Garage Explanation: '}
                </span>
                {q.explanation}
                {q.obdHint && (
                  <div className="mt-1 font-mono text-[10px] font-semibold text-[var(--accent-control)]">
                    OBD / Check: {q.obdHint}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* Score & Printable Completion Badge */}
      {allAnswered && (
        <div
          className={`rounded-xl border p-3.5 ${
            passed
              ? 'border-emerald-500/40 bg-emerald-500/10'
              : 'border-amber-500/40 bg-amber-500/10'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[var(--ink-primary)]">
              {passed
                ? `Passed! ${correctCount}/${questions.length} Correct`
                : `Score: ${correctCount}/${questions.length} — Review & Retry`}
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-2 py-1 text-[11px] font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Retry</span>
            </button>
          </div>

          {passed && (
            <div className="mt-2.5 space-y-2">
              <input
                type="text"
                value={learnerName}
                onChange={(e) => setLearnerName(e.target.value)}
                placeholder="Enter learner / trainee name for certificate..."
                className="w-full rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
              <button
                type="button"
                onClick={handlePrintCertificate}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3 py-2 text-xs font-bold text-white transition hover:opacity-90 cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print UVTAB / DIT Completion Certificate</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
