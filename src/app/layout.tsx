import type { Metadata } from "next";
import "./globals.css";

import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import PreloaderWrapper from "@/components/ui/PreloaderWrapper";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";

export const metadata: Metadata = {
  title: "Abhishek Jha | Business Entrepreneur & Strategic Growth Leader",
  description:
    "Official portfolio of Abhishek Jha — Business Entrepreneur specializing in project design, data analysis, research tools, and global commercial strategy.",
  keywords: [
    "Abhishek Jha", "Business Entrepreneur", "Project Management", "Data Analysis",
    "Research Tools", "Strategic Partnerships", "Edinburgh Napier University",
  ],
  authors: [{ name: "Abhishek Jha" }],
  openGraph: {
    title: "Abhishek Jha | Business Entrepreneur & Strategic Growth Leader",
    description: "Transforming vision into strategic growth through project design, data interpretation, and high-impact alliances.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="lenis">
      <body className="overflow-x-hidden antialiased">
        <PreloaderWrapper />
        <CustomCursor />
        <ScrollProgress />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
