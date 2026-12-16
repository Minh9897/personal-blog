"use client";

import React from "react";
import Link from "next/link";
import { tinaField, useTina } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import type {
  FictionQuery,
  FictionQueryVariables,
} from "@/tina/__generated__/types";

interface ClientFictionStoryProps {
  data: FictionQuery;
  variables: FictionQueryVariables;
  query: string;
}

function formatDate(value?: string | null) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }).format(date);
}

export default function FictionStoryClientPage(props: ClientFictionStoryProps) {
  const { data } = useTina({ ...props });
  const story = data.fiction;
  const date = formatDate(story.date);

  return (
    <article className="fic-story">
      <Link href="/fiction" className="fic-story__back">
        ← All stories
      </Link>

      <header className="fic-story__header">
        <p className="fic-kicker">Fiction</p>
        <h1
          data-tina-field={tinaField(story, "title")}
          className="fic-story__title"
        >
          {story.title}
        </h1>
        {story.excerpt && (
          <p
            data-tina-field={tinaField(story, "excerpt")}
            className="fic-story__standfirst"
          >
            {story.excerpt}
          </p>
        )}
        {date && (
          <div className="fic-story__meta">
            <time
              data-tina-field={tinaField(story, "date")}
              dateTime={story.date ?? undefined}
            >
              {date}
            </time>
          </div>
        )}
      </header>

      <div
        data-tina-field={tinaField(story, "_body")}
        className="fic-prose"
      >
        <TinaMarkdown content={story._body} />
      </div>

      <footer className="fic-story__end">
        <Link href="/fiction" className="fic-story__back">
          ← All stories
        </Link>
      </footer>
    </article>
  );
}
