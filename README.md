# Fauna · Urgencias Veterinarias 24H y Especialidades en Bogotá

Sitio web de **Fauna - Urgencias Veterinarias y Especialidades** (Cl. 134 #9-98, Usaquén, Bogotá), construido con **React + Vite + Tailwind CSS v4 + TypeScript**.

## Características principales
- **Urgencias 24H y contacto inmediato:** accesos directos a WhatsApp (`wa.me/573108035953`) y llamada (`310 803 5953`) desde el hero, la barra flotante y el botón rápido móvil/escritorio.
- **Identidad visual real de Fauna:** paleta azul clínico (`#0D254C` / `#0278C1`) + acento naranja Urgencias 24H (`#F27A1A`), tipografías `Plus Jakarta Sans` e `Inter`, y fotografías reales optimizadas en WebP de Google Maps y el emblema oficial de `@faunavetbogota`.
- **Contenido centralizado:** textos, servicios, reseñas verificadas de Google Maps (4.7★ · 247 reseñas), equipo médico y enlaces editables desde `src/config/site.config.ts`.
- **Rendimiento y accesibilidad:** bundle ligero (`~89 KB gzip`), soporte de `prefers-reduced-motion`, contraste WCAG AA verificado y carga bajo demanda del mapa interactivo (Google Maps / Waze).

## Desarrollo local
```bash
npm install
npm run dev
```

## Build de producción
```bash
npm run build
```
Los archivos listos para publicar se generan en `dist/`.
