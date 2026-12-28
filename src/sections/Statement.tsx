import { siteConfig } from "@/config/site.config";
import { CountUp } from "@/components/fx/CountUp";
import { SpotlightArea } from "@/components/fx/SpotlightArea";

export function Statement() {
  const { statement } = siteConfig;

  return (
    <section className="bg-surface-dark text-white">
      <SpotlightArea color="#0278C1" size={480} intensity={24}>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#FFB06B] uppercase">
                {statement.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
                {statement.text}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80">
                {statement.subtext}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1 lg:gap-5">
              {statement.stats.map((stat) => (
                <div
                  key={stat.id}
                  className="rounded-[20px] border border-white/12 bg-white/6 px-5 py-4 backdrop-blur-xs"
                >
                  <p className="font-display text-3xl font-extrabold tracking-tight text-[#FFB06B] sm:text-4xl">
                    <CountUp
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </p>
                  <p className="mt-1.5 text-sm leading-snug text-white/85">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SpotlightArea>
    </section>
  );
}
