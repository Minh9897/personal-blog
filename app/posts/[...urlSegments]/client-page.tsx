"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { tinaField, useTina } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import type { PostQuery } from "@/tina/__generated__/types";
import { components } from "@/components/mdx-components";
import ErrorBoundary from "@/components/error-boundary";
import { PixelHeart } from "@/components/pixel/art";

interface ClientPostProps {
  data: PostQuery;
  variables: {
    relativePath: string;
  };
  query: string;
}

export default function PostClientPage(props: ClientPostProps) {
  const { data } = useTina({ ...props });
  const post = data.post;

  const date = new Date(post.date ?? "");
  const formattedDate = Number.isNaN(date.getTime())
    ? ""
    : format(date, "MMM dd, yyyy");

  const tags = post.tags?.map((tag) => tag?.tag?.name).filter(Boolean) ?? [];

  return (
    <ErrorBoundary>
      <article className="mx-auto max-w-4xl px-5 pb-20 pt-8 sm:px-6 md:px-8 md:pb-24 md:pt-12">
        <Link href="/posts" className="pixel-btn pixel-btn--ghost pixel-btn--sm">
          &lt; All posts
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="pixel-tag pixel-tag--gold">
              <PixelHeart className="size-3 text-pink" />
              Post
            </span>
            <time
              dateTime={post.date ?? undefined}
              className="font-pixel text-[10px] uppercase leading-[1.6] text-cyan"
            >
              {formattedDate}
            </time>
          </div>

          <h1
            data-tina-field={tinaField(post, "title")}
            className="mt-5 text-balance font-pixel text-[clamp(1.55rem,4vw,2.75rem)] uppercase leading-[1.35] text-gold [text-shadow:3px_3px_0_var(--color-deep-pink)]"
          >
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            {post.author && (
              <div
                data-tina-field={tinaField(post, "author")}
                className="flex items-center gap-3"
              >
                {post.author.avatar && (
                  <Image
                    data-tina-field={tinaField(post.author, "avatar")}
                    src={post.author.avatar}
                    alt=""
                    width={64}
                    height={64}
                    priority
                    className="size-9 border-2 border-cream object-cover [image-rendering:pixelated]"
                  />
                )}
                <span
                  data-tina-field={tinaField(post.author, "name")}
                  className="text-[1.2rem] leading-none text-cream/85"
                >
                  {post.author.name}
                </span>
              </div>
            )}

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <span
                    key={`${tag}-${index}`}
                    className="pixel-tag pixel-tag--gold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </header>

        {post.heroImg && (
          <div
            data-tina-field={tinaField(post, "heroImg")}
            className="mt-8 overflow-hidden border-[3px] border-cream bg-panel shadow-[6px_6px_0_var(--color-cyan)]"
          >
            <Image
              priority
              src={post.heroImg}
              alt={post.title ?? ""}
              width={1200}
              height={675}
              className="h-auto w-full object-cover [image-rendering:pixelated]"
            />
          </div>
        )}

        <div
          data-tina-field={tinaField(post, "_body")}
          className="pixel-article prose mt-10 max-w-none p-5 sm:p-8 md:p-10"
        >
          <TinaMarkdown
            content={post._body}
            components={{
              ...components,
            }}
          />
        </div>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t-4 border-cream/10 pt-6">
          <Link
            href="/posts"
            className="pixel-btn pixel-btn--ghost pixel-btn--sm"
          >
            &lt; All posts
          </Link>
          <p className="font-pixel text-[9px] uppercase leading-[1.6] text-cream/60">
            End of post
          </p>
        </footer>
      </article>
    </ErrorBoundary>
  );
}
