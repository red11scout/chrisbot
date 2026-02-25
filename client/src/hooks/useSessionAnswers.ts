import { useState, useCallback } from "react";

export type Answers = Record<string, any>;

export function useSessionAnswers(sessionId: string) {
  const storageKey = `chrisbot_answers_${sessionId}`;

  const [answers, setAnswersState] = useState<Answers>(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  const setAnswer = useCallback(
    (questionId: string, value: any) => {
      setAnswersState((prev) => {
        const next = { ...prev, [questionId]: value };
        localStorage.setItem(storageKey, JSON.stringify(next));
        return next;
      });
    },
    [storageKey]
  );

  const setAnswers = useCallback(
    (newAnswers: Answers) => {
      setAnswersState(newAnswers);
      localStorage.setItem(storageKey, JSON.stringify(newAnswers));
    },
    [storageKey]
  );

  const acceptSmartDefault = useCallback(
    (questionId: string, defaultValue: any) => {
      setAnswer(questionId, defaultValue);
    },
    [setAnswer]
  );

  return { answers, setAnswer, setAnswers, acceptSmartDefault };
}
