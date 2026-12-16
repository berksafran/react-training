import { useCallback, useMemo } from 'react';
import type { Quiz } from '@quizzes/types';
import { Code } from '../components/Code';
import { navigate } from '../deck/route';
import { Stage } from '../deck/Stage';
import { useDeckKeys } from '../deck/useDeckKeys';

const LETTERS = ['A', 'B', 'C', 'D'];

/**
 * Display-only quiz for the projector. Each question has two steps:
 * 0 = question and options, 1 = correct answer and explanation.
 */
export function QuizScreen({ quiz, slide, step }: { quiz: Quiz; slide: number; step: number }) {
  const index = Math.min(slide, quiz.questions.length - 1);
  const question = quiz.questions[index];
  const revealed = step >= 1;
  const countable = useMemo(() => ({ slides: quiz.questions.map(() => ({ steps: 2 })) }), [quiz]);

  const go = useCallback(
    (position: { slide: number; step: number }) => navigate({ view: 'quiz', deck: quiz.id, ...position }),
    [quiz.id],
  );
  useDeckKeys({ deckId: `quiz-${quiz.id}`, deck: countable, slide: index, step, go });

  if (!question) return null;

  return (
    <main className="audience">
      <Stage>
        <div className={`quiz${question.code ? ' has-code' : ''}${revealed ? ' is-revealed' : ''}`}>
          <header className="chrome">
            <span className="chrome-block">{quiz.title}</span>
            <span className="quiz-count">
              Soru {index + 1} / {quiz.questions.length}
            </span>
          </header>
          <h2 className="quiz-prompt">{question.prompt}</h2>
          <div className="quiz-body">
            {question.code && <Code code={question.code} lang={question.lang ?? 'js'} size="md" />}
            <ol className="quiz-options">
              {question.options.map((option, i) => {
                const state = revealed ? (i === question.answer ? ' is-correct' : ' is-wrong') : '';
                return (
                  <li key={option} className={`quiz-option${state}`}>
                    <span className="quiz-letter">{LETTERS[i]}</span>
                    <span>{option}</span>
                  </li>
                );
              })}
            </ol>
          </div>
          <p className={`quiz-explanation${revealed ? '' : ' is-hidden'}`}>{question.explanation}</p>
          <footer className="progress">
            <div className="progress-track">
              {quiz.questions.map((q, i) => (
                <div key={q.id} className={`progress-seg${i === index ? ' is-current' : ''}`} style={{ flexGrow: 1 }}>
                  <div className="progress-fill" style={{ width: i < index || (i === index && revealed) ? '100%' : '0%' }} />
                </div>
              ))}
            </div>
          </footer>
        </div>
      </Stage>
    </main>
  );
}
