import { siteConfig } from "@/config/site.config";

export function Showcase() {
  const { showcase } = siteConfig;
  const [featured, second, ...rest] = showcase.items;

  return (
    <section id="servicios" className="bg-surface-light py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#0A4D7C] uppercase">
            {showcase.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-surface-dark">
            {showcase.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-surface-dark/75">
            {showcase.subtitle}
          </p>
        </div>

        {/* Fila 1: bloque grande + bloque mediano */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <article className="group flex flex-col overflow-hidden rounded-[20px] border border-surface-dark/10 bg-white shadow-[0_14px_34px_-22px_rgba(13,37,76,0.22)] lg:col-span-7">
            <div className="overflow-hidden bg-surface-dark/5">
              <img
                src={featured.image.src}
                srcSet={featured.image.srcSet}
                sizes={featured.image.sizes}
                width={featured.image.width}
                height={featured.image.height}
                alt={featured.image.alt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: featured.image.objectPosition }}
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-surface-dark">
                  {featured.category}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-surface-dark">
                  {featured.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-surface-dark/78 sm:text-base">
                  {featured.description}
                </p>
              </div>
            </div>
          </article>

          <article className="group flex flex-col overflow-hidden rounded-[20px] border border-surface-dark/10 bg-white shadow-[0_14px_34px_-22px_rgba(13,37,76,0.22)] lg:col-span-5">
            <div className="overflow-hidden bg-surface-dark/5">
              <img
                src={second.image.src}
                srcSet={second.image.srcSet}
                sizes={second.image.sizes}
                width={second.image.width}
                height={second.image.height}
                alt={second.image.alt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: second.image.objectPosition }}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] lg:aspect-[16/11]"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <span className="inline-block rounded-full bg-[#0278C1]/12 px-3 py-1 text-xs font-bold text-[#0A4D7C]">
                  {second.category}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-surface-dark sm:text-2xl">
                  {second.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-surface-dark/78 sm:text-base">
                  {second.description}
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Fila 2: 3 tarjetas equilibradas */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {rest.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-[20px] border border-surface-dark/10 bg-white shadow-[0_14px_34px_-22px_rgba(13,37,76,0.22)]"
            >
              <div className="overflow-hidden bg-surface-dark/5">
                <img
                  src={item.image.src}
                  srcSet={item.image.srcSet}
                  sizes={item.image.sizes}
                  width={item.image.width}
                  height={item.image.height}
                  alt={item.image.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: item.image.objectPosition }}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="inline-block w-fit rounded-full bg-[#0278C1]/10 px-3 py-1 text-xs font-bold text-[#0A4D7C]">
                  {item.category}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-surface-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-surface-dark/78">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
