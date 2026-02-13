import { useEffect, useState } from 'react';

interface QuizQuestion {
  id: string;
  question: string;
  answer: string;
}

const STORAGE_KEY = 'valentine-quiz-questions';

const DEFAULT_QUESTIONS: QuizQuestion[] = [
  { id: '1', question: 'What is your favorite thing about us?', answer: '' },
  { id: '2', question: 'Where did we first meet?', answer: '' },
  { id: '3', question: 'What is our song?', answer: '' },
];

export function useQuizQuestionsStorage() {
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Clear answers on load (quiz starts fresh each time)
        return parsed.map((q: QuizQuestion) => ({ ...q, answer: '' }));
      }
    } catch (error) {
      console.error('Failed to load quiz questions from storage:', error);
    }
    return DEFAULT_QUESTIONS;
  });

  useEffect(() => {
    try {
      // Save questions structure (without answers) to preserve custom questions
      const questionsToStore = questions.map(q => ({ ...q, answer: '' }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(questionsToStore));
    } catch (error) {
      console.error('Failed to save quiz questions to storage:', error);
    }
  }, [questions]);

  return { questions, setQuestions };
}
