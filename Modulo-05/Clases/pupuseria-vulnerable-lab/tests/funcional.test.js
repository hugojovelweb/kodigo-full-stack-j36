import { describe, it, expect } from "vitest";
import request from "supertest";
import { createApp } from "../src/app.js";

async function login(app, email = "ana@pupuseria.com", password = "Ana2026") {
  const res = await request(app).post("/api/login").send({ email, password });
  return res.body.token;
}

describe("Funcionalidad (debe seguir en verde después de corregir)", () => {
  it("login correcto devuelve un token", async () => {
    expect(await login(createApp())).toBeTruthy();
  });

  it("Ana ve su perfil", async () => {
    const app = createApp();
    const res = await request(app).get("/api/perfil").set("Authorization", `Bearer ${await login(app)}`);
    expect(res.status).toBe(200);
    expect(res.body.nombre).toBe("Ana López");
  });

  it("Ana puede cambiar su nombre", async () => {
    const app = createApp();
    const res = await request(app)
      .patch("/api/perfil")
      .set("Authorization", `Bearer ${await login(app)}`)
      .send({ nombre: "Ana María López" });
    expect(res.status).toBe(200);
    expect(res.body.nombre).toBe("Ana María López");
  });

  it("Ana ve su propio pedido", async () => {
    const app = createApp();
    const res = await request(app).get("/api/pedidos/1001").set("Authorization", `Bearer ${await login(app)}`);
    expect(res.status).toBe(200);
    expect(res.body.total).toBe(10);
  });

  it("Ana crea un pedido de 3 pupusas de queso con chicharrón ($3.75)", async () => {
    const app = createApp();
    const res = await request(app)
      .post("/api/pedidos")
      .set("Authorization", `Bearer ${await login(app)}`)
      .send({ productoId: 3, cantidad: 3, precio: 1.25 });
    expect(res.status).toBe(201);
    expect(res.body.total).toBe(3.75);
  });

  it("se descarga una factura", async () => {
    const res = await request(createApp()).get("/api/facturas").query({ archivo: "factura-1001.txt" });
    expect(res.status).toBe(200);
    expect(res.text).toContain("Ana López");
  });

  it("se publica una reseña y aparece en la página", async () => {
    const app = createApp();
    await request(app).post("/productos/1/resenas").type("form").send({ autor: "Luis", texto: "Muy ricas" });
    const res = await request(app).get("/productos/1");
    expect(res.text).toContain("Muy ricas");
  });
});
