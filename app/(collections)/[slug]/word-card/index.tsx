"use client";

import type IWord from "@/app/interfaces/word";
import { LucideCheck, LucideMic, LucideX } from "lucide-react";
import { useId, useState } from "react";

function normalizeArticle(article?: string): string {
  if (!article) return "";
  let clean = article.trim();
  clean = clean.replace(/\s+/g, " ");
  clean = clean.replace(/\s+(['’])/g, "$1");
  return clean;
}

function formatWithArticle(article: string | undefined, noun: string): string {
  const normalized = normalizeArticle(article);
  if (!normalized) return noun;
  if (normalized.endsWith("'") || normalized.endsWith("’"))
    return `${normalized}${noun}`;
  return `${normalized} ${noun}`;
}

export default function WordCard({
  word,
  onAnswer,
}: {
  word: IWord;
  onAnswer?: (word: IWord, result: "correct" | "wrong") => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const headingId = useId();

  const toggleFlip = () => setFlipped((v) => !v);

  return (
    <article
      aria-labelledby={headingId}
      className="relative h-72 w-full rounded-lg"
    >
      <div
        role="button"
        tabIndex={0}
        onClick={toggleFlip}
        onKeyDown={(event) => event.key === "Enter" && toggleFlip()}
        aria-pressed={flipped}
        aria-label={
          flipped
            ? `Show English for ${word.english}`
            : `Show Spanish for ${word.english}`
        }
        className="relative h-full w-full cursor-pointer rounded-lg perspective-[1000px] focus:outline-none"
      >
        <span
          className={`absolute inset-0 h-full w-full transition-transform duration-500 ease-in-out transform-3d ${
            flipped ? "transform-[rotateY(180deg)]" : ""
          }`}
        >
          {/* Front */}
          <span
            className="absolute inset-0 flex flex-col items-center justify-center rounded-lg border-2 bg-white p-6 backface-hidden"
            aria-hidden={flipped}
          >
            <img
              src={word.png_icon}
              alt={word.word ?? word.english}
              width={130}
              height={130}
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              className="pointer-events-none select-none"
            />
            <h2
              id={headingId}
              className="mt-6 text-xl font-semibold text-gray-800"
            >
              {word.english}
            </h2>
          </span>

          {/* Back */}
          <span
            className="absolute inset-0 flex transform-[rotateY(180deg)] flex-col items-center justify-center gap-6 rounded-lg border-2 bg-white p-6 backface-hidden"
            aria-hidden={!flipped}
            aria-live="polite"
          >
            <button
              className="bg-neutral-200 cursor-pointer mb-2 rounded-full p-3 hover:bg-neutral-300"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                window.speechSynthesis.cancel();
                const utterance = new SpeechSynthesisUtterance(word.spanish);
                utterance.lang = "es-ES";
                window.speechSynthesis.speak(utterance);
              }}
              aria-label={`Listen to pronunciation of ${word.spanish}`}
            >
              <LucideMic className="h-8 w-8 text-neutral-900" />
            </button>

            <p className="text-2xl font-bold text-black text-center">
              {formatWithArticle(word.spanish_article, word.spanish)}
            </p>

            <div className="flex gap-5 mt-2">
              <button
                className="bg-red-500 cursor-pointer rounded-full p-2 hover:bg-red-600"
                onClick={(e) => {
                  e.stopPropagation();
                  onAnswer?.(word, "wrong");
                }}
              >
                <LucideX className="h-8 w-8 text-white" />
              </button>

              <button
                className="bg-green-500 cursor-pointer rounded-full p-2 hover:bg-green-600"
                onClick={(e) => {
                  e.stopPropagation();
                  onAnswer?.(word, "correct");
                }}
              >
                <LucideCheck className="h-8 w-8 text-white" />
              </button>
            </div>
          </span>
        </span>
      </div>
    </article>
  );
}
