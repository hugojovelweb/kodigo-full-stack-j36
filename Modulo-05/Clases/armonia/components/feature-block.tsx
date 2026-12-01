import Link from "next/link";
import { Reveal } from "./reveal";
import { BgVideo } from "./bg-video";

type Props = {
  video: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  reversed?: boolean;
};

/** Bloque en zigzag: video a un lado; título, texto y botón al otro. Sin caja ni fondo detrás del texto. */
export function FeatureBlock({ video, title, text, cta, href, reversed = false }: Props) {
  return (
    <Reveal>
      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
        <div
          className={`relative aspect-video overflow-hidden rounded-2xl bg-violeta/20 ${
            reversed ? "md:order-2" : ""
          }`}
        >
          <BgVideo src={video} />
        </div>
        <div className={reversed ? "md:order-1" : ""}>
          <h3 className="font-display text-4xl leading-tight sm:text-5xl">{title}</h3>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-marfil/75">{text}</p>
          <Link
            href={href}
            className="mt-8 inline-flex items-center rounded-full bg-ambar px-6 py-3 font-medium text-noche transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marfil"
          >
            {cta}
          </Link>
        </div>
      </div>
    </Reveal>
  );
}
