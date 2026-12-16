import type { Metadata } from "next";
import { notFound } from "next/navigation";
import client from "@/tina/__generated__/client";
import FictionStoryClientPage from "./client-page";

export const revalidate = 300;

type Params = { slug: string };

async function getStoryResult(slug: string) {
  try {
    return await client.queries.fiction({
      relativePath: `${slug}.mdx`,
    });
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const result = await getStoryResult(slug);
  const story = result?.data?.fiction;
  if (!story?.title) return {};
  return {
    title: story.title,
    description: story.excerpt ?? undefined,
  };
}

export default async function FictionStoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const result = await getStoryResult(slug);
  if (!result?.data?.fiction) notFound();

  return <FictionStoryClientPage {...result} />;
}

export async function generateStaticParams() {
  const result = await client.queries.fictionConnection();
  return (result.data?.fictionConnection?.edges ?? [])
    .map((edge) => edge?.node?._sys)
    .filter((sys): sys is NonNullable<typeof sys> => Boolean(sys))
    .map((sys) => ({
      slug:
        sys.breadcrumbs?.join("/") ?? sys.filename.replace(/\.mdx$/, ""),
    }));
}
