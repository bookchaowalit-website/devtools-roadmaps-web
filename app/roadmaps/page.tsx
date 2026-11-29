import type { Metadata } from "next";
import { socialCard } from "../../lib/social-card";
import { IndexView, SITE } from "@/components/roadmap-views";
import { getAllRoadmaps } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "All roadmaps",
  description: "Search every career learning roadmap by stage, prerequisite or level.",
  alternates: { canonical: "/roadmaps" },
  openGraph: { type: "website", url: `${SITE}/roadmaps`, title: "All roadmaps", description: "Search every career learning roadmap by stage, prerequisite or level.", siteName: "Bookchaowalit", ...socialCard(SITE).openGraph },
  twitter: { ...socialCard(SITE).twitter, title: "All roadmaps", description: "Search every career learning roadmap by stage, prerequisite or level." },
};

type Search = { q?: string | string[]; level?: string | string[] };
const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";

export default async function RoadmapsPage({ searchParams }: { searchParams: Promise<Search> }) {
  const params = await searchParams;
  return <IndexView roadmaps={await getAllRoadmaps()} query={first(params.q).trim().slice(0, 100)} level={first(params.level)} />;
}
