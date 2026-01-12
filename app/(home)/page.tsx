import Image from "next/image";
import Link from "next/link";
import { getWordDecks } from "../handlers/word-decks";

export default async function Home() {
  const { data: wordDecks } = await getWordDecks();

  return (
    <div className="py-10">
      <div>
        <h1 className="text-2xl font-bold mb-10">Flashcard Decks</h1>
      </div>
      <div className="grid grid-cols-4 gap-12">
        {wordDecks!.map((deck) => (
          <Link href={`/${deck.slug}`} key={deck.id}>
            <div className="border-2 bg-white rounded-lg p-8 flex flex-col items-center justify-center">
              <div className="relative size-36">
                <Image
                  alt={deck.name}
                  fill
                  src={`http://127.0.0.1:54321/storage/v1/object/public/decks/${deck.icon_svg}`}
                />
              </div>
              <p className="font-semibold text-lg mt-8">{deck.name}</p>
              <p className="mt-2">{deck.word_count} words</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
