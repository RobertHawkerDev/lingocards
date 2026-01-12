import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getWordDeckBySlug } from "@/app/handlers/word-decks";
import WordCardGrid from "./word-card-grid";

const NATIVE_LANG = "en-GB";
const TARGET_LANG = "de-DE";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const { data: deck } = await getWordDeckBySlug(
    slug,
    NATIVE_LANG,
    TARGET_LANG
  );

  return {
    title: deck ? deck.name : "Deck",
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { data: deck } = await getWordDeckBySlug(
    slug,
    NATIVE_LANG,
    TARGET_LANG
  );

  if (!deck) {
    notFound();
  }

  return (
    <div className="py-10 ">
      {deck.words.length === 0 ? (
        <p>No words in this deck yet.</p>
      ) : (
        <WordCardGrid title={deck.name} words={deck.words} />
      )}
    </div>
  );
}
