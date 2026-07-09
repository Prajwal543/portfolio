import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prajwal Chaudhary | Full Stack Developer",
  description:
    "Premium developer portfolio for Prajwal Chaudhary, a BSc CSIT student from Nepal building responsive full stack web applications.",
  keywords: [
    "Prajwal Chaudhary",
    "Full Stack Developer",
    "React Developer",
    "CSIT Student",
    "Nepal Developer Portfolio"
  ],
  authors: [{ name: "Prajwal Chaudhary" }],
  openGraph: {
    title: "Prajwal Chaudhary | Full Stack Developer",
    description:
      "Modern portfolio showcasing projects, skills, education, and developer journey.",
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
