export function filtrarDientesParaVista(teeth, filtros = []) {
  const idsVisibles = new Set(filtros);
  return Object.fromEntries(Object.entries(teeth).map(([numero, tooth]) => {
    const marks = tooth.marks || [];
    const filtradas = idsVisibles.size > 0
      ? marks.filter((mark) => idsVisibles.has(mark.actionId))
      : marks;
    // La ausencia se representa sola si está entre las marcas visibles.
    const ausente = filtradas.find((mark) => mark.actionId === "ausente");
    return [numero, { ...tooth, marks: ausente ? [ausente] : filtradas }];
  }));
}
