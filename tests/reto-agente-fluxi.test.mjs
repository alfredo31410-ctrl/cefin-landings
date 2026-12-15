import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  AGENTE_FLUXI_ACTIVO,
  AGENTE_FLUXI_MENSAJE,
  AGENTE_FLUXI_WHATSAPP_URL,
  RETO_GRUPO_URL,
} from "../app/landings/reto-actualizacion-total-fiscal-2027/agente-fluxi.ts";

const routeDirectory = new URL(
  "../app/landings/reto-actualizacion-total-fiscal-2027/",
  import.meta.url,
);

test("keeps the Fluxi agent switch off until CEFIN approves it", () => {
  assert.equal(AGENTE_FLUXI_ACTIVO, false);
});

test("opens the agent WhatsApp with the registration message", () => {
  const url = new URL(AGENTE_FLUXI_WHATSAPP_URL);
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/19569488792");
  assert.equal(url.searchParams.get("text"), AGENTE_FLUXI_MENSAJE);
  assert.equal(
    AGENTE_FLUXI_MENSAJE,
    "Hola, me registré al Reto de Actualización Fiscal Total 2027",
  );
});

test("keeps the current group button when the switch is off", async () => {
  const source = await readFile(new URL("gracias/page.tsx", routeDirectory), "utf8");
  assert.match(source, /AGENTE_FLUXI_ACTIVO \?/);
  assert.match(source, /<WhatsAppRedirect \/>/);
  assert.match(source, /href=\{AGENTE_FLUXI_WHATSAPP_URL\}/);
});

test("the group link reuses the same rotator and redirects", async () => {
  assert.equal(
    RETO_GRUPO_URL,
    "https://cefin.mx/landings/reto-actualizacion-total-fiscal-2027/grupo",
  );
  const source = await readFile(new URL("grupo/route.ts", routeDirectory), "utf8");
  assert.match(source, /export async function GET\(/);
  assert.match(source, /RETO_WHATSAPP_ROTATION_KEY/);
  assert.match(source, /RETO_WHATSAPP_CLICKS_PER_GROUP/);
  assert.match(source, /status: 302/);
});
