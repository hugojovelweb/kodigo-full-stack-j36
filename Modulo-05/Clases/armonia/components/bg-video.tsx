/** Video de fondo: muted + playsInline son obligatorios para que autoPlay funcione en celular. */
export function BgVideo({ src, poster }: { src: string; poster?: string }) {
  return (
    <video
      className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
    />
  );
}
