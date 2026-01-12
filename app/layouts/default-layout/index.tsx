import Footer from "../footer";
import Header from "../header";

export default function DefaultLayout({
  children,
  sticky,
}: Readonly<{
  children: React.ReactNode;
  sticky?: boolean;
}>) {
  return (
    <div className="flex bg-[#fbefe5] flex-col min-h-screen">
      <Header sticky={sticky} />
      <div className="grow px-16">{children}</div>
      <Footer />
    </div>
  );
}
