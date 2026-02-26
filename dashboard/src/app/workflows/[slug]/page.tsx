import Link from "next/link";
import { loadWorkflows } from "@/lib/workflows";
import { notFound } from "next/navigation";
import WorkflowDetailClient from "./workflow-detail-client";

export function generateStaticParams() {
  return loadWorkflows().map((w) => ({ slug: w.slug }));
}

export default async function WorkflowDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const workflows = loadWorkflows();
  const wf = workflows.find((w) => w.slug === slug);

  if (!wf) return notFound();

  return (
    <div>
      <Link
        href="/workflows"
        className="text-sm text-gray-500 hover:text-gray-700 mb-4 inline-block"
      >
        ← Back to Workflows
      </Link>

      <h1 className="text-2xl font-bold mb-1 text-gray-900">{wf.title}</h1>

      <WorkflowDetailClient wf={wf} />
    </div>
  );
}
