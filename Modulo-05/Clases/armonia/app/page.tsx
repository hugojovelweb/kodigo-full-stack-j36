import Link from "next/link";
import { Headphones, Mic, Music } from "lucide-react";
import { BgVideo } from "@/components/bg-video";
import { FeatureBlock } from "@/components/feature-block";
import { Reveal } from "@/components/reveal";

const pasos = [
  { icon: Music, titulo: "Aprende", texto: "Con un profesor que te acompaña en cada clase." },
  { icon: Headphones, titulo: "Practica", texto: "Con un plan semanal que sí puedes cumplir." },
  { icon: Mic, titulo: "Preséntate", texto: "Toca en vivo con tu grupo cada trimestre." },
];

const testimonios = [
  {
    nombre: "Daniela Menjívar",
    ciudad: "Santa Tecla",
    texto:
      "Llegué sin saber leer una partitura. A los tres meses toqué mi primera canción completa en el recital.",
  },
  {
    nombre: "Carlos Alvarado",
    ciudad: "San Miguel",
    texto:
      "Mi hijo practica solo porque las clases son cortas y con canciones que le gustan. Eso no lo logré en otra academia.",
  },
  {
    nombre: "Rosa Hernández",
    ciudad: "Santa Ana",
    texto:
      "Trabajo todo el día y aun así avanzo: las clases en línea me dejan estudiar desde la casa, sin tráfico.",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero: imagen de respaldo + video encima, sin overlay de color */}
      <section className="relative isolate flex min-h-svh flex-col overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero.jpg"
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <BgVideo src="/videos/hero.mp4" />

        <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pt-16 text-center md:text-left">
          <h1 className="font-display text-5xl leading-[1.05] [text-shadow:0_2px_24px_rgb(0_0_0/0.45)] sm:text-6xl lg:text-8xl">
            Aprende música con quien la vive.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-marfil/85 [text-shadow:0_1px_12px_rgb(0_0_0/0.5)] md:mx-0 md:text-xl">
            Clases de guitarra, piano, violín y batería para niños, jóvenes y adultos. En San
            Salvador y en línea.
          </p>
          <div className="mt-10 flex justify-center md:justify-start">
            <Link
              href="#inscripcion"
              className="inline-flex items-center rounded-full bg-ambar px-8 py-4 text-lg font-medium text-noche transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marfil"
            >
              Reserva tu clase de prueba
            </Link>
          </div>
        </div>

        <ul className="relative mx-auto grid w-full max-w-6xl grid-cols-3 gap-3 px-6 pb-10 pt-12 text-center md:text-left">
          {pasos.map(({ icon: Icon, titulo, texto }) => (
            <li key={titulo} className="flex flex-col items-center gap-2 md:items-start">
              <Icon aria-hidden="true" className="size-7 text-ambar" />
              <span className="text-base font-medium sm:text-lg">{titulo}</span>
              <span className="hidden max-w-60 text-sm text-marfil/75 sm:block">{texto}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Funciones en zigzag */}
      <section id="clases" className="mx-auto max-w-6xl space-y-24 px-6 py-24 md:space-y-32 md:py-32">
        <FeatureBlock
          video="/videos/funcion-1.mp4"
          title="Clases uno a uno, a tu ritmo."
          text="Elige guitarra, piano, violín o batería. Tu profesor arma el plan según lo que quieres tocar, no según un libro."
          cta="Ver instrumentos"
          href="#inscripcion"
        />
        <FeatureBlock
          reversed
          video="/videos/funcion-2.mp4"
          title="Toca con otros, sube al escenario."
          text="Cada trimestre armamos bandas por nivel y cerramos con un recital abierto al público. Se aprende más cuando alguien más depende de tu parte."
          cta="Unirme a un ensamble"
          href="#inscripcion"
        />
      </section>

      {/* Testimonios */}
      <section id="testimonios" className="mx-auto max-w-6xl px-6 pb-24 md:pb-32">
        <Reveal>
          <h2 className="max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
            Lo que cuentan nuestros alumnos.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonios.map((t) => (
            <Reveal key={t.nombre}>
              <figure className="h-full rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
                <blockquote className="leading-relaxed text-marfil/90">“{t.texto}”</blockquote>
                <figcaption className="mt-6 text-sm text-marfil/65">
                  <span className="block font-medium text-marfil">{t.nombre}</span>
                  {t.ciudad}, El Salvador
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Llamado a la acción final: video del hero de fondo */}
      <section
        id="inscripcion"
        className="relative isolate flex min-h-[28rem] items-center justify-center overflow-hidden px-6 py-24 text-center"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <BgVideo src="/videos/hero.mp4" />
        <Reveal className="relative max-w-3xl">
          <h2 className="font-display text-4xl leading-tight [text-shadow:0_2px_24px_rgb(0_0_0/0.45)] sm:text-6xl">
            Tu primera clase es gratis.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-marfil/85 [text-shadow:0_1px_12px_rgb(0_0_0/0.5)]">
            Escríbenos y reserva un horario esta semana. Prueba el instrumento antes de decidir.
          </p>
          <a
            href="mailto:hola@armonia.example?subject=Quiero%20mi%20clase%20de%20prueba"
            className="mt-10 inline-flex items-center rounded-full bg-ambar px-8 py-4 text-lg font-medium text-noche transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marfil"
          >
            Reservar mi clase gratis
          </a>
        </Reveal>
      </section>
    </main>
  );
}
