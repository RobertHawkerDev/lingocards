import DefaultLayout from "@/app/layouts/default-layout";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <DefaultLayout sticky={false}>{children}</DefaultLayout>;
}
