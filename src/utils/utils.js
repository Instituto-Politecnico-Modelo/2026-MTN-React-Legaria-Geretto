// Utilidades para procesamiento de items
const seleccionarPorEstado = (listaItems, estadoBuscado) => {
  const itemsFiltrados = listaItems.filter(elemento => elemento.estado === estadoBuscado);
  return itemsFiltrados.map(elemento => Object.assign({}, elemento));
}
 
const seleccionarPorPrioridad = (listaItems, prioridadBuscada) => {
  const itemsConPrioridad = listaItems.filter(elemento => elemento.prioridad === prioridadBuscada);
  return itemsConPrioridad.map(elemento => Object.assign({}, elemento));
}

const calcularCantidadPorPrioridad = (listaItems) => {
  const conteoInicial = { alta: 0, media: 0, baja: 0 };
  
  const resultado = listaItems.reduce((acumulador, elemento) => {
    const prioridadActual = elemento.prioridad;
    const valorActual = acumulador[prioridadActual] || 0;
    
    return Object.assign({}, acumulador, {
      [prioridadActual]: valorActual + 1
    });
  }, conteoInicial);
  
  return resultado;
}
 
const organizarPorPrioridad = (listaItems) => {
  const nivelPrioridad = { alta: 1, media: 2, baja: 3 };
  
  const copiaLista = listaItems.slice();
  const listaOrdenada = copiaLista.sort((elementoA, elementoB) => {
    return nivelPrioridad[elementoA.prioridad] - nivelPrioridad[elementoB.prioridad];
  });
  
  return listaOrdenada.map(elemento => Object.assign({}, elemento));
}
 
const localizarPorId = (listaItems, identificador) => {
  const elementoEncontrado = listaItems.find(elemento => elemento.id === identificador);
  
  if (elementoEncontrado) {
    return Object.assign({}, elementoEncontrado);
  }
  
  return undefined;
}
 
const removerItem = (listaItems, identificador) => {
  const listaFiltrada = listaItems.filter(elemento => elemento.id !== identificador);
  return listaFiltrada;
}
 
const explorarItems = (listaItems, palabraClave) => {
  const palabraMinuscula = palabraClave.toLowerCase();
  
  const itemsEncontrados = listaItems.filter(elemento => {
    const tituloMinuscula = elemento.titulo.toLowerCase();
    const descripcionMinuscula = elemento.descripcion.toLowerCase();
    
    const coincideTitulo = tituloMinuscula.includes(palabraMinuscula);
    const coincideDescripcion = descripcionMinuscula.includes(palabraMinuscula);
    
    return coincideTitulo || coincideDescripcion;
  });
  
  return itemsEncontrados.map(elemento => Object.assign({}, elemento));
}
 
const verificarItem = (item) => {
  const listaErrores = [];
 
  const tieneIdValido = item.id && typeof item.id === 'number';
  if (!tieneIdValido) {
    listaErrores.push('El id debe ser un número válido');
  }
  
  const tieneTituloValido = item.titulo && typeof item.titulo === 'string' && item.titulo.trim() !== '';
  if (!tieneTituloValido) {
    listaErrores.push('El título es requerido y debe ser una cadena de texto');
  }
  
  const tieneDescripcionValida = item.descripcion && typeof item.descripcion === 'string' && item.descripcion.trim() !== '';
  if (!tieneDescripcionValida) {
    listaErrores.push('La descripción es requerida y debe ser una cadena de texto');
  }
  
  const prioridadesPermitidas = ['alta', 'media', 'baja'];
  const prioridadEsValida = prioridadesPermitidas.includes(item.prioridad);
  if (!prioridadEsValida) {
    listaErrores.push('La prioridad debe ser: alta, media o baja');
  }
  
  const estadosPermitidos = ['pendiente', 'en progreso', 'completada'];
  const estadoEsValido = estadosPermitidos.includes(item.estado);
  if (!estadoEsValido) {
    listaErrores.push('El estado debe ser: pendiente, en progreso o completada');
  }
  
  const completadaEsBooleano = typeof item.completada === 'boolean';
  if (!completadaEsBooleano) {
    listaErrores.push('completada debe ser un booleano');
  }
  
  const fechaEsValida = item.fechaCreacion && !isNaN(Date.parse(item.fechaCreacion));
  if (!fechaEsValida) {
    listaErrores.push('fechaCreacion debe ser una fecha válida en formato ISO');
  }
 
  const noHayErrores = listaErrores.length === 0;
  
  return {
    esValida: noHayErrores,
    errores: listaErrores
  };
}
 
export {
  seleccionarPorEstado,
  seleccionarPorPrioridad,
  calcularCantidadPorPrioridad,
  organizarPorPrioridad,
  localizarPorId,
  removerItem,
  explorarItems,
  verificarItem
};
 