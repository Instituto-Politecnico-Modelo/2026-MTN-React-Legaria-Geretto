import { construirItem, formatearItem } from './models/models.js';
import {
  insertarItem,
  marcarComoCompletado,
  removerItem,
  modificarItem,
  cambiarPrioridad,
  clonarItem
} from './service/service.js';
import {
  seleccionarPorEstado,
  seleccionarPorPrioridad,
  calcularCantidadPorPrioridad,
  organizarPorPrioridad,
  localizarPorId,
  explorarItems,
  verificarItem
} from './utils/utils.js';
 
 
let coleccionItems = [];
 
const imprimirTodosLosItems = () => {
  console.log('\n--- LISTA DE TAREAS ---');
  const hayItems = coleccionItems.length > 0;
  
  if (!hayItems) {
    console.log('No hay tareas registradas');
    return;
  }
  
  coleccionItems.forEach(elemento => {
    const itemFormateado = formatearItem(elemento);
    console.log(itemFormateado);
  });
}
 
 
console.log('=== SISTEMA DE GESTIÓN DE TAREAS ===\n');
 
 
const primerItem = construirItem({
  id: 1,
  titulo: 'Estudiar JavaScript',
  descripcion: 'Repasar conceptos de funciones y arrays',
  prioridad: 'alta',
  estado: 'en progreso'
});
 
const segundoItem = construirItem({
  id: 2,
  titulo: 'Hacer ejercicios React',
  descripcion: 'Completar los ejercicios de componentes',
  prioridad: 'media'
});
 
const tercerItem = construirItem({
  id: 3,
  titulo: 'Leer documentación',
  descripcion: 'Leer docs de Node.js',
  prioridad: 'baja'
});
 
 
coleccionItems = insertarItem(coleccionItems, primerItem);
coleccionItems = insertarItem(coleccionItems, segundoItem);
coleccionItems = insertarItem(coleccionItems, tercerItem);
 
console.log('✓ Tareas creadas y agregadas');
imprimirTodosLosItems();
 
console.log('\n--- BUSCAR POR ID ---');
const itemLocalizado = localizarPorId(coleccionItems, 2);
console.log(formatearItem(itemLocalizado));
 
 
console.log('\n--- COMPLETAR TAREA ---');
coleccionItems = marcarComoCompletado(coleccionItems, 1);
console.log('✓ Tarea 1 marcada como completada');
imprimirTodosLosItems();
 
 
console.log('\n--- ACTUALIZAR PRIORIDAD ---');
coleccionItems = cambiarPrioridad(coleccionItems, 3, 'alta');
console.log('✓ Prioridad de tarea 3 actualizada a alta');
imprimirTodosLosItems();
 
 
console.log('\n--- CONTAR POR PRIORIDAD ---');
const resultadoConteo = calcularCantidadPorPrioridad(coleccionItems);
console.log('Cantidad de tareas por prioridad:', resultadoConteo);
 
console.log('\n--- FILTRAR POR PRIORIDAD (ALTA) ---');
const itemsConPrioridadAlta = seleccionarPorPrioridad(coleccionItems, 'alta');
itemsConPrioridadAlta.forEach(elemento => console.log(formatearItem(elemento)));
 
console.log('\n--- TAREAS ORDENADAS POR PRIORIDAD ---');
const itemsOrganizados = organizarPorPrioridad(coleccionItems);
itemsOrganizados.forEach(elemento => console.log(formatearItem(elemento)));
 
 
console.log('\n--- BUSCAR TAREAS (término: "JavaScript") ---');
const itemsEncontrados = explorarItems(coleccionItems, 'javascript');
itemsEncontrados.forEach(elemento => console.log(formatearItem(elemento)));
 
console.log('\n--- DUPLICAR TAREA ---');
coleccionItems = clonarItem(coleccionItems, 2, 4);
console.log('✓ Tarea 2 duplicada con id 4');
imprimirTodosLosItems();
 
console.log('\n--- ELIMINAR TAREA ---');
coleccionItems = removerItem(coleccionItems, 3);
console.log('✓ Tarea 3 eliminada');
imprimirTodosLosItems();
 
 
console.log('\n--- VALIDAR TAREA ---');
const resultadoValidacion = verificarItem(primerItem);
console.log('¿Tarea válida?', resultadoValidacion.esValida);
const hayErrores = resultadoValidacion.errores.length > 0;
if (hayErrores) {
  console.log('Errores:', resultadoValidacion.errores);
}
 
export {
  coleccionItems,
  construirItem,
  formatearItem,
  insertarItem,
  localizarPorId,
  marcarComoCompletado,
  removerItem,
  modificarItem,
  cambiarPrioridad,
  clonarItem,
  seleccionarPorEstado,
  seleccionarPorPrioridad,
  calcularCantidadPorPrioridad,
  organizarPorPrioridad,
  explorarItems,
  verificarItem
};