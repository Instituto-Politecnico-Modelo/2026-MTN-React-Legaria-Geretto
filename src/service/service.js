import { construirItem } from '../models/models.js';
 
// Servicios para gestión de items
const insertarItem = (listaItems, itemNuevo) => {
  const nuevaLista = listaItems.concat([itemNuevo]);
  return nuevaLista;
}
 
const marcarComoCompletado = (listaItems, identificador) => {
  const listaActualizada = listaItems.map(elemento => {
    if (elemento.id === identificador) {
      return Object.assign({}, elemento, { completada: true, estado: 'completada' });
    }
    return Object.assign({}, elemento);
  });
  return listaActualizada;
}
 
const modificarItem = (listaItems, identificador, datosActualizados) => {
  const listaModificada = listaItems.map(elemento => {
    if (elemento.id === identificador) {
      return Object.assign({}, elemento, datosActualizados);
    }
    return Object.assign({}, elemento);
  });
  return listaModificada;
}
 
const cambiarPrioridad = (listaItems, identificador, prioridadNueva) => {
  const listaConPrioridadActualizada = listaItems.map(elemento => {
    const estaEsLaTarea = elemento.id === identificador;
    if (estaEsLaTarea) {
      return Object.assign({}, elemento, { prioridad: prioridadNueva });
    }
    return Object.assign({}, elemento);
  });
  return listaConPrioridadActualizada;
}
 
const clonarItem = (listaItems, identificador, idParaCopia) => {
  const elementoEncontrado = listaItems.find(elemento => elemento.id === identificador);
 
  if (elementoEncontrado === undefined) {
    return listaItems;
  }
 
  const copiaDelItem = construirItem({
    id: idParaCopia,
    titulo: `${elementoEncontrado.titulo} (copia)`,
    descripcion: elementoEncontrado.descripcion,
    prioridad: elementoEncontrado.prioridad,
    estado: elementoEncontrado.estado
  });
 
  const listaConCopia = listaItems.concat([copiaDelItem]);
  return listaConCopia;
}
 
export { insertarItem, marcarComoCompletado, modificarItem, cambiarPrioridad, clonarItem };