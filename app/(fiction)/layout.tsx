import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { IBM_Plex_Mono, Newsreader } from "next/font/google";
import "./fiction.css";

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fiction-serif",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-fiction-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "The Margin — Fiction",
    template: "%s · The Margin",
  },
  description: "Short fiction and stories told on purpose, kept beside the main blog.",
};

export default function FictionLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${serif.variable} ${mono.variable} fiction-shell`}>
      <a href="#fiction-main" className="fic-skip">
        Skip to stories
      </a>
      <header className="fic-header">
        <div className="fic-shell-inner fic-header__inner">
          <Link href="/fiction" className="fic-wordmark">
            The Margin
            <span>Fiction</span>
          </Link>
          <nav aria-label="Fiction navigation" className="fic-nav">
            <Link href="/fiction" aria-current="page">
              Stories
            </Link>
            <Link href="/">Minh&apos;s Blog</Link>
          </nav>
        </div>
      </header>
      <main id="fiction-main" className="fic-main">
        {children}
      </main>
      <footer className="fic-footer">
        <div className="fic-shell-inner fic-footer__inner">
          <p>The Margin — fiction and short stories</p>
          <Link href="/">← Back to the main blog</Link>
        </div>
      </footer>
    </div>
  );
}
