import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Resume Analyzer - Next.js 15 & Google Gemini API",
  description: "Enterprise AI Resume Analyzer powered by Google Gemini API, Firebase, scikit-learn, and spaCy NLP pipeline. Calculate ATS Scores, target company matches, and AI suggestions.",
  keywords: ["AI Resume Analyzer", "ATS Score", "Google Gemini API", "Next.js 15", "NLP Resume Optimization"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-slate-100 antialiased selection:bg-violet-500 selection:text-white">
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
