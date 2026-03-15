// Modelos del sistema de gestión
const construirItem = (parametros) => {
  const { id, titulo, descripcion, prioridad = 'media', estado = 'pendiente' } = parametros;
  
  const itemNuevo = {
    id: id,
    titulo: titulo,
    descripcion: descripcion,
    prioridad: prioridad,
    estado: estado,
    completada: false,
    fechaCreacion: new Date().toISOString(),
  };
 
  return Object.assign({}, itemNuevo);
}
 
const formatearItem = (item) => {
  const idFormateado = `[${item.id}]`;
  const tituloConPrioridad = `${item.titulo} (${item.prioridad})`;
  const estadoInfo = `Estado: ${item.estado}`;
  const completadaInfo = `Completada: ${item.completada ? 'Sí' : 'No'}`;
  const descripcionInfo = `Descripción: ${item.descripcion}`;
  const fechaInfo = `Fecha: ${item.fechaCreacion}`;
  
  return `
    ${idFormateado} ${tituloConPrioridad}
    ${estadoInfo} | ${completadaInfo}
    ${descripcionInfo}
    ${fechaInfo}
  `;
}
 
export { construirItem, formatearItem };
 