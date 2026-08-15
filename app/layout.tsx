import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prajwal Chaudhary | CS Student & Learner",
  description:
    "A personal notebook of projects, experiments, and learning by Prajwal Chaudhary, a BSc CSIT student.",
  keywords: [
    "Prajwal Chaudhary",
    "CSIT Student",
    "Front-End Learner",
    "CSIT Student",
    "Nepal Developer Portfolio"
  ],
  authors: [{ name: "Prajwal Chaudhary" }],
  openGraph: {
    title: "Prajwal Chaudhary | CS Student & Learner",
    description:
      "Projects, experiments, and a growing learning journey.",
    type: "website",
    locale: "en_US"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
