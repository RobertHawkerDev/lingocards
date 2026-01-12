import { getLanguages } from "@/app/handlers/languages";
import LanguageToggleClient from "../language-toggle-client";

export default async function LanguageToggle() {
  const { data: languages } = await getLanguages();

  if (!languages) return null;

  return <LanguageToggleClient languages={languages} />;
}
