import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudyPage } from "@/components/site/case-study-page";
import { PORTFOLIO_PROJECTS } from "@/data/mefthe-content";

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = PORTFOLIO_PROJECTS.find((item) => item.id === id);

  if (!project) {
    return { title: "Project Not Found | Mefthe Tech" };
  }

  return {
    title: `${project.title} | Mefthe Tech`,
    description: project.summary,
  };
}

export default async function CaseStudyRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = PORTFOLIO_PROJECTS.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  return <CaseStudyPage project={project} />;
}
