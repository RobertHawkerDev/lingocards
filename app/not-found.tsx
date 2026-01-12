import { Metadata } from "next";
import DefaultLayout from "./layouts/default-layout";
import Link from "next/link";
import { LucideHome } from "lucide-react";

export const metadata: Metadata = {
  title: "Not Found",
  description: "",
};

export default function NotFoundPage() {
  return (
    <DefaultLayout>
      <div className="flex flex-col items-center py-10">
        <h1 className="text-4xl font-bold">404 - Not Found</h1>
        <p className="mt-4">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          className="bg-black mt-8 text-white font-semibold flex items-center justify-center px-8 py-4 rounded-full"
          href="/"
        >
          <LucideHome size={20} />
          <p className="ml-2">Home</p>
        </Link>
      </div>
    </DefaultLayout>
  );
}
