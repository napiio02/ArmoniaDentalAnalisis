export function coincideCedula(cedula, busqueda) {
  const valor = String(cedula ?? "").toLowerCase();
  const termino = String(busqueda ?? "").trim().toLowerCase();
  if (!termino) return true;
  if (valor.includes(termino)) return true;

  // Las cédulas pueden escribirse con guiones, puntos o espacios.
  if (!/^[\d\s.-]+$/.test(termino)) return false;
  const digitos = termino.replace(/\D/g, "");
  return digitos.length > 0 && valor.replace(/\D/g, "").includes(digitos);
}
