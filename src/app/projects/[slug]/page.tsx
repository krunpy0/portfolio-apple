import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/projects";
import { ProjectDetail } from "@/components/project-detail";
import "./project.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

async function getProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((entry) => entry.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { name, tagline, slides } = await getProject(props);
  const info = { title: name + " | krunpy", description: tagline, images: process.env.SITE_URL ? [slides[0].src] : undefined };
  return {
    title: name,
    description: tagline,
    openGraph: { ...info, type: "website", locale: "ru_RU" },
    twitter: { ...info, card: "summary_large_image" },
  };
}

export default async function ProjectPage(props: Props) {
  const project = await getProject(props);
  return <ProjectDetail slug={project.slug} />;
}
