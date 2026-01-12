// app/components/LanguageToggleClient.tsx
"use client";

import { useEffect, useState } from "react";

type Language = {
  code: string;
  name: string;
  icon_svg: string;
};

const STORAGE_KEY = "preferredLanguage";

export default function LanguageToggleClient({
  languages,
}: {
  languages: Language[];
}) {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setSelectedLanguage(stored);
    } else {
      // fallback default
      setSelectedLanguage("es-ES");
    }
  }, []);

  // Persist changes
  useEffect(() => {
    if (selectedLanguage) {
      localStorage.setItem(STORAGE_KEY, selectedLanguage);
    }
  }, [selectedLanguage]);

  const activeLanguage = languages.find(
    (lang) => lang.code === selectedLanguage
  );

  return (
    <div className="relative">
      {/* Dropdown */}
      <div className="absolute top-16 right-0 min-w-64 rounded-lg bg-white shadow-lg p-4 grid gap-4 z-10">
        {languages.map((language) => (
          <button
            key={language.code}
            onClick={() => setSelectedLanguage(language.code)}
            className="flex gap-4 items-center text-left hover:bg-gray-100 rounded-md p-2"
          >
            <div className="h-12 aspect-square rounded-full overflow-hidden">
              <img
                alt={language.name}
                className="h-full w-full object-cover"
                src={`http://127.0.0.1:54321/storage/v1/object/public/${language.icon_svg}`}
              />
            </div>
            <p className="font-medium">{language.name}</p>
          </button>
        ))}
      </div>

      {/* Selected language */}
      {activeLanguage ? (
        <div className="h-12 aspect-square rounded-full overflow-hidden cursor-pointer">
          <img
            alt={activeLanguage.name}
            className="h-full w-full object-cover"
            src={`http://127.0.0.1:54321/storage/v1/object/public/${activeLanguage.icon_svg}`}
          />
        </div>
      ) : (
        <p>Loading…</p>
      )}
    </div>
  );
}
