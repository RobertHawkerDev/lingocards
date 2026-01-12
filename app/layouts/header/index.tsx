import Link from "next/link";
import LanguageToggle from "./language-toggle";

export default function Header({ sticky = true }: { sticky?: boolean }) {
  return (
    <header
      className={`bg-white z-30 ${
        sticky ? "sticky" : ""
      } top-0 h-16 w-full flex flex-row justify-between items-center border-b-neutral-300 border-b px-16  ${
        sticky ? "sticky" : ""
      }`}
    >
      <div className="flex items-center gap-8">
        <Link href="/">
          <div className="flex items-center">
            <p className="font-semibold text-xl">LingoCards</p>
          </div>
        </Link>
        <Link className="text-base font-medium" href="/subscribe">
          Pricing
        </Link>
      </div>

      <div className="flex flex-row gap-6 items-center">
        <LanguageToggle />

        <div className="h-12 aspect-square rounded-full overflow-hidden">
          <img
            alt="Profile"
            className="h-full w-full object-cover"
            src="https://lozshop.b-cdn.net/wp-content/uploads/2018/07/LOZ-9163-Monsters-Inc-Sulley.jpg"
          />
        </div>
      </div>
    </header>
  );
}
