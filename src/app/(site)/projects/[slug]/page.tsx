import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/case-studies";
import { CaseStudyLayout } from "@/components/case-study/CaseStudyLayout";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return notFound();

  return <CaseStudyLayout {...study} />;
}
