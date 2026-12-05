import { createHmac, timingSafeEqual } from "node:crypto";

// Token firmado con HMAC: versión simplificada de un JWT para el laboratorio.
export function crearToken(payload, secreto) {
  const datos = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const firma = createHmac("sha256", secreto).update(datos).digest("base64url");
  return `${datos}.${firma}`;
}

export function verificarToken(token, secreto) {
  const [datos, firma] = String(token).split(".");
  if (!datos || !firma) return null;
  const esperada = createHmac("sha256", secreto).update(datos).digest("base64url");
  const a = Buffer.from(firma);
  const b = Buffer.from(esperada);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  return JSON.parse(Buffer.from(datos, "base64url").toString());
}
