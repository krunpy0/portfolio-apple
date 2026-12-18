import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/projects";
import { ProductLink } from "@/components/project-card";
import { Gallery } from "@/components/gallery";
import { SocialIcon } from "@/components/icons";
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
  const info = { title: name + " — krunpy", description: tagline, images: process.env.SITE_URL ? [slides[0].src] : undefined };
  return {
    title: name,
    description: tagline,
    openGraph: { ...info, type: "website", locale: "ru_RU" },
    twitter: { ...info, card: "summary_large_image" },
  };
}

export default async function ProjectPage(props: Props) {
  const project = await getProject(props);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <section className={"detail hero " + project.slug} data-enter="">
      <div className="wrap">
        <Link href="/#projects" className="back-link"><ArrowLeft size={18} />Все проекты</Link>
        <div className="detail-grid">
          <div className="summary">
            <h1>{project.name}</h1>
            <p className="tagline">{project.tagline}</p>
            <div className="actions">
              <ProductLink project={project} primary />
              {project.product && (
                <a className="btn btn--secondary" href={project.repo} target="_blank" rel="noopener noreferrer">
                  <SocialIcon name="github" size={18} />GitHub <ArrowUpRight size={17} />
                </a>
              )}
            </div>
            <div className="description">
              <p>{project.description}</p>
              <dl>
                <div><dt>Моя роль</dt><dd>{project.role}</dd></div>
                <div><dt>Стек</dt><dd>{project.stack.join(" · ")}</dd></div>
              </dl>
            </div>
          </div>
          <Gallery slides={project.slides} name={project.name} />
        </div>
        <Link className="next-project" prefetch={false} href={"/projects/" + next.slug + "/"}>
          <span>Следующий проект</span>
          <strong>{next.name} <ArrowRight /></strong>
        </Link>
      </div>
    </section>
  );
}
