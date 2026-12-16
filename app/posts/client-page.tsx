"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import type {
  PostConnectionQuery,
  PostConnectionQueryVariables,
} from "@/tina/__generated__/types";
import ErrorBoundary from "@/components/error-boundary";

interface ClientPostProps {
  data: PostConnectionQuery;
  variables: PostConnectionQueryVariables;
  query: string;
}

export default function PostsClientPage(props: ClientPostProps) {
  const posts = (props.data?.postConnection.edges ?? []).flatMap((postData) => {
    const post = postData?.node;
    if (!post) return [];

    const date = new Date(post.date ?? "");
    const published = Number.isNaN(date.getTime())
      ? ""
      : format(date, "MMM dd, yyyy");

    return [
      {
        id: post.id,
        published,
        dateTime: post.date ?? undefined,
        title: post.title,
        tags: post.tags?.map((tag) => tag?.tag?.name).filter(Boolean) ?? [],
        url: `/posts/${post._sys.breadcrumbs.join("/")}`,
        excerpt: post.excerpt,
        heroImg: post.heroImg,
        author: {
          name: post.author?.name || "Anonymous",
          avatar: post.author?.avatar,
        },
      },
    ];
  });

  return (
    <ErrorBoundary>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-6 md:px-8 md:pb-24 md:pt-14">
        <header className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="pixel-eyebrow">
              <span aria-hidden="true" className="inline-block size-2 bg-pink" />
              Stage select
            </p>
            <h1 className="mt-3 font-pixel text-[clamp(1.8rem,4vw,3rem)] uppercase leading-[1.35] text-cream [text-shadow:3px_3px_0_var(--color-deep-pink)]">
              Blog
            </h1>
            <p className="mt-4 max-w-xl text-[1.35rem] leading-snug text-cream/70">
              Thoughts, notes, and stories.
            </p>
          </div>
          <span className="pixel-tag pixel-tag--gold">
            {posts.length} {posts.length === 1 ? "post" : "posts"}
          </span>
        </header>

        <hr className="pixel-rule mt-8 text-cream/15" />

        {posts.length === 0 ? (
          <div className="pixel-panel mt-9 p-6">
            <p className="font-pixel text-[11px] uppercase leading-[1.6] text-gold">
              No saves found
            </p>
            <p className="mt-2 text-[1.3rem] leading-snug text-cream/70">
              No posts yet. The first one is on its way.
            </p>
          </div>
        ) : (
          <div className="mt-9 grid gap-6 md:grid-cols-2">
            {posts.map((post, index) => (
              <article
                key={post.id}
                className="pixel-card flex flex-col p-5 sm:p-6"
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
                  <time dateTime={post.dateTime}>{post.published}</time>
                  <span className="text-deep-pink">
                    Stage {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {post.heroImg && (
                  <Link
                    href={post.url}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="mt-4 block overflow-hidden border-[3px] border-night bg-night"
                  >
                    <Image
                      width={640}
                      height={360}
                      src={post.heroImg}
                      alt=""
                      className="aspect-[16/9] h-auto w-full object-cover [image-rendering:pixelated]"
                    />
                  </Link>
                )}

                <h2 className="mt-4 font-pixel text-[clamp(1.05rem,1.6vw,1.3rem)] uppercase leading-[1.5]">
                  <Link
                    href={post.url}
                    className="text-night decoration-2 underline-offset-4 transition-colors duration-100 hover:text-deep-cyan hover:underline"
                  >
                    {post.title}
                  </Link>
                </h2>

                {post.excerpt && (
                  <div className="mt-3 text-[1.25rem] leading-[1.3] text-night/75 [&_p]:m-0">
                    <TinaMarkdown content={post.excerpt} />
                  </div>
                )}

                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {post.tags.map((tag, tagIndex) => (
                    <span
                      key={`${tag}-${tagIndex}`}
                      className="pixel-tag pixel-tag--ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t-2 border-night/15 pt-4">
                  <div className="flex items-center gap-2.5">
                    {post.author.avatar && (
                      <Image
                        width={64}
                        height={64}
                        src={post.author.avatar}
                        alt=""
                        className="size-8 border-2 border-night object-cover [image-rendering:pixelated]"
                      />
                    )}
                    <span className="text-base leading-none text-night/70">
                      {post.author.name}
                    </span>
                  </div>
                  <Link
                    href={post.url}
                    className="font-pixel text-[9px] uppercase leading-[1.6] text-night underline decoration-2 underline-offset-4 transition-colors duration-100 hover:text-deep-cyan"
                  >
                    Read more
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
