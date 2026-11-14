import { getStarted } from "@/config/site";

/**
 * Get-started section with the command block.
 */
export function GetStarted() {
  return (
    <section className="border-t border-line">
      <div className="container-site py-20">
        <h2 className="display-2 font-primary text-ink">
          {getStarted.heading}
        </h2>
        <p className="mt-4 max-w-md leading-relaxed text-muted">
          {getStarted.body}
        </p>

        <div className="r-code mt-10 max-w-2xl border border-line bg-invert p-6">
          <ol className="flex flex-col gap-3">
            {getStarted.commands.map((command) => (
              <li
                key={command}
                className="font-primary flex items-center gap-3 text-sm text-on-invert"
              >
                <span aria-hidden className="text-on-invert-soft">
                  $
                </span>
                {command}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
