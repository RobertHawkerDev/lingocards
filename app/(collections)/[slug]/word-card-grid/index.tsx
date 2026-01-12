"use client";

import IWord from "@/app/interfaces/word";
import IWordTerm from "@/app/interfaces/word-term";
import { LucideCheck, LucideShuffle, LucideX } from "lucide-react";

function termsByLanguage(terms: IWordTerm[]) {
  // If you ever allow multiple terms per language, you can change this to group instead.
  return Object.fromEntries(terms.map((t) => [t.language_code, t])) as Record<
    string,
    IWordTerm
  >;
}

export default function WordCardGrid({
  words,
  title,
}: {
  words: Array<IWord>;
  title: string;
}) {
  return (
    <div className="flex-1">
      <div className="mb-10 flex flex-row items-center justify-between">
        <h1 className="text-2xl font-bold">{title}</h1>
        <div className="flex gap-3">
          <button className="rounded-md bg-slate-900 px-4 py-2 text-white hover:opacity-90">
            <LucideShuffle className="mr-2 inline" />
            Shuffle
          </button>
          <button className="rounded-md bg-slate-200 px-4 py-2 text-slate-900 hover:opacity-90">
            <LucideShuffle className="mr-2 inline" />
            Reset
          </button>
        </div>
      </div>

      <div className="relative grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {words.map((w) => {
          const terms = termsByLanguage((w.word_terms ?? []) as IWordTerm[]);

          const translatedTerm = terms["de-DE"];
          const nativeTerm = terms["en-GB"];

          const english = [nativeTerm?.article, nativeTerm?.term]
            .filter(Boolean)
            .join(" ");
          const german = [translatedTerm?.article, translatedTerm?.term]
            .filter(Boolean)
            .join(" ");

          return (
            <div
              className="rounded-xl border-2 border-black bg-white p-8"
              key={w.id}
            >
              <div className="flex flex-col items-center">
                <img
                  src={`http://127.0.0.1:54321/storage/v1/object/public/words/${w.icon_svg}`}
                  alt={w.word}
                  className="mb-4 h-20 w-20"
                />
                <p>{english}</p>
              </div>

              <div className="flex flex-col items-center">
                <p>{german}</p>
              </div>

              <div className="mt-2 flex justify-center gap-5">
                <button
                  className="cursor-pointer rounded-full bg-red-500 p-2 hover:bg-red-600"
                  onClick={(e) => e.stopPropagation()}
                >
                  <LucideX className="h-8 w-8 text-white" />
                </button>

                <button
                  className="cursor-pointer rounded-full bg-green-500 p-2 hover:bg-green-600"
                  onClick={(e) => e.stopPropagation()}
                >
                  <LucideCheck className="h-8 w-8 text-white" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
