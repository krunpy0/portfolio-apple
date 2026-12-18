import Image from "next/image";
import { assetPath } from "@/asset-path";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { About } from "@/components/about";
import { Work } from "@/components/work";
import { ProjectCard } from "@/components/project-card";
import { IntroTitle } from "@/components/intro-title";
import { projects, contacts } from "@/projects";

export default function Home() {
  return (
    <>
      <section className="hero" data-enter="">
        <div className="wrap intro">
          <div className="intro-copy">
            <IntroTitle />
            <p className="hero__lead">Fullstack-разработчик</p>
            <div className="actions">
              <a className="btn btn--primary" href="#projects">Смотреть проекты <ArrowDown size={19} /></a>
              <a className="btn btn--secondary" href={contacts.telegram} target="_blank" rel="noopener noreferrer">Связаться <ArrowUpRight size={19} /></a>
            </div>
          </div>
          <div className="hero__art">
            <Image src={assetPath("/images/krunpy.jpg")} width={460} height={460} alt="Аватар krunpy на GitHub" preload draggable={false} />
          </div>
        </div>
      </section>
      <Work>
        {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </Work>
      <About />
    </>
  );
}
