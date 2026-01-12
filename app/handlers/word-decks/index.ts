import { createSupabaseServerClient } from "@/app/utils/supabase/supabase-server";

export async function getWordDecks() {
  const supabase = await createSupabaseServerClient();

  return await supabase
    .from("word_decks")
    .select("*")
    .order("name", { ascending: true });
}

export async function getWordDeckBySlug(
  slug: string,
  nativeLang: string,
  targetLang: string
) {
  const supabase = await createSupabaseServerClient();

  return await supabase
    .from("word_decks")
    .select("*, words(*, word_terms(*))")
    .eq("slug", slug)
    .in("words.word_terms.language_code", [nativeLang, targetLang])
    .single();
}
