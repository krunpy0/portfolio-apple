"use client";

import { useLanguage } from "@/components/language";
import Image from "next/image";
import { assetPath } from "@/asset-path";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { About } from "@/components/about";
import { Work } from "@/components/work";
import { ProjectCard } from "@/components/project-card";
import { IntroTitle } from "@/components/intro-title";
import { getProjects, contacts } from "@/projects";

export default function Home() {
  const { t, english } = useLanguage();
  return (
    <>
      <section className="hero" data-enter="">
        <div className="wrap intro">
          <div className="intro-copy">
            <IntroTitle />
            <p className="hero__lead">{t("Fullstack-разработчик", "Full-stack developer")}</p>
            <div className="actions">
              <a className="btn btn--primary" href="#projects">{t("Смотреть проекты", "View projects")} <ArrowDown size={19} /></a>
              <a className="btn btn--secondary" href={contacts.telegram} target="_blank" rel="noopener noreferrer">{t("Связаться", "Get in touch")} <ArrowUpRight size={19} /></a>
            </div>
          </div>
          <div className="hero__art">
            <Image src={assetPath("/images/krunpy.jpg")} width={460} height={460} alt={t("Аватар krunpy на GitHub", "krunpy’s GitHub avatar")} preload draggable={false} />
          </div>
        </div>
      </section>
      <Work>
        {getProjects(english).map((project) => <ProjectCard key={project.slug} project={project} />)}
      </Work>
      <About />
    </>
  );
}
