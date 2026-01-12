import { createSupabaseServerClient } from "@/app/utils/supabase/supabase-server";

export async function getLanguages() {
  const supabase = await createSupabaseServerClient();

  return supabase.from("languages").select("*");
}
