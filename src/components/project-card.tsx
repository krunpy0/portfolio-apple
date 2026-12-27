"use client";

import { useLanguage } from "@/components/language";
import Link from "next/link";
import Image from "next/image";
import { assetPath } from "@/asset-path";
import { ArrowUpRight, BatteryFull, ChevronRight, Signal, Wifi } from "lucide-react";
import type { Project, Slide } from "@/projects";
import { SocialIcon } from "./icons";

function Phone({ screen }: {screen: Slide}) {
  return (
    <div className="phone">
      <div className="screen">
        <div className="status-bar">
          <span>9:41</span><i />
          <div><Signal fill="currentColor" /><Wifi /><BatteryFull /></div>
        </div>
        <Image width={824} height={1830} src={assetPath(screen.src)} alt={screen.alt} />
      </div>
    </div>
  );
}

function Preview({ project }: {project: Project}) {
  const [first, second] = project.slides;
  switch (project.slug) {
    case "moodila":
      return <div className="phones"><Phone screen={first} /><Phone screen={second} /></div>;
    case "scaninn":
    case "deti-apofeoza":
      return (
        <div className="browser-frame">
          <div className="browser-bar"><i /><i /><i /></div>
          {project.slug === "deti-apofeoza"
            ? <Image src={assetPath(second.src)} width={1920} height={1080} alt={second.alt} />
            : <Image src={assetPath(first.src)} width={1536} height={960} alt={first.alt} />}
        </div>
      );
    default:
      return (
        <div className="message">
          <div className="chat-title"><SocialIcon name="telegram" size={24} /> F1 Notify Bot</div>
          <Image src={assetPath(first.src)} width={441} height={568} alt={first.alt} />
        </div>
      );
  }
}

export function ProductLink({ project, primary = false }: {project: Project; primary?: boolean}) {
  const { t } = useLanguage();
  return (
    <a className={primary ? "btn btn--primary" : "text-link"} href={project.product?.url ?? project.repo}
      target="_blank" rel="noopener noreferrer">
      {project.product?.label ?? t("Открыть GitHub", "View on GitHub")} <ArrowUpRight size={18} />
    </a>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const href = "/projects/" + project.slug + "/";
  return (
    <article className={"project " + project.slug}>
      <div className="project-copy">
        <h3>
          <Link href={href} prefetch={false}>
            {project.slug === "moodila" && <Image width={56} height={56} src={assetPath("/images/moodila/icon.png")} alt="" />}
            {project.name}
          </Link>
        </h3>
        <p>{project.tagline}</p>
        {project.slug === "f1-notify-bot" && <span className="role">{project.role}</span>}
        <div className="actions">
          <Link href={href} prefetch={false} className="btn btn--primary" aria-label={t("О проекте ", "About ") + project.name}>
            {t("О проекте", "About project")} <ChevronRight size={18} />
          </Link>
          <ProductLink project={project} />
        </div>
      </div>
      <Link className="product-preview" href={href} prefetch={false} tabIndex={-1} aria-label={t("Посмотреть ", "Preview ") + project.name}>
        <Preview project={project} />
      </Link>
    </article>
  );
}
