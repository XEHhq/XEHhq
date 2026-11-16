import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CopyPrompt } from "@/components/xehkit/copy-prompt";
import { PreviewFrame } from "@/components/xehkit/preview-frame";
import {
  XEHKIT_REPO,
  XEHKIT_PIN,
  findComponent,
  getComponents,
  RepoLink,
} from "../registry";

export const dynamicParams = false;

export function generateStaticParams() {
  return getComponents().map((component) => ({ component: component.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ component: string }>;
}): Promise<Metadata> {
  const { component: slug } = await params;
  const entry = findComponent(slug);
  if (!entry) return { title: "Not found" };
  return {
    title: `${entry.name} | XEHkit`,
    description: `${entry.blurb} Standalone React component from the XEHkit repository.`,
  };
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ component: string }>;
}) {
  const { component: slug } = await params;
  const entry = findComponent(slug);
  if (!entry) notFound();

  return (
    <main className="pt-20">
      <div className="container-site pb-10 pt-16">
        <Link
          href="/xehkit"
          className="r-pill inline-flex items-center gap-1.5 border border-line bg-surface px-3 py-1.5 text-xs text-soft transition-colors hover:text-ink"
        >
          <span className="font-primary">All components</span>
        </Link>
        <p className="font-primary mt-8 text-xs uppercase tracking-[0.3em] text-muted">
          XEHkit / {entry.name}
        </p>
        <h1 className="display-2 font-primary mt-3 text-ink">{entry.blurb}</h1>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <CopyPrompt componentName={entry.name} prompts={entry.prompts} />
          <RepoLink
            label="Source"
            href={`${XEHKIT_REPO}/-/tree/${XEHKIT_PIN}/components/${entry.directory}`}
          />
          <RepoLink
            label="description.md"
            href={`${XEHKIT_REPO}/-/blob/${XEHKIT_PIN}/components/${entry.directory}/description.md`}
          />
        </div>
      </div>

      {/* The element first, the description horizontal below it */}
      <div className="container-site pb-16">
        <PreviewFrame>{entry.preview}</PreviewFrame>
        <p className="mt-3 font-primary text-xs text-faint">
          {entry.previewNote}
        </p>
        <div
          className="xehkit-docs mt-10 border-t border-line pt-8"
          dangerouslySetInnerHTML={{ __html: entry.docsHtml }}
        />
      </div>
    </main>
  );
}
