
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProject, projects } from "@/app/data/project";
import { ProjectDetail } from "@/app/components/project/project-detail";

type Props = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () => {
  return projects.map((project) => ({
    slug: project.slug,
  }));
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  return {
    title: project
      ? `${project.title} | Vivek Vadher`
      : "Project Not Found | Vivek Vadher",
    description: project?.description ?? "Project details.",
  };
}

async function ProjectPageContent({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetail project={project} />;
}

export default function ProjectPage({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <ProjectPageContent params={params} />
    </Suspense>
  );
}
