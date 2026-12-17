import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Experience from "@/components/Experience";
import { projects, getProject } from "@/content/projects";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const image = p.cover ? `/${p.cover.desktop}` : "/og.jpg";
  return {
    title: p.name,
    description: `${p.category}. ${p.summary}`,
    openGraph: { title: `${p.name} — SALTON`, description: p.summary, images: [image] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getProject(slug)) notFound();
  return <Experience initialSlug={slug} />;
}
