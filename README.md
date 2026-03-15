# Sistema de Gestión de Tareas - Node.js

## Información del Proyecto

**Curso:** Metodología de la Investigación - 2026  
**Institución:** Instituto Politécnico Modelo  
**Profesora:** Magali Cristobo

### Autores

- **Javier Legaria**  
  Email: milolegarion@gmail.com

- **Santino Geretto**  
  Email: santigsigma@gmail.com

---

## Descripción

Este proyecto es un sistema de gestión de tareas desarrollado en Node.js que implementa principios de programación funcional. El sistema permite crear, modificar, eliminar y organizar tareas con diferentes niveles de prioridad y estados.

El proyecto demuestra el uso de conceptos avanzados de JavaScript incluyendo:
- Programación funcional con funciones puras
- Inmutabilidad de datos
- Composición de funciones
- Manejo de arrays y objetos
- Módulos CommonJS

---

## Estructura del Proyecto

```
2026-MTN-React-Alonso-Garayzar/
├── src/
│   ├── index.js           # Archivo principal de ejecución
│   ├── models/
│   │   └── models.js      # Definición de modelos de datos
│   ├── service/
│   │   └── service.js     # Servicios de gestión de tareas
│   └── utils/
│       └── utils.js       # Funciones utilitarias
├── package.json           # Configuración del proyecto
└── README.md             # Documentación
```

---

## Funcionalidades

### Modelos (`models.js`)
- **construirItem**: Crea una nueva tarea con todos sus atributos
- **formatearItem**: Formatea una tarea para su visualización

### Servicios (`service.js`)
- **insertarItem**: Agrega una nueva tarea a la colección
- **marcarComoCompletado**: Marca una tarea como completada
- **modificarItem**: Actualiza los datos de una tarea
- **cambiarPrioridad**: Cambia el nivel de prioridad de una tarea
- **clonarItem**: Duplica una tarea existente

### Utilidades (`utils.js`)
- **seleccionarPorEstado**: Filtra tareas por estado
- **seleccionarPorPrioridad**: Filtra tareas por nivel de prioridad
- **calcularCantidadPorPrioridad**: Cuenta tareas por prioridad
- **organizarPorPrioridad**: Ordena tareas según su prioridad
- **localizarPorId**: Busca una tarea específica por ID
- **removerItem**: Elimina una tarea de la colección
- **explorarItems**: Busca tareas por términos en título o descripción
- **verificarItem**: Valida la estructura de una tarea

---

## Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/Instituto-Politecnico-Modelo/2026-MTN-React-Alonso-Garayzar.git
```

2. Navegar al directorio del proyecto:
```bash
cd 2026-MTN-React-Alonso-Garayzar
```

3. No se requieren dependencias externas adicionales (usa módulos nativos de Node.js)

---

## Uso

Ejecutar el programa principal:

```bash
npm start
```

O directamente con Node.js:

```bash
node src/index.js
```

---

## Ejemplo de Ejecución

El programa ejecuta una serie de operaciones de demostración:

1. Creación de tareas con diferentes prioridades
2. Búsqueda de tareas por ID
3. Completar tareas
4. Actualización de prioridades
5. Filtrado y ordenamiento
6. Duplicación de tareas
7. Eliminación de tareas
8. Validación de datos

---

## Niveles de Prioridad

- **Alta**: Tareas urgentes e importantes
- **Media**: Tareas importantes pero no urgentes
- **Baja**: Tareas de menor importancia

## Estados de Tareas

- **Pendiente**: Tarea sin iniciar
- **En progreso**: Tarea en desarrollo
- **Completada**: Tarea finalizada

---

## Principios de Diseño

El proyecto sigue principios de programación funcional:

1. **Inmutabilidad**: Todas las funciones retornan nuevos objetos/arrays sin modificar los originales
2. **Funciones Puras**: Sin efectos secundarios, mismo input = mismo output
3. **Composición**: Funciones pequeñas y reutilizables
4. **Separación de Responsabilidades**: Código organizado por capas (models, services, utils)

---

## Tecnologías Utilizadas

- **Node.js** (v14 o superior)
- **JavaScript ES6+**
- **CommonJS Modules**

---

## Licencia

ISC

---

## Contacto

Para consultas sobre este proyecto, contactar a los autores a través de los emails proporcionados.

**Presentado a:** Profesora Magali Cristobo  
**Fecha:** Marzo 2026  
**Instituto Politécnico Modelo**

