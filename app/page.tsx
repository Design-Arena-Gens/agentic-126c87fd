"use client";

import { useMemo, useState } from "react";

type Quote = {
  text: string;
  author: string;
};

const QUOTES: Quote[] = [
  {
    text: "You are capable of more than you know. Give yourself the chance to prove it.",
    author: "Unknown",
  },
  {
    text: "Small steps every day add up to big changes. Keep moving forward.",
    author: "Confucius",
  },
  {
    text: "Your future is created by what you do today, not tomorrow.",
    author: "Robert Kiyosaki",
  },
  {
    text: "Courage doesn’t always roar. Sometimes it’s the quiet voice saying you’ll try again.",
    author: "Mary Anne Radmacher",
  },
  {
    text: "You don’t have to be extreme, just consistent.",
    author: "Unknown",
  },
  {
    text: "Success is the sum of small efforts, repeated day in and day out.",
    author: "Robert Collier",
  },
  {
    text: "Believe you can and you’re halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    text: "Your progress might be slower than you hoped, but it’s still progress.",
    author: "Unknown",
  },
  {
    text: "Discipline is the bridge between goals and accomplishment.",
    author: "Jim Rohn",
  },
  {
    text: "One positive thought in the morning can change your whole day.",
    author: "Unknown",
  },
];

function getRandomQuote(excludeIndex: number | null): { quote: Quote; index: number } {
  const maxAttempts = 5;
  let attempts = 0;
  let nextIndex = Math.floor(Math.random() * QUOTES.length);

  while (excludeIndex !== null && nextIndex === excludeIndex && attempts < maxAttempts) {
    attempts += 1;
    nextIndex = Math.floor(Math.random() * QUOTES.length);
  }

  return { quote: QUOTES[nextIndex], index: nextIndex };
}

export default function HomePage() {
  const initial = useMemo(() => getRandomQuote(null), []);
  const [currentIndex, setCurrentIndex] = useState(initial.index);
  const [quote, setQuote] = useState<Quote>(initial.quote);
  const [isThinking, setIsThinking] = useState(false);

  const triggerQuote = () => {
    if (isThinking) {
      return;
    }
    setIsThinking(true);
    setTimeout(() => {
      const { quote: nextQuote, index } = getRandomQuote(currentIndex);
      setQuote(nextQuote);
      setCurrentIndex(index);
      setIsThinking(false);
    }, 400);
  };

  return (
    <main className="page">
      <div className="card">
        <header className="header">
          <span className="badge">Motivation Agent</span>
          <h1>Tap for a quick burst of encouragement whenever you need it.</h1>
          <p>
            Press the button and your digital companion will surface a refreshing quote to keep you on track.
          </p>
        </header>

        <div className="agent" role="button" tabIndex={0} onClick={triggerQuote} onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            triggerQuote();
          }
        }}>
          <div className={`avatar ${isThinking ? "avatar--thinking" : ""}`}>
            <span className="avatar__eyes" />
            <span className="avatar__mouth" />
          </div>
          <div className={`bubble ${isThinking ? "bubble--loading" : ""}`}>
            <p className="bubble__text">{quote.text}</p>
            <span className="bubble__author">— {quote.author}</span>
          </div>
        </div>

        <button className="cta" type="button" onClick={triggerQuote} disabled={isThinking}>
          {isThinking ? "Thinking..." : "Give me motivation"}
        </button>
      </div>
    </main>
  );
}
