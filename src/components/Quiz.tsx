import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { siteContent } from "../config/siteContent";
import { animationConfig } from "../config/animationConfig";
import { artAssets, type ArtAssetKey } from "../config/assets";
import { SectionHeading } from "./SectionHeading";
import { ArtworkPlate } from "./ArtworkPlate";
import "./quiz.css";

type Phase = "asking" | "answered" | "results";

/**
 * SECTION 07 — CONFIRMED FACTS QUIZ
 *
 * Ten questions verified against Rockstar's announcements, character dossiers,
 * and cover artwork. Validates by option id and awards a collected Leonida
 * postcard alongside the final rank.
 */
export function Quiz() {
  const c = siteContent.quiz;
  const questions = c.questions;
  const total = questions.length;

  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("asking");
  const [picked, setPicked] = useState<string | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [announce, setAnnounce] = useState("");

  const question = questions[index];
  const score = answers.filter(Boolean).length;
  const isLast = index === total - 1;
  const isCorrect = picked !== null && picked === question.correctOptionId;
  const answered = phase === "answered";

  const rank = useMemo(() => {
    return c.ranks.find((r) => score >= r.min && score <= r.max) ?? c.ranks[0];
  }, [score, c.ranks]);

  const pick = useCallback(
    (optionId: string) => {
      if (phase !== "asking") return;
      const correct = optionId === question.correctOptionId;
      setPicked(optionId);
      setPhase("answered");
      setAnswers((prev) => [...prev, correct]);
      setAnnounce(
        correct
          ? `${c.correctLabel}. ${question.explanation}`
          : `${c.wrongLabel}. ${c.correctAnswerLabel}: ${
              question.options.find((o) => o.id === question.correctOptionId)?.text ?? ""
            }. ${question.explanation}`,
      );
    },
    [phase, question, c],
  );

  const next = useCallback(() => {
    if (phase !== "answered") return;
    if (isLast) {
      setPhase("results");
      setAnnounce(`${c.resultKicker}: ${rank.label}`);
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
    setPhase("asking");
    setAnnounce("");
  }, [phase, isLast, rank.label, c.resultKicker]);

  const restart = useCallback(() => {
    setIndex(0);
    setPicked(null);
    setPhase("asking");
    setAnswers([]);
    setAnnounce("");
  }, []);

  const progress = phase === "results" ? 1 : index / total;

  return (
    <section className="section quiz" id="quiz" aria-labelledby="quiz-title">
      <div className="wrap">
        <SectionHeading
          id="quiz-title"
          index={c.index}
          kicker={c.kicker}
          headingLines={c.headingLines}
          aside={<p>{c.lead}</p>}
        />

        <div className="quiz__shell">
          <div className="quiz__meta">
            <span className="quiz__counter mono">
              {phase === "results" ? (
                <>
                  {c.scoreLabel} {score}/{total}
                </>
              ) : (
                <>
                  {c.questionLabel} {String(index + 1).padStart(2, "0")} {c.ofLabel}{" "}
                  {String(total).padStart(2, "0")}
                </>
              )}
            </span>
            <span className="quiz__score mono">
              {c.scoreLabel} <b>{score}</b>
            </span>
          </div>

          <div
            className="quiz__progress"
            role="progressbar"
            aria-label={c.progressLabel}
            aria-valuenow={Math.round(progress * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <span
              className="quiz__progress-fill"
              style={{ transform: `scaleX(${progress})` }}
            />
            {questions.map((q, i) => (
              <span
                key={q.id}
                className={`quiz__progress-node${
                  i < answers.length ? (answers[i] ? " is-correct" : " is-wrong") : ""
                }${i === index && phase !== "results" ? " is-current" : ""}`}
                style={{ left: `${((i + 0.5) / total) * 100}%` }}
                aria-hidden="true"
              />
            ))}
          </div>

          {phase === "results" ? (
            <Results
              score={score}
              total={total}
              rankLabel={rank.label}
              rankLine={rank.line}
              postcardKey={rank.postcardKey}
              onRestart={restart}
            />
          ) : (
            <div className="quiz__stage">
              <div className="quiz__q" key={question.id}>
                <h3 className="quiz__question">{question.question}</h3>

                <ul className="quiz__options">
                  {question.options.map((opt, i) => {
                    const isPick = picked === opt.id;
                    const isRight = opt.id === question.correctOptionId;
                    let state = "";
                    if (answered) {
                      if (isRight) state = " is-correct";
                      else if (isPick) state = " is-wrong";
                      else state = " is-muted";
                    }
                    return (
                      <li key={opt.id}>
                        <button
                          type="button"
                          className={`quiz__option${state}${isPick ? " is-picked" : ""}`}
                          onClick={() => pick(opt.id)}
                          disabled={answered}
                          aria-pressed={isPick}
                        >
                          <span className="quiz__option-key" aria-hidden="true">
                            {String.fromCharCode(65 + i)}
                          </span>
                          <span className="quiz__option-text">{opt.text}</span>
                          <span className="quiz__option-mark" aria-hidden="true">
                            {answered && isRight ? "✓" : answered && isPick ? "✕" : ""}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div
                className={`quiz__feedback${answered ? " is-open" : ""}${
                  answered && isCorrect ? " is-correct" : ""
                }`}
                aria-hidden={!answered}
              >
                {answered ? (
                  <>
                    <div className="quiz__feedback-head">
                      <span className={`quiz__verdict${isCorrect ? " is-correct" : ""}`}>
                        {isCorrect ? c.correctLabel : c.wrongLabel}
                      </span>
                      {!isCorrect ? (
                        <span className="quiz__answer-key mono">
                          {c.correctAnswerLabel}:{" "}
                          {question.options.find((o) => o.id === question.correctOptionId)?.text}
                        </span>
                      ) : null}
                    </div>
                    <p className="quiz__explanation">
                      <span className="quiz__explanation-tag mono">{c.explanationLabel}</span>
                      {question.explanation}
                    </p>
                  </>
                ) : null}
              </div>

              <div className="quiz__actions">
                <button
                  type="button"
                  className="btn quiz__next"
                  onClick={next}
                  disabled={!answered}
                >
                  <span className="btn__label">
                    {isLast ? c.seeResultsLabel : c.nextLabel}
                  </span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          )}

          <p className="visually-hidden" aria-live="polite">
            {announce}
          </p>
        </div>
      </div>
    </section>
  );
}

function Results({
  score,
  total,
  rankLabel,
  rankLine,
  postcardKey,
  onRestart,
}: {
  score: number;
  total: number;
  rankLabel: string;
  rankLine: string;
  postcardKey: ArtAssetKey;
  onRestart: () => void;
}) {
  const c = siteContent.quiz;
  const primaryRef = useRef<HTMLButtonElement | null>(null);
  const postcard = artAssets[postcardKey];

  useEffect(() => {
    primaryRef.current?.focus();
  }, []);

  const digits = String(score).padStart(2, "0").split("");

  return (
    <div className="quiz__results">
      <div className="quiz__results-grid">
        <div className="quiz__results-copy">
          <div className="quiz__results-head">
            <span className="quiz__results-kicker mono">{c.resultKicker}</span>
            <span className="quiz__results-fraction mono num">
              {score} / {total}
            </span>
          </div>

          <h3 className="display display--xl quiz__rank">{rankLabel}</h3>

          <div className="quiz__score-reveal" aria-hidden="true">
            {digits.map((d, i) => (
              <span
                key={i}
                className="quiz__score-digit numeric"
                style={{ animationDelay: `${i * animationConfig.quiz.scoreStagger}s` }}
              >
                {d}
              </span>
            ))}
            <span className="quiz__score-of mono">/ {String(total).padStart(2, "0")}</span>
          </div>

          <p className="quiz__rank-line">{rankLine}</p>
          <p className="quiz__result-note">{c.resultBody}</p>

          <div className="quiz__results-actions">
            <button type="button" className="btn" onClick={onRestart} ref={primaryRef}>
              <span className="btn__label">{c.playAgainLabel}</span>
              <span aria-hidden="true">↻</span>
            </button>
          </div>
        </div>

        <div className="quiz__results-postcard">
          <span className="mono quiz__postcard-tag">COLLECTED POSTCARD</span>
          <ArtworkPlate
            asset={postcard}
            variant="stamp"
            caption={postcard.caption}
            showCredit
          />
        </div>
      </div>
    </div>
  );
}
