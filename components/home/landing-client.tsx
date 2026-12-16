"use client";

import React from "react";
import Link from "next/link";
import { format } from "date-fns";
import { tinaField, useTina } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import ErrorBoundary from "@/components/error-boundary";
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

const revealStyle = (i: number) => ({ "--i": i }) as React.CSSProperties;

function formatDate(value?: string | null) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : format(date, "MMM d, yyyy");
}

function Spark({ className }: { className?: string }) {
  const spokes = [0, 45, 90, 135];

  return (
    <svg
      viewBox="0 0 320 320"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" strokeWidth="26" strokeLinecap="round">
        <g stroke="var(--color-tangerine)" transform="translate(9 9)">
          {spokes.map((angle) => (
            <line
              key={angle}
              x1="160"
              y1="52"
              x2="160"
              y2="268"
              transform={`rotate(${angle} 160 160)`}
            />
          ))}
        </g>
        <g stroke="var(--color-cobalt)">
          {spokes.map((angle) => (
            <line
              key={angle}
              x1="160"
              y1="52"
              x2="160"
              y2="268"
              transform={`rotate(${angle} 160 160)`}
            />
          ))}
        </g>
      </g>
    </svg>
  );
}

export default function LandingClient({ home, posts }: LandingClientProps) {
  const { data } = useTina({ ...home });
  const page = data.home;

  const items = (posts.postConnection.edges ?? []).flatMap((edge) =>
    edge?.node ? [edge.node] : [],
  );
  const latest = items.slice(0, 4);

  return (
    <ErrorBoundary>
      <div className="bg-paper text-ink">
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-hidden border-b-2 border-ink bg-butter"
        >
          <div
            aria-hidden="true"
            className="hero-grid pointer-events-none absolute inset-0"
          />
          <div className="relative mx-auto grid max-w-6xl gap-16 px-6 pb-24 pt-12 md:pb-28 md:pt-20 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="lg:col-span-7">
              <p
                className="reveal inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-paper px-4 py-1.5 text-sm font-semibold text-ink"
                style={revealStyle(0)}
              >
                <span
                  aria-hidden="true"
                  className="size-2.5 rounded-full bg-tangerine"
                />
                Hi, I&apos;m Minh
              </p>

              <h1
                id="hero-heading"
                data-tina-field={tinaField(page, "heroHeadline")}
                className="reveal font-display mt-6 text-balance text-[clamp(3.1rem,8.5vw,6.4rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-ink"
                style={revealStyle(1)}
              >
                {page.heroHeadline}
              </h1>

              <p
                data-tina-field={tinaField(page, "heroIntro")}
                className="reveal mt-7 max-w-xl text-pretty text-lg leading-relaxed text-ink/80 md:text-xl"
                style={revealStyle(2)}
              >
                {page.heroIntro}
              </p>

              <div
                className="reveal mt-9 flex flex-wrap items-center gap-4"
                style={revealStyle(3)}
              >
                <Link
                  href="/posts"
                  className="inline-flex items-center justify-center border-2 border-ink bg-ink px-6 py-3 text-base font-bold text-paper shadow-[4px_4px_0_0_var(--color-cobalt)] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-cobalt)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0_0_var(--color-cobalt)]"
                >
                  Read the blog
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center border-2 border-ink bg-paper px-6 py-3 text-base font-bold text-ink transition-colors duration-200 hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  About me
                </Link>
              </div>
            </div>

            <div className="relative flex justify-center lg:col-span-5">
              <div className="relative w-full max-w-[20rem] sm:max-w-[22rem]">
                <div className="animate-[spin_55s_linear_infinite] motion-reduce:animate-none">
                  <Spark className="h-auto w-full drop-shadow-[7px_7px_0_rgba(21,22,28,0.92)]" />
                </div>

                {page.heroNote && (
                  <div
                    data-tina-field={tinaField(page, "heroNote")}
                    className="absolute -bottom-10 -left-2 w-60 rotate-[-5deg] border-2 border-ink bg-paper p-5 text-ink shadow-[6px_6px_0_0_var(--color-ink)] sm:-left-10"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 border border-ink/20 bg-white/60"
                    />
                    <p className="font-display text-lg font-bold leading-snug">
                      {page.heroNote}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">— Minh</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="latest-writing-heading"
          className="bg-paper py-20 md:py-28"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h2
                  id="latest-writing-heading"
                  className="font-display text-4xl font-extrabold tracking-[-0.03em] text-ink md:text-6xl"
                >
                  Latest writing
                </h2>
                <p className="mt-3 max-w-md text-lg text-muted-foreground">
                  Things I&apos;ve been thinking about, building, and learning.
                </p>
              </div>
              <Link
                href="/posts"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-5 py-2 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                All posts
              </Link>
            </div>

            <div className="mt-12 border-b-2 border-ink/15">
              {latest.length === 0 ? (
                <p className="border-t-2 border-ink/15 py-10 text-lg text-muted-foreground">
                  No posts yet. The first one is on its way.
                </p>
              ) : (
                latest.map((post) => {
                  const url = `/posts/${post._sys.breadcrumbs.join("/")}`;
                  const tags =
                    post.tags
                      ?.map((tag) => tag?.tag?.name)
                      .filter(Boolean) ?? [];

                  return (
                    <Link
                      key={post.id}
                      href={url}
                      className="group grid gap-4 border-t-2 border-ink/15 py-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:grid-cols-12 md:gap-8 md:py-10"
                    >
                      <div className="flex flex-wrap items-center gap-3 md:col-span-3 md:flex-col md:items-start md:gap-2">
                        <time
                          dateTime={post.date ?? undefined}
                          className="font-display text-lg font-bold text-ink"
                        >
                          {formatDate(post.date)}
                        </time>
                        {tags.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {tags.map((tag, index) => (
                              <span
                                key={`${tag}-${index}`}
                                className="rounded-full border border-ink/25 px-2.5 py-0.5 text-xs font-medium text-ink/70"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="md:col-span-9">
                        <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-ink transition-colors group-hover:text-cobalt sm:text-3xl md:text-4xl">
                          {post.title}
                        </h3>
                        {post.excerpt && (
                          <div className="mt-3 max-w-2xl text-muted-foreground [&_p]:m-0 [&_p]:leading-relaxed">
                            <TinaMarkdown content={post.excerpt} />
                          </div>
                        )}
                        <span className="mt-5 inline-block text-sm font-bold text-ink underline decoration-ink/30 decoration-2 underline-offset-4 transition-colors group-hover:decoration-cobalt">
                          Read post
                        </span>
                      </div>
                    </Link>
                  );
                })
              )}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="about-heading"
          className="relative overflow-hidden bg-ink py-20 text-paper md:py-28"
        >
          <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-12 md:items-center md:gap-8">
            <div className="md:col-span-7">
              <h2
                id="about-heading"
                data-tina-field={tinaField(page, "aboutHeading")}
                className="font-display text-balance text-4xl font-extrabold tracking-[-0.03em] md:text-6xl"
              >
                {page.aboutHeading}
              </h2>
              <p
                data-tina-field={tinaField(page, "aboutBody")}
                className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-paper/75 md:text-xl"
              >
                {page.aboutBody}
              </p>
              <Link
                href="/about"
                className="mt-9 inline-flex items-center justify-center border-2 border-butter bg-butter px-6 py-3 text-base font-bold text-ink transition-colors hover:bg-transparent hover:text-butter focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-butter"
              >
                More about me
              </Link>
            </div>

            <div className="md:col-span-5">
              <div className="mx-auto max-w-sm rotate-[2.5deg] border-2 border-ink bg-paper p-6 text-ink shadow-[8px_8px_0_0_var(--color-cobalt)] sm:p-7">
                <p className="font-display text-2xl font-extrabold tracking-tight">
                  Colophon
                </p>
                <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-ink/80">
                  <li className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-tangerine"
                    />
                    Built with Next.js and TinaCMS
                  </li>
                  <li className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-cobalt"
                    />
                    Written in Markdown, stored in this repo
                  </li>
                  <li className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-ink"
                    />
                    <span>
                      Edited visually at{" "}
                      <code className="rounded-sm bg-ink/10 px-1.5 py-0.5 font-mono text-[0.8em]">
                        /admin
                      </code>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </ErrorBoundary>
  );
}
