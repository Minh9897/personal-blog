"use client";

import React from "react";
import Link from "next/link";
import { format } from "date-fns";
import { tinaField, useTina } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import ErrorBoundary from "@/components/error-boundary";
import {
  HeroScene,
  PixelCoin,
  PixelHeart,
  PixelLogo,
  PixelStar,
} from "@/components/pixel/art";
import type {
  HomeQuery,
  HomeQueryVariables,
  PostConnectionQuery,
} from "@/tina/__generated__/types";

export interface LandingClientProps {
  home: {
    data: HomeQuery;
    variables: HomeQueryVariables;
    query: string;
  };
  posts: PostConnectionQuery;
}

const riseStyle = (i: number) => ({ "--i": i }) as React.CSSProperties;

function formatDate(value?: string | null) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : format(date, "MMM d, yyyy");
}

export default function LandingClient({ home, posts }: LandingClientProps) {
  const { data } = useTina({ ...home });
  const page = data.home;

  const items = (posts.postConnection.edges ?? []).flatMap((edge) =>
    edge?.node ? [edge.node] : [],
  );
  const latest = items.slice(0, 3);

  return (
    <ErrorBoundary>
      <div className="relative">
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-hidden border-b-4 border-cream/15"
        >
          <div
            aria-hidden="true"
            className="hero-stars pointer-events-none absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="hero-grid-floor pointer-events-none absolute inset-x-0 bottom-0 h-48"
          />

          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pb-14 pt-10 sm:px-6 md:px-8 md:pb-20 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="lg:col-span-7">
              <p
                className="pixel-rise inline-flex items-center gap-3 border-2 border-cream/35 bg-panel px-3 py-2 font-pixel text-[9px] uppercase leading-[1.6] tracking-[0.06em] text-cyan"
                style={riseStyle(0)}
              >
                <span
                  aria-hidden="true"
                  className="pixel-blink inline-block size-2 bg-green"
                />
                Player 1 · Ready
              </p>

              <h1
                id="hero-heading"
                data-tina-field={tinaField(page, "heroHeadline")}
                className="pixel-rise mt-6 text-balance font-pixel text-[clamp(1.85rem,4.4vw,3.35rem)] uppercase leading-[1.32] tracking-[0] text-cream [text-shadow:4px_4px_0_var(--color-deep-pink)]"
                style={riseStyle(1)}
              >
                {page.heroHeadline}
              </h1>

              <p
                data-tina-field={tinaField(page, "heroIntro")}
                className="pixel-rise mt-6 max-w-xl text-pretty text-[clamp(1.25rem,1.8vw,1.5rem)] leading-[1.35] text-cream/80"
                style={riseStyle(2)}
              >
                {page.heroIntro}
              </p>

              <div
                className="pixel-rise mt-8 flex flex-wrap items-center gap-4"
                style={riseStyle(3)}
              >
                <Link href="/posts" className="pixel-btn">
                  Read the blog
                </Link>
                <Link href="/about" className="pixel-btn pixel-btn--ghost">
                  About me
                </Link>
              </div>

              {page.heroNote && (
                <div
                  className="pixel-rise mt-8 flex max-w-xl items-start gap-3 border-l-4 border-gold bg-panel/70 px-4 py-3"
                  style={riseStyle(4)}
                >
                  <PixelHeart className="mt-0.5 size-5 shrink-0 text-pink" />
                  <p
                    data-tina-field={tinaField(page, "heroNote")}
                    className="text-[1.22rem] leading-[1.3] text-cream/75"
                  >
                    {page.heroNote}
                  </p>
                </div>
              )}
            </div>

            <div className="relative lg:col-span-5">
              <div className="relative mx-auto w-full max-w-[25rem] lg:max-w-none">
                <PixelStar className="pixel-float absolute -left-2 top-6 z-10 size-8 text-gold sm:left-2" />
                <PixelCoin className="pixel-float pixel-float--late absolute -right-1 top-10 z-10 size-8 text-gold sm:right-3" />
                <PixelHeart className="pixel-float pixel-float--slow absolute -bottom-2 left-4 z-10 size-8 text-pink sm:left-10" />
                <HeroScene className="relative z-[1] h-auto w-full drop-shadow-[8px_8px_0_rgba(5,6,15,0.7)]" />
                <div className="absolute -bottom-3 right-0 z-10 border-2 border-cream bg-night px-3 py-2 font-pixel text-[9px] uppercase leading-[1.6] text-gold shadow-[4px_4px_0_var(--color-pink)] sm:right-2">
                  Insert coin
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="latest-writing-heading"
          className="relative py-14 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="pixel-eyebrow">
                  <span
                    aria-hidden="true"
                    className="inline-block size-2 bg-gold"
                  />
                  Continue
                </p>
                <h2
                  id="latest-writing-heading"
                  className="mt-3 font-pixel text-[clamp(1.5rem,3vw,2.4rem)] uppercase leading-[1.35] text-cream"
                >
                  Latest writing
                </h2>
                <p className="mt-3 max-w-md text-[1.3rem] leading-snug text-cream/65">
                  Things I&apos;ve been thinking about, building, and learning.
                </p>
              </div>
              <Link
                href="/posts"
                className="pixel-btn pixel-btn--ghost pixel-btn--sm"
              >
                All posts
              </Link>
            </div>

            {latest.length === 0 ? (
              <div className="pixel-panel mt-9 p-6">
                <p className="font-pixel text-[11px] uppercase leading-[1.6] text-gold">
                  No saves found
                </p>
                <p className="mt-2 text-[1.3rem] leading-snug text-cream/70">
                  No posts yet. The first one is on its way.
                </p>
              </div>
            ) : (
              <div className="mt-9 grid gap-5 md:grid-cols-2">
                {latest.map((post, index) => {
                  const url = `/posts/${post._sys.breadcrumbs.join("/")}`;
                  const tags =
                    post.tags
                      ?.map((tag) => tag?.tag?.name)
                      .filter(Boolean) ?? [];

                  return (
                    <Link
                      key={post.id}
                      href={url}
                      className="pixel-card group flex flex-col p-5 sm:p-6"
                      style={
                        {
                          "--pixel-shadow":
                            index % 2 === 0
                              ? "var(--color-cyan)"
                              : "var(--color-pink)",
                        } as React.CSSProperties
                      }
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 font-pixel text-[9px] uppercase leading-[1.6] text-night/65">
                        <time dateTime={post.date ?? undefined}>
                          {formatDate(post.date)}
                        </time>
                        <span className="text-deep-pink">
                          Stage {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="mt-4 font-pixel text-[clamp(1rem,1.5vw,1.2rem)] uppercase leading-[1.5] text-night transition-colors duration-100 group-hover:text-deep-cyan">
                        {post.title}
                      </h3>

                      {post.excerpt && (
                        <div className="mt-3 max-w-2xl text-[1.25rem] leading-[1.3] text-night/75 [&_p]:m-0">
                          <TinaMarkdown content={post.excerpt} />
                        </div>
                      )}

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                        <div className="flex flex-wrap gap-2">
                          {tags.map((tag, tagIndex) => (
                            <span
                              key={`${tag}-${tagIndex}`}
                              className="pixel-tag pixel-tag--ink"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="font-pixel text-[9px] uppercase leading-[1.6] text-night underline decoration-2 underline-offset-4">
                          Read post
                        </span>
                      </div>
                    </Link>
                  );
                })}

                <Link
                  href="/posts"
                  className="pixel-panel group flex min-h-[13rem] flex-col items-start justify-between gap-6 p-5 transition-colors duration-100 hover:border-gold sm:p-6"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <PixelLogo className="h-7 w-11" />
                      <span className="pixel-tag pixel-tag--gold">
                        All stages
                      </span>
                    </div>
                    <p className="mt-5 font-pixel text-[clamp(1rem,1.5vw,1.2rem)] uppercase leading-[1.5] text-cream">
                      Browse every post
                    </p>
                    <p className="mt-2 text-[1.25rem] leading-snug text-cream/65">
                      The full archive, newest first.
                    </p>
                  </div>
                  <span className="pixel-btn pixel-btn--ghost pixel-btn--sm">
                    Open archive
                  </span>
                </Link>
              </div>
            )}
          </div>
        </section>

        <section
          aria-labelledby="about-heading"
          className="relative border-t-4 border-cream/10 bg-dusk py-14 md:py-20"
        >
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-6 md:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="pixel-eyebrow text-pink">Player profile</p>
              <h2
                id="about-heading"
                data-tina-field={tinaField(page, "aboutHeading")}
                className="mt-3 text-balance font-pixel text-[clamp(1.5rem,3.2vw,2.4rem)] uppercase leading-[1.35] text-cream"
              >
                {page.aboutHeading}
              </h2>
              <p
                data-tina-field={tinaField(page, "aboutBody")}
                className="mt-5 max-w-xl text-pretty text-[clamp(1.25rem,1.6vw,1.45rem)] leading-[1.4] text-cream/80"
              >
                {page.aboutBody}
              </p>
              <Link href="/about" className="pixel-btn mt-8">
                More about me
              </Link>
            </div>

            <div className="lg:col-span-5">
              <div className="pixel-panel p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b-2 border-cream/15 pb-4">
                  <p className="font-pixel text-[10px] uppercase leading-[1.6] text-gold">
                    Colophon
                  </p>
                  <div aria-hidden="true" className="flex gap-1.5 text-pink">
                    <PixelHeart className="size-4" />
                    <PixelHeart className="size-4" />
                    <PixelHeart className="size-4" />
                  </div>
                </div>
                <ul className="mt-5 space-y-4 text-[1.22rem] leading-[1.3] text-cream/85">
                  <li className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.55rem] size-2 shrink-0 bg-cyan"
                    />
                    Built with Next.js and TinaCMS
                  </li>
                  <li className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.55rem] size-2 shrink-0 bg-pink"
                    />
                    Written in Markdown, stored in this repo
                  </li>
                  <li className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.55rem] size-2 shrink-0 bg-gold"
                    />
                    <span>
                      Edited visually at{" "}
                      <code className="border border-cyan/35 bg-cyan/10 px-1.5 py-0.5 font-terminal text-[1.05em] text-gold">
                        /admin
                      </code>
                    </span>
                  </li>
                </ul>
                <p className="mt-5 border-t-2 border-cream/15 pt-4 font-pixel text-[9px] uppercase leading-[1.7] text-cream/60">
                  File 01 · Checkpoint saved
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </ErrorBoundary>
  );
}
