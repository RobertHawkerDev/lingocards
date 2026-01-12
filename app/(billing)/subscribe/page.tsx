import { Metadata } from "next";
import PricingSection from "./pricing-section";

export const metadata: Metadata = {
  title: "Subscribe",
  description: "",
};

export default function SubscribePage() {
  return (
    <div className="min-h-screen bg-[#fbefe5] text-slate-900">
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-10">
        <PricingSection />
      </main>
    </div>
  );
}
