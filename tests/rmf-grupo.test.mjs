import assert from "node:assert/strict";
import test from "node:test";
import {
  RMF_2027_WHATSAPP_CLICKS_PER_GROUP,
  RMF_2027_WHATSAPP_GROUPS,
  RMF_2027_WHATSAPP_ROTATION_KEY,
} from "../app/landings/resolucion-miscelanea-fiscal/whatsapp-groups.ts";

test("RMF starts a fresh rotation at group 3 with 500 clicks per group", () => {
  assert.equal(RMF_2027_WHATSAPP_ROTATION_KEY, "resolucion-miscelanea-fiscal-2027:v2");
  assert.equal(RMF_2027_WHATSAPP_CLICKS_PER_GROUP, 500);
  assert.deepEqual(RMF_2027_WHATSAPP_GROUPS.map(group => group.groupNumber), [3, 4, 1]);
  assert.deepEqual(RMF_2027_WHATSAPP_GROUPS.map(group => group.name), [
    "RMF 2027 - Grupo 3",
    "RMF 2027 - Grupo 4",
    "RMF 2027 - Grupo 1",
  ]);
});
