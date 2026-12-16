"use client";

import React from "react";
import Link from "next/link";
import { tinaField, useTina } from "tinacms/dist/react";
import type {
  FictionConnectionQuery,
  FictionConnectionQueryVariables,
} from "@/tina/__generated__/types";

interface ClientFictionIndexProps {
  data: FictionConnectionQuery;
  variables: FictionConnectionQueryVariables;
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

export default function FictionIndexClientPage(props: ClientFictionIndexProps) {
  const { data } = useTina({ ...props });
  const stories = (data?.fictionConnection?.edges ?? [])
    .map((edge) => edge?.node)
    .filter((node): node is NonNullable<typeof node> => Boolean(node))
    .sort((a, b) => new Date(b.date ?? 0).getTime() - new Date(a.date ?? 0).getTime());

  return (
    <div className="fic-shell-inner">
      <header className="fic-masthead">
        <div>
          <p className="fic-kicker">The Margin · Fiction</p>
          <h1>Stories</h1>
        </div>
        <p className="fic-masthead__note">
          Short fiction, fragments, and other lies told on purpose. {stories.length}{" "}
          {stories.length === 1 ? "piece" : "pieces"} so far.
        </p>
      </header>

      {stories.length === 0 ? (
        <p className="fic-empty">No stories yet. The first page is still blank.</p>
      ) : (
        <ol className="fic-stories">
          {stories.map((story, index) => {
            const slug =
              story._sys.breadcrumbs?.join("/") ??
              story._sys.filename.replace(/\.mdx$/, "");
            return (
              <li key={story.id} className="fic-story-row">
                <span className="fic-story-row__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 data-tina-field={tinaField(story, "title")}>
                    <Link href={`/fiction/${slug}`}>{story.title}</Link>
                  </h2>
                  {story.excerpt && (
                    <p
                      data-tina-field={tinaField(story, "excerpt")}
                      className="fic-story-row__excerpt"
                    >
                      {story.excerpt}
                    </p>
                  )}
                </div>
                <time
                  data-tina-field={tinaField(story, "date")}
                  className="fic-story-row__meta"
                  dateTime={story.date ?? undefined}
                >
                  {formatDate(story.date)}
                </time>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
