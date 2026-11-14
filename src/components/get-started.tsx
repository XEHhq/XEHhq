import { getStarted } from "@/config/site";

/**
 * Get-started section with the command block.
 */
export function GetStarted() {
  return (
    <section className="border-t border-neutral-200">
      <div className="container-site py-20">
        <h2 className="display-2 font-primary text-neutral-950">
          {getStarted.heading}
        </h2>
        <p className="mt-4 max-w-md leading-relaxed text-neutral-500">
          {getStarted.body}
        </p>

        <div className="r-code mt-10 max-w-2xl border border-neutral-200 bg-neutral-950 p-6">
          <ol className="flex flex-col gap-3">
            {getStarted.commands.map((command) => (
              <li
                key={command}
                className="font-primary flex items-center gap-3 text-sm text-neutral-100"
              >
                <span aria-hidden className="text-neutral-500">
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
