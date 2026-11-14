import { devdots } from "@/config/site";

/**
 * Featured project: DEVdots, the Linux UI under development.
 * The video frame renders the CDN video once devdots.videoUrl is set,
 * otherwise it shows a placeholder until the upload happens.
 */
export function DevdotsSection() {
  return (
    <section id="devdots" className="scroll-mt-20 border-y border-neutral-200">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
            Featured project
          </p>
          <span className="flex items-center gap-2 rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-600">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neutral-400 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-neutral-600" />
            </span>
            {devdots.status}
          </span>
        </div>

        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-end">
          <h2 className="text-5xl font-semibold tracking-tight sm:text-6xl">
            {devdots.name}
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-neutral-500 lg:justify-self-end">
            {devdots.description}
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50">
          {devdots.videoUrl ? (
            <video
              className="aspect-video w-full object-cover"
              src={devdots.videoUrl}
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center gap-5">
              <span className="flex items-center gap-2" aria-hidden>
                <span className="h-3 w-3 rounded-full border border-neutral-300 bg-white" />
                <span className="h-3 w-3 rounded-full border border-neutral-300 bg-neutral-200" />
                <span className="h-3 w-3 rounded-full bg-neutral-950" />
              </span>
              <p className="text-sm text-neutral-500">
                Demo video coming soon
              </p>
              <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">
                {devdots.name} in motion
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
