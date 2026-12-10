import test from "node:test";
import assert from "node:assert/strict";
import { filtrarDientesParaVista } from "../src/pages/Odontograma/utils/filtrarDientesParaVista.js";

test("los filtros combinan tipos sin modificar los registros del odontograma", () => {
  const teeth = {
    23: {
      marks: [
        { actionId: "resina", area: "O" },
        { actionId: "fractura_coronal", area: "V" },
        { actionId: "amalgama", area: "M" },
      ],
      observacion: "Paciente con sensibilidad",
    },
    25: {
      marks: [{ actionId: "ausente", area: "whole" }, { actionId: "resina", area: "O" }],
      observacion: "",
    },
  };

  const todo = filtrarDientesParaVista(teeth);
  assert.deepEqual(todo[23].marks.map((m) => m.actionId), ["resina", "fractura_coronal", "amalgama"]);
  assert.deepEqual(todo[25].marks.map((m) => m.actionId), ["ausente"]);

  const resinas = filtrarDientesParaVista(teeth, ["resina"]);
  assert.deepEqual(resinas[23].marks.map((m) => m.actionId), ["resina"]);
  assert.deepEqual(resinas[25].marks.map((m) => m.actionId), ["resina"]);

  const combinado = filtrarDientesParaVista(teeth, ["resina", "fractura_coronal"]);
  assert.deepEqual(combinado[23].marks.map((m) => m.actionId), ["resina", "fractura_coronal"]);
  assert.equal(combinado[23].observacion, "Paciente con sensibilidad");
  assert.equal(teeth[23].marks.length, 3);
  assert.equal(teeth[25].marks.length, 2);
  assert.deepEqual(filtrarDientesParaVista(teeth, [])[23].marks, teeth[23].marks);
});
