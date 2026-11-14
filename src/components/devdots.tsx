import { devdots } from "@/config/site";

export function DevdotsSection() {
  return (
    <section id="devdots" className="scroll-mt-20 border-t border-neutral-200">
      <div className="container-site py-24">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-display text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
            Featured project
          </p>
          <span className="pill inline-flex items-center gap-2 border border-neutral-200 py-1.5 pl-2 pr-4 text-xs font-medium text-neutral-600">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neutral-400 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-neutral-600" />
            </span>
            {devdots.status}
          </span>
        </div>

        <h2 className="display-2 font-display mt-8 max-w-4xl font-semibold">
          <span className="text-neutral-950">{devdots.name}.</span>{" "}
          <span className="text-neutral-400">Our Linux UI, built in the open.</span>
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-end">
          <p className="max-w-md text-base leading-relaxed text-neutral-500 lg:col-span-4">
            {devdots.description}
          </p>
          <p className="text-sm leading-relaxed text-neutral-400 lg:col-span-4">
            We will publish the video here once the site is live and the CDN
            copy is ready. The build in progress focuses on defaults that stay
            out of your way.
          </p>
        </div>

        <div className="frame mt-14 overflow-hidden border border-neutral-200 bg-neutral-50">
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
              <p className="font-display text-[0.65rem] uppercase tracking-[0.3em] text-neutral-400">
                {devdots.name} in motion
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
