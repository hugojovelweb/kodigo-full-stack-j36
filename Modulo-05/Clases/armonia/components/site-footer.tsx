import { cacheLife } from "next/cache";

/**
 * Sello de footer (skill sello-footer).
 * Línea 1: stack del proyecto. Línea 2: © {año} Hugo Jovel Web.
 *
 * Next.js 16 con cacheComponents prohíbe `new Date()` en el prerender, salvo
 * que se capture con "use cache". El año se calcula (nunca va escrito a mano)
 * y se renueva como máximo cada día.
 */
export async function SiteFooter({ stack }: { stack: string }) {
  "use cache";
  cacheLife("days");

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-noche px-6 py-8 text-center text-sm leading-relaxed text-marfil/60">
      {stack}
      <br />© {currentYear}{" "}
      <a
        href="https://hugojovelweb.tech/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-marfil underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ambar"
      >
        <strong>Hugo Jovel Web</strong>
      </a>
      . Todos los derechos reservados.
    </footer>
  );
}
