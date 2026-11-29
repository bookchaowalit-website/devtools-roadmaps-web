import type { Metadata } from "next";
import { socialCard } from "../../../lib/social-card";
import { notFound } from "next/navigation";
import { DetailView, SITE, splitBody } from "@/components/roadmap-views";
import { getAllRoadmaps, getRoadmapBySlug } from "@/lib/mdx";

// Every roadmap is prebuilt; any other slug is a 404 without touching the file system.
export const dynamicParams = false;

export async function generateStaticParams() {
  const roadmaps = await getAllRoadmaps();
  return roadmaps.map((roadmap) => ({ slug: roadmap.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const roadmap = await getRoadmapBySlug((await params).slug);
  if (!roadmap) return {};
  const description = splitBody(roadmap.content).summary || undefined;
  return {
    title: roadmap.title,
    description,
    alternates: { canonical: "/roadmaps/" + roadmap.slug },
    openGraph: { type: "website", url: `${SITE}/roadmaps/${roadmap.slug}`, title: roadmap.title, description: description, siteName: "Bookchaowalit", ...socialCard(SITE).openGraph },
    twitter: { ...socialCard(SITE).twitter, title: roadmap.title, description: description },
  };
}

export default async function RoadmapPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const roadmap = await getRoadmapBySlug(slug);
  if (!roadmap) notFound();
  return <DetailView roadmap={roadmap} all={await getAllRoadmaps()} />;
}
