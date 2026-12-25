import type { MetadataRoute } from "next";
import { readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

// Gerado no build a partir das pastas de app/: página nova entra sozinha.
// /promo fica fora (noindex de propósito).
function paginas(dir: string, prefixo: string): string[] {
  const base = join(process.cwd(), "app", dir);
  return readdirSync(base, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !/^[_[(]/.test(d.name))
    .filter((d) => existsSync(join(base, d.name, "page.tsx")))
    .map((d) => `${prefixo}/${d.name}`)
    .sort();
}

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...paginas("", ""), ...paginas("p", "/p")].map((p) => ({
    url: `https://www.luqsys.com.br${p || "/"}`,
  }));
}
