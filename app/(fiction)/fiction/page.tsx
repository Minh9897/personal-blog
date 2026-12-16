import type { Metadata } from "next";
import client from "@/tina/__generated__/client";
import FictionIndexClientPage from "./client-page";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Stories",
};

export default async function FictionIndexPage() {
  const result = await client.queries.fictionConnection({ sort: "date" });
  return <FictionIndexClientPage {...result} />;
}
