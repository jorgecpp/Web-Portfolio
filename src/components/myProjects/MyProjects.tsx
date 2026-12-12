import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import Image from "next/image";
import { technologiesByName } from "@/src/data/categories";
import { projects } from "@/src/data/projects";
import { Reveal } from "../shared/Reveal";

function ProjectTechnology({ name, children }: { name: string; children?: ReactNode }) {
  const technology = technologiesByName.get(name);
  if (!technology) return children ?? name;

  const { icon: Icon, color } = technology;
  return (
    <span className="inline-flex items-center gap-1.5 align-baseline">
      <span className="inline-flex rounded bg-[var(--rapid-bg)] p-0.5">
        <Icon size={14} color={color} aria-hidden="true" />
      </span>
      {children ?? name}
    </span>
  );
}

export async function MyProjects() {
  const t = await getTranslations("Projects");

  return (
    <section id="proyectos" tabIndex={-1} aria-labelledby="proyectos-title" className="editorial-section theme-projects">
      <div className="editorial-container">
        <span id="projects" className="anchor-alias" aria-hidden="true" />
        {/* Encabezado */}
        <Reveal className="section-intro">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 id="proyectos-title">{t("title")}</h2>
          <p className="mt-5 max-w-2xl text-lg editorial-muted">
            {t("intro")}
          </p>
        </Reveal>

        {/* Proyectos */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal
              key={project.title}
              as="article"
              delay={index * 0.06}
              className="project-card flex min-w-0 flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[var(--kubfu-surface)]">
                <Image
                  src={project.image}
                  alt={t("screenshot", { project: project.title })}
                  fill
                  sizes="(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 94vw"
                  className="project-preview object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-3 leading-7 text-[var(--kubfu-muted)]">
                  {t.rich(project.descriptionKey, {
                    nextjs: (text) => <ProjectTechnology name="Next.js">{text}</ProjectTechnology>,
                    nestjs: (text) => <ProjectTechnology name="NestJS">{text}</ProjectTechnology>,
                    prisma: (text) => <ProjectTechnology name="Prisma">{text}</ProjectTechnology>,
                    postgresql: (text) => <ProjectTechnology name="PostgreSQL">{text}</ProjectTechnology>,
                  })}
                </p>

                <div className="my-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[var(--kubfu-surface)] px-3 py-1 text-sm text-[var(--kubfu-brown)]"
                    >
                      <ProjectTechnology name={tech} />
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-[var(--paper-line)] pt-4">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-[var(--rapid-bg)] px-4 py-2.5 font-semibold text-[var(--rapid-text)] hover:bg-[var(--rapid-blue)]"
                    >
                      {t("demo")}
                    </a>
                  )}

                  {project.isPrivate ? (
                    <span className="text-sm text-[var(--kubfu-muted)]">
                      {t("private")}
                    </span>
                  ) : project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-[var(--paper-line)] px-4 py-2 hover:underline"
                    >
                      {t("code")}
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
