import Link from "next/link";
import { PixelGhost, PixelStar } from "@/components/pixel/art";

interface NotFoundProps {
  title?: string;
  description?: string;
}

export default function NotFound({
  title = "Game over",
  description = "This page is in another castle. The link may be broken, or the page has moved.",
}: NotFoundProps) {
  return (
    <main
      id="main-content"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-16 text-center"
    >
      <div
        aria-hidden="true"
        className="hero-stars pointer-events-none absolute inset-0"
      />

      <div className="relative flex flex-col items-center">
        <p className="pixel-eyebrow text-pink">
          <PixelStar className="size-3 text-gold" />
          Error 404
        </p>

        <h1 className="mt-6 font-pixel text-[clamp(2rem,7vw,4.25rem)] uppercase leading-[1.3] text-cream [text-shadow:4px_4px_0_var(--color-deep-pink)]">
          {title}
        </h1>

        <PixelGhost className="pixel-float mt-9 size-28 text-cream drop-shadow-[6px_6px_0_rgba(75,227,245,0.35)] sm:size-36" />

        <p className="mt-9 max-w-md text-[1.4rem] leading-snug text-cream/70">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="pixel-btn">
            Back to start
          </Link>
          <Link href="/posts" className="pixel-btn pixel-btn--ghost">
            All posts
          </Link>
        </div>

        <p className="mt-10 font-pixel text-[9px] uppercase leading-[1.7] text-cream/60">
          Continue? 9 ... 8 ... 7 ...
        </p>
      </div>
    </main>
  );
}
