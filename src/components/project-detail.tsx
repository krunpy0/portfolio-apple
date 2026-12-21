"use client";

import { useLanguage } from "@/components/language";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ProductLink } from "@/components/project-card";
import { Gallery } from "@/components/gallery";
import { SocialIcon } from "@/components/icons";
import { getProjects } from "@/projects";

export function ProjectDetail({ slug }: { slug: string }) {
  const { t, english } = useLanguage();
  const projects = getProjects(english);
  const project = projects.find((entry) => entry.slug === slug)!;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <section className={"detail hero " + project.slug} data-enter="">
      <div className="wrap">
        <Link href="/#projects" className="back-link"><ArrowLeft size={18} />{t("Все проекты", "All projects")}</Link>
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
                <div><dt>{t("Моя роль", "My role")}</dt><dd>{project.role}</dd></div>
                <div><dt>{t("Стек", "Tech stack")}</dt><dd>{project.stack.join(" · ")}</dd></div>
              </dl>
            </div>
          </div>
          <Gallery slides={project.slides} name={project.name} />
        </div>
        <div className="project-notes">
          <section>
            <h2>{project.slug === "f1-notify-bot" ? t("Мой вклад", "My contribution") : t("Как появился проект", "How it started")}</h2>
            <p>{project.story}</p>
          </section>
          <section>
            <h2>{t("Как это устроено", "Under the hood")}</h2>
            <p>{project.technical}</p>
          </section>
        </div>
        <Link className="next-project" prefetch={false} href={"/projects/" + next.slug + "/"}>
          <span>{t("Следующий проект", "Next project")}</span>
          <strong>{next.name} <ArrowRight /></strong>
        </Link>
      </div>
    </section>
  );
}
