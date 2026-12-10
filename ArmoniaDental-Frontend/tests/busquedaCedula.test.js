import test from "node:test";
import assert from "node:assert/strict";
import { coincideCedula } from "../src/busquedaCedula.js";

test("encuentra cédulas con y sin separadores", () => {
  const cedula = "1-1869-0320";
  for (const busqueda of ["1-1869-0320", "118690320", "1 1869 0320", "1.1869.0320", "869032"]) {
    assert.equal(coincideCedula(cedula, busqueda), true);
  }
  assert.equal(coincideCedula(cedula, "118690321"), false);
  assert.equal(coincideCedula(cedula, "paciente"), false);
  assert.equal(coincideCedula(null, "118690320"), false);
});
