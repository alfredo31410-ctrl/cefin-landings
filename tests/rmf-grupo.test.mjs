import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  RMF_2027_WHATSAPP_CLICKS_PER_GROUP,
  RMF_2027_WHATSAPP_GROUPS,
} from "../app/landings/resolucion-miscelanea-fiscal/whatsapp-groups.ts";

const routeDirectory = new URL("../app/landings/resolucion-miscelanea-fiscal/", import.meta.url);

test("the RMF group link reuses the same rotator and redirects", async () => {
  assert.equal(RMF_2027_WHATSAPP_CLICKS_PER_GROUP, 1300);
  assert.ok(RMF_2027_WHATSAPP_GROUPS.length > 0);
  const source = await readFile(new URL("grupo/route.ts", routeDirectory), "utf8");
  assert.match(source, /export async function GET\(/);
  assert.match(source, /RMF_2027_WHATSAPP_ROTATION_KEY/);
  assert.match(source, /RMF_2027_WHATSAPP_CLICKS_PER_GROUP/);
  assert.match(source, /status: 302/);
});
