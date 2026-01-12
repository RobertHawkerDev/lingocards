import Link from "next/link";
import footerLinks from "./footer-links";
import companyName from "@/app/utils/company-name";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 px-16 py-6 w-full flex flex-row justify-center items-center gap-10">
      <div className="flex gap-10 items-center">
        {footerLinks.map((link) => (
          <Link
            className="hover:underline text-sm"
            href={link.href}
            key={link.href}
          >
            {link.label}
          </Link>
        ))}
      </div>
      <div>
        <p className="text-sm">
          © {new Date().getFullYear()} {companyName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
