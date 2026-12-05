// Sello de footer - Hugo Jovel Web (skill sello-footer). Un solo punto del proyecto.
export function SiteFooter({ stack }: { stack: string }) {
  const currentYear = new Date().getFullYear();
  return (
    // SELLO: reemplazar al cierre del pago (solo maquetas de cliente)
    <footer className="site-footer muted small">
      {stack}
      <br />© {currentYear}{" "}
      <a href="https://hugojovelweb.tech/" target="_blank" rel="noopener noreferrer">
        <strong>Hugo Jovel Web</strong>
      </a>
      . Todos los derechos reservados.
    </footer>
  );
}
// Uso en app/layout.tsx:
// <SiteFooter stack="Kodigo Full Stack Jr 36 · Next.js 16 · Supabase · Netlify" />
