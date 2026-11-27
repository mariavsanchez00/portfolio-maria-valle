import { test } from "node:test";
import assert from "node:assert/strict";
import { leerDist, leerLegacy, normalizeBody } from "./helpers/html.mjs";

for (const pagina of ["index", "sobre-mi", "kroma-living"]) {
  test(`cabecera y pie de ${pagina} son idénticos a los de la web actual`, () => {
    const nuevo = normalizeBody(leerDist(pagina), { withMain: false });
    const viejo = normalizeBody(leerLegacy(pagina), { withMain: false });
    assert.equal(nuevo, viejo);
  });
}
