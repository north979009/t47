
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trump47 | Support Admin",
};

export default function SupportAdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
