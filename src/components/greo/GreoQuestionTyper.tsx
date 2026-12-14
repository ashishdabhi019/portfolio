import { useEffect, useState } from "react";

interface GreoQuestionTyperProps {
  questions: readonly string[];
  as?: "h2" | "p";
  active?: boolean;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
  className?: string;
}

/**
 * Lightweight, reduced-motion-safe typewriter heading that cycles cleanly through
 * varied Greo questions with zero vertical layout shift.
 */
export const GreoQuestionTyper = ({
  questions,
  as: Tag = "h2",
  active = true,
  typingSpeed = 52,
  deletingSpeed = 26,
  pauseMs = 2200,
  className = "",
}: GreoQuestionTyperProps) => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const reducedMotion =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (!active) {
      setQuestionIndex(0);
      setCharCount(0);
      setIsDeleting(false);
    }
  }, [active]);

  useEffect(() => {
    if (!active || reducedMotion || questions.length === 0) return;

    const current = questions[questionIndex % questions.length] || "";
    let delay = typingSpeed;

    if (!isDeleting && charCount < current.length) {
      delay = typingSpeed;
    } else if (!isDeleting && charCount >= current.length) {
      delay = pauseMs;
    } else if (isDeleting && charCount > 0) {
      delay = deletingSpeed;
    } else {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < current.length) {
        setCharCount((n) => n + 1);
      } else if (!isDeleting && charCount >= current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((n) => Math.max(0, n - 1));
      } else {
        setIsDeleting(false);
        setQuestionIndex((idx) => (idx + 1) % questions.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    active,
    charCount,
    deletingSpeed,
    isDeleting,
    pauseMs,
    questionIndex,
    questions,
    reducedMotion,
    typingSpeed,
  ]);

  if (questions.length === 0) return null;

  const current = questions[questionIndex % questions.length] || "";
  const text = reducedMotion ? questions[0] : current.slice(0, charCount);

  return (
    <Tag className={className} aria-live="off">
      <span>{text || "\u200B"}</span>
      {!reducedMotion && (
        <span className="greo-type-caret" aria-hidden="true">
          |
        </span>
      )}
    </Tag>
  );
};
