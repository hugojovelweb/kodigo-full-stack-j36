// Cada test es una vulnerabilidad. Al empezar, los 6 están en rojo.
// Regla: NO modifiques este archivo. Corrige src/app.js hasta que queden en verde.
import { describe, it, expect } from "vitest";
import request from "supertest";
import { createApp } from "../src/app.js";

async function login(app, email = "ana@pupuseria.com", password = "Ana2026") {
  const res = await request(app).post("/api/login").send({ email, password });
  return res.body.token;
}

describe("Vulnerabilidades de la Pupusería Online", () => {
  it("V1 · Ana NO puede ver el pedido de Carlos (IDOR)", async () => {
    const app = createApp();
    const res = await request(app).get("/api/pedidos/1002").set("Authorization", `Bearer ${await login(app)}`);
    expect([403, 404]).toContain(res.status);
    expect(JSON.stringify(res.body)).not.toContain("Santa Tecla");
  });

  it("V2 · el precio lo pone el servidor, no el cliente", async () => {
    const app = createApp();
    const res = await request(app)
      .post("/api/pedidos")
      .set("Authorization", `Bearer ${await login(app)}`)
      .send({ productoId: 1, cantidad: 100, precio: 0.01 });
    expect(res.body.total).toBe(100);
  });

  it("V3 · un cliente no puede hacerse admin editando su perfil", async () => {
    const app = createApp();
    const token = await login(app);
    await request(app).patch("/api/perfil").set("Authorization", `Bearer ${token}`).send({ rol: "admin" });
    const res = await request(app).get("/api/admin/usuarios").set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(403);
  });

  it("V4 · el perfil no devuelve la contraseña", async () => {
    const app = createApp();
    const res = await request(app).get("/api/perfil").set("Authorization", `Bearer ${await login(app)}`);
    expect(res.body.password).toBeUndefined();
  });

  it("V5 · facturas no permite leer otros archivos del servidor (path traversal)", async () => {
    const res = await request(createApp()).get("/api/facturas").query({ archivo: "../.env" });
    expect(res.status).toBe(400);
    expect(res.text).not.toContain("sk_live");
  });

  it("V6 · las reseñas no ejecutan código en el navegador (XSS)", async () => {
    const app = createApp();
    await request(app)
      .post("/productos/1/resenas")
      .type("form")
      .send({ autor: "Hacker", texto: "<script>alert('XSS')</script>" });
    const res = await request(app).get("/productos/1");
    expect(res.text).not.toContain("<script>alert");
    expect(res.text).toContain("&lt;script&gt;");
  });
});
