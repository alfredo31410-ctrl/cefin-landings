import assert from "node:assert/strict";
import test from "node:test";
import {
  RMF_2027_WHATSAPP_GROUPS,
} from "../app/landings/resolucion-miscelanea-fiscal/whatsapp-groups.ts";

test("RMF dirige todos los registros al único grupo oficial", () => {
  assert.deepEqual(RMF_2027_WHATSAPP_GROUPS.map(group => group.url), [
    "https://chat.whatsapp.com/LhAoXMAIVwE7mlxgv2PSxO",
  ]);
});
