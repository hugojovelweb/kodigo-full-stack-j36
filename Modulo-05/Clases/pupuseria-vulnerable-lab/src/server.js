import { createApp } from "./app.js";

const PUERTO = Number(process.env.PORT) || 3000;

// Solo escucha en tu máquina: esta app es vulnerable a propósito.
createApp().listen(PUERTO, "127.0.0.1", () => {
  console.log(`Pupusería Online en http://localhost:${PUERTO}`);
  console.log(`Página de un producto: http://localhost:${PUERTO}/productos/1`);
});
