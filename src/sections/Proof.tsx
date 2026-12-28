import { ExternalLink, Star } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function Proof() {
  const { proof, contact } = siteConfig;

  return (
    <section id="resenas" className="bg-surface-light py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0A4D7C] uppercase">
              {proof.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-surface-dark">
              {proof.title}
            </h2>
            <p className="mt-3 text-base text-surface-dark/75">{proof.subtitle}</p>
          </div>
          <a
            href={contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-surface-dark/18 bg-white px-4 py-2 text-sm font-semibold text-surface-dark transition-colors hover:border-surface-dark/35 hover:bg-surface-dark/4"
          >
            <span>Ver {contact.reviewCount} reseñas en Google</span>
            <ExternalLink className="h-4 w-4 text-[#0278C1]" aria-hidden="true" />
          </a>
        </div>

        {/* 3 reseñas reales de Google Maps */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {proof.testimonials.map((t) => (
            <figure
              key={t.id}
              className="flex flex-col justify-between rounded-[20px] border border-surface-dark/10 bg-white p-6 shadow-[0_14px_34px_-22px_rgba(13,37,76,0.2)]"
            >
              <div>
                <div className="flex items-center gap-1" aria-label={`${t.rating} de 5 estrellas`}>
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#F27A1A] text-[#C65300]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-surface-dark/88 sm:text-[15px]">
                  “{t.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-6 border-t border-surface-dark/8 pt-4">
                <p className="font-display text-sm font-bold text-surface-dark">{t.name}</p>
                <p className="text-xs text-surface-dark/68">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Franja del equipo médico real */}
        <div className="mt-10 grid items-center gap-8 overflow-hidden rounded-[24px] border border-surface-dark/10 bg-white p-6 shadow-[0_18px_42px_-24px_rgba(13,37,76,0.22)] lg:grid-cols-12 lg:p-8">
          <div className="overflow-hidden rounded-[18px] bg-surface-dark/5 lg:col-span-5">
            <img
              src={proof.team.image.src}
              srcSet={proof.team.image.srcSet}
              sizes={proof.team.image.sizes}
              width={proof.team.image.width}
              height={proof.team.image.height}
              alt={proof.team.image.alt}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: proof.team.image.objectPosition }}
              className="aspect-[5/4] w-full object-cover"
            />
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0A4D7C] uppercase">
              Equipo médico Fauna
            </p>
            <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight text-surface-dark sm:text-3xl">
              {proof.team.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-surface-dark/78 sm:text-base">
              {proof.team.description}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {proof.team.members.map((member) => (
                <div
                  key={member.id}
                  className="rounded-[16px] border border-surface-dark/10 bg-surface-light p-4"
                >
                  <p className="font-display text-sm font-bold text-surface-dark">
                    {member.name}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#0A4D7C]">
                    {member.role}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-surface-dark/75">
                    {member.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
