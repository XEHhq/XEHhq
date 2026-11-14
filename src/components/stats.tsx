import { stats } from "@/config/site";

/**
 * Stats row. The numbers describe this site, not the organization, because
 * the content brief forbids inventing adoption or release claims.
 */
export function Stats() {
  return (
    <section className="border-t border-line">
      <div className="container-site py-20">
        <p className="font-primary text-xs uppercase tracking-[0.3em] text-muted">
          {stats.caption}
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.items.map((item) => (
            <div
              key={item.label}
              className="r-stat border border-line p-6"
            >
              <dt className="order-2 mt-3 text-sm text-muted">
                {item.label}
              </dt>
              <dd className="display-2 font-primary order-1 text-ink">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
