
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trump47 | Terms & Conditions",
};

export default function TermsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
