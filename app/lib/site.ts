/**
 * URL pública do site, usada em links absolutos (Open Graph, sitemap, robots).
 *
 * Ordem de prioridade:
 * 1. NEXT_PUBLIC_SITE_URL: defina quando tiver um domínio próprio.
 * 2. VERCEL_PROJECT_PRODUCTION_URL: preenchida automaticamente pela Vercel.
 * 3. localhost, para desenvolvimento.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteName = "Eduardo Porangaba";

export const siteDescription =
  "Portfólio de Eduardo Porangaba: desenvolvimento web com React, TypeScript e Next.js, além de suporte e infraestrutura de T.I.";
