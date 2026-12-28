import { ArrowRight, Check } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site.config";
import { MagneticButton } from "@/components/fx/MagneticButton";

export function Offer() {
  const { offer } = siteConfig;

  return (
    <section
      id="atencion"
      className="border-y border-surface-dark/8 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#0A4D7C] uppercase">
            {offer.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-surface-dark">
            {offer.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-surface-dark/75">
            {offer.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {offer.plans.map((plan) => {
            const isFeatured = Boolean(plan.featured);
            return (
              <article
                key={plan.id}
                className={`flex flex-col rounded-[22px] p-7 transition-transform duration-300 ${
                  isFeatured
                    ? "bg-surface-dark text-white shadow-[0_28px_60px_-24px_rgba(13,37,76,0.45)] ring-2 ring-accent/80 lg:-translate-y-2"
                    : "border border-surface-dark/12 bg-surface-light text-surface-dark"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      isFeatured
                        ? "bg-accent text-surface-dark"
                        : "bg-[#0278C1]/12 text-[#0A4D7C]"
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight">
                  {plan.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isFeatured ? "text-white/80" : "text-surface-dark/75"
                  }`}
                >
                  {plan.subtitle}
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-snug">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isFeatured ? "text-[#FFB06B]" : "text-[#0278C1]"
                        }`}
                        aria-hidden="true"
                      />
                      <span className={isFeatured ? "text-white/92" : "text-surface-dark/88"}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <MagneticButton
                    href={whatsappLink(plan.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full rounded-full px-5 py-3 text-sm font-bold ${
                      isFeatured
                        ? "bg-accent text-surface-dark hover:brightness-105"
                        : "bg-surface-dark text-white hover:bg-[#163A70]"
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
