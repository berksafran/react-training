import { day1Quiz } from '@quizzes/day-1';
import { day2Quiz } from '@quizzes/day-2';
import { day3Quiz } from '@quizzes/day-3';
import { day4Quiz } from '@quizzes/day-4';
import { day5Quiz } from '@quizzes/day-5';
import { finalQuiz } from '@quizzes/final';
import type { Quiz } from '@quizzes/types';
import { Deck } from './deck/Deck';
import { Presenter } from './deck/Presenter';
import { parseHash, useHash } from './deck/route';
import type { DeckDefinition } from './deck/types';
import { day1 } from './days/day-1';
import { day2 } from './days/day-2';
import { day3 } from './days/day-3';
import { day4 } from './days/day-4';
import { day5 } from './days/day-5';
import { QuizScreen } from './quiz/QuizScreen';

const DECKS: Record<string, DeckDefinition> = {
  [day1.id]: day1,
  [day2.id]: day2,
  [day3.id]: day3,
  [day4.id]: day4,
  [day5.id]: day5,
};
const QUIZZES: Record<string, Quiz> = {
  [day1Quiz.id]: day1Quiz,
  [day2Quiz.id]: day2Quiz,
  [day3Quiz.id]: day3Quiz,
  [day4Quiz.id]: day4Quiz,
  [day5Quiz.id]: day5Quiz,
  [finalQuiz.id]: finalQuiz,
};

export function App() {
  const route = parseHash(useHash());
  // Each day has its own colour (see deck.css); the wrapper sets it for everything inside.
  const day = route.view === 'home' ? undefined : route.deck;
  return (
    <div className="day-scope" data-day={day}>
      <Screen route={route} />
    </div>
  );
}

function Screen({ route }: { route: ReturnType<typeof parseHash> }) {
  if (route.view === 'deck' || route.view === 'presenter') {
    const deck = DECKS[route.deck];
    if (!deck) return <NotFound what={`"${route.deck}" adlı sunum`} />;
    return route.view === 'deck' ? (
      <Deck deck={deck} slide={route.slide} step={route.step} />
    ) : (
      <Presenter deck={deck} slide={route.slide} step={route.step} />
    );
  }

  if (route.view === 'quiz') {
    const quiz = QUIZZES[route.deck];
    if (!quiz) return <NotFound what={`"${route.deck}" adlı quiz`} />;
    return <QuizScreen quiz={quiz} slide={route.slide} step={route.step} />;
  }

  return <Home />;
}

function Home() {
  return (
    <main className="home">
      <h1>Kurumsal React Eğitimi</h1>
      <p className="home-sub">Sunum ve gün sonu quiz ekranları</p>
      <ul className="home-list">
        {Object.values(DECKS).map((deck) => (
          <li key={deck.id} data-day={deck.id}>
            <span className="home-day">{deck.dayLabel}</span>
            <span className="home-title">{deck.title}</span>
            <span className="home-links">
              <a href={`#/${deck.id}/1/0`}>Sunumu aç</a>
              <a href={`#/presenter/${deck.id}/1/0`}>Sunucu görünümü</a>
              {QUIZZES[deck.id] && <a href={`#/quiz/${deck.id}/1/0`}>Quiz</a>}
            </span>
          </li>
        ))}
        <li data-day={finalQuiz.id}>
          <span className="home-day">1–4. gün</span>
          <span className="home-title">Büyük quiz · {finalQuiz.questions.length} soru</span>
          <span className="home-links">
            <a href={`#/quiz/${finalQuiz.id}/1/0`}>Quiz</a>
          </span>
        </li>
      </ul>
      <dl className="home-keys">
        <dt>→ Boşluk PageDown</dt>
        <dd>Sonraki adım (kumanda da çalışır)</dd>
        <dt>← PageUp</dt>
        <dd>Önceki adım</dd>
        <dt>P</dt>
        <dd>Sunucu penceresini aç: notlar, sonraki slayt, bloğun bitimine kalan süre</dd>
        <dt>F</dt>
        <dd>Tam ekran</dd>
        <dt>B</dt>
        <dd>Ekranı karart / geri aç</dd>
      </dl>
    </main>
  );
}

function NotFound({ what }: { what: string }) {
  return (
    <main className="home">
      <h1>{what} bulunamadı</h1>
      <p className="home-sub">
        Listenin tamamı <a href="#/">ana sayfada</a>.
      </p>
    </main>
  );
}
