# ZONA 21 - Sistema de Gestión de Inventarios Empresarial

## 📋 Documentación Completa del Proyecto

---

## 1. INTRODUCCIÓN

**Nombre del Sistema:** ZONA 21 - Gestión de Inventario de Calzado

**Objetivo:** Desarrollar una aplicación web que permita gestionar el inventario de una empresa de venta de calzado, con control de productos, movimientos de stock y reportes estadísticos.

**Tipo de Proyecto:** Aplicación Web Frontend (sin backend)

**Tecnologías Utilizadas:**
- HTML5
- CSS3 + Bootstrap 5
- JavaScript Vanilla
- localStorage (persistencia de datos)

---

## 2. PROMPTS UTILIZADOS

### Prompt 1: Planificación General del Proyecto
```
"Necesito crear un Sistema de Gestión de Inventarios Empresarial para una tienda 
de calzado llamada ZONA 21. Debe tener:

- Dos roles: Administrador y Empleado
- CRUD completo de productos
- Control de stock automático
- Historial de movimientos (entradas/salidas)
- Panel de estadísticas
- Usar HTML5, CSS, JavaScript Vanilla y localStorage
- Sin backend

¿Cuál sería la mejor estructura de carpetas y la arquitectura de la aplicación?"
```

**Cómo ayudó:** Proporcionó una estructura base clara con separación de responsabilidades, módulos JavaScript independientes y una base sólida para la organización del proyecto.

---

### Prompt 2: Sistema de Autenticación
```
"Necesito un sistema de autenticación simple con dos roles (admin y empleado) 
que valide credenciales y maneje sesiones usando sessionStorage. 
¿Cómo implemento esto sin backend?"
```

**Cómo ayudó:** Explicó cómo usar sessionStorage para sesiones temporales, localStorage para datos persistentes, y la validación de credenciales en el cliente. Implementé un AuthManager que maneja toda la lógica de autenticación.

---

### Prompt 3: CRUD de Productos
```
"¿Cómo creo un CRUD completo de productos con validaciones, 
que permita crear, editar y eliminar productos con control de permisos por rol?"
```

**Cómo ayudó:** Mostró patrones para validaciones, diferenciación de permisos según rol, y cómo mantener referencias entre productos y categorías usando IDs.

---

### Prompt 4: Control de Stock y Movimientos
```
"¿Cómo implemento un sistema de control de stock donde cada movimiento 
(entrada/salida) actualice automáticamente la cantidad disponible 
y registre quién hizo la acción?"
```

**Cómo ayudó:** Propuso usar un array de movimientos con timestamp, usuario y descripción, permitiendo reconstruir el historial completo y auditar cambios.

---

### Prompt 5: Panel de Estadísticas
```
"¿Cómo creo un dashboard con:
- Total de productos
- Total de entradas y salidas
- Productos con bajo stock
- Productos más movimentados"
```

**Cómo ayudó:** Mostró funciones de agregación de datos, conteo de movimientos por producto y cálculos de estadísticas básicas.

---

### Prompt 6: Persistencia con localStorage
```
"¿Cómo estructuro localStorage para guardar productos, movimientos, 
categorías y usuarios de forma eficiente?"
```

**Cómo ayudó:** Propuso una estructura JSON única con todos los datos, un StorageManager para centralizar todas las operaciones y métodos helper para acceso fácil.

---

## 3. ARQUITECTURA DEL SISTEMA

### Estructura de Carpetas
```
zona-21-inventario/
├── index.html              # Aplicación principal
├── css/
│   └── styles.css         # Estilos personalizados
├── js/
│   ├── storage.js         # Gestión de localStorage
│   ├── auth.js            # Autenticación y autorización
│   ├── products.js        # CRUD de productos
│   ├── movements.js       # Movimientos de inventario
│   └── app.js             # Controlador principal
└── img/                   # Imágenes (si aplica)
```

### Módulos JavaScript

#### **storage.js** - StorageManager
Responsable de toda la persistencia de datos:
- Inicialización de localStorage
- Lectura/escritura de datos
- Generación de IDs únicos
- Gestión de sesiones (sessionStorage)

#### **auth.js** - AuthManager
Gestiona autenticación y autorización:
- Validación de credenciales
- Gestión de sesiones
- Verificación de roles
- Métodos helper (esAdmin(), esEmpleado())

#### **products.js** - CRUD de Productos
- Crear productos
- Editar productos
- Eliminar productos
- Gestión de categorías
- Filtrado de productos

#### **movements.js** - Gestión de Movimientos
- Registrar entradas de stock
- Registrar salidas de stock
- Historial de movimientos
- Estadísticas de movimientos
- Detección de productos con bajo stock

#### **app.js** - Controlador Principal
- Inicialización de la aplicación
- Navegación entre secciones
- Lógica del dashboard
- Funciones de utilidad

---

## 4. FUNCIONALIDADES IMPLEMENTADAS

### ✅ Para Administrador
1. **Crear Productos**
   - Nombre, categoría, stock inicial, precio, stock mínimo, descripción
   - Validaciones completas

2. **Editar Productos**
   - Modificar all los datos del producto

3. **Eliminar Productos**
   - Con confirmación de usuario

4. **Gestionar Categorías**
   - CRUD completo de categorías
   - Crear, editar, eliminar categorías

5. **Ver Todo el Inventario**
   - Tabla con todos los productos
   - Información detallada

6. **Ver Historial Completo**
   - Todos los movimientos de la empresa
   - Filtrado por tipo, fecha, producto

7. **Panel de Estadísticas**
   - Total de productos
   - Total de entradas/salidas
   - Productos con bajo stock
   - Productos más movimentados

### ✅ Para Empleado
1. **Registrar Entradas**
   - Aumentar stock de productos (compras)
   - Con descripción

2. **Registrar Salidas**
   - Disminuir stock de productos (ventas/pérdidas)
   - Validación de stock disponible

3. **Consultar Inventario**
   - Ver productos disponibles
   - Ver stock actual
   - Ver información de precios

4. **Ver Movimientos**
   - Historia de movimientos
   - Filtrado básico

**❌ Lo que NO puede hacer:**
- Crear/editar/eliminar productos
- Gestionar categorías
- Ver acceso a empleados no autorizados

---

## 5. ESTRUCTURA DE DATOS

### Productos
```javascript
{
  id: 1,
  nombre: "Zapatilla Nike Air",
  categoria: 1,
  stock: 15,
  precioUnitario: 89.99,
  stockMinimo: 5,
  descripcion: "Zapatilla deportiva de alta calidad"
}
```

### Movimientos
```javascript
{
  id: 1,
  fecha: "2024-01-15T10:30:00.000Z",
  tipo: "entrada", // o "salida"
  producto: 1,
  cantidad: 10,
  usuario: "admin",
  descripcion: "Compra a proveedor"
}
```

### Categorías
```javascript
{
  id: 1,
  nombre: "Zapatillas",
  descripcion: "Zapatos deportivos y casuales"
}
```

### Usuarios
```javascript
{
  id: 1,
  nombre: "admin",
  contraseña: "1234",
  rol: "admin" // o "empleado"
}
```

---

## 6. GUÍA DE USO

### Acceso a la Aplicación

**Para Administrador:**
- Usuario: `admin`
- Contraseña: `1234`

**Para Empleado:**
- Usuario: `empleado`
- Contraseña: `1234`

### Navegación Principal

1. **Dashboard**
   - Vista de estadísticas generales
   - Resumen de productos con bajo stock
   - Top de productos más movimentados

2. **Productos**
   - Tabla de todos los productos
   - Búsqueda por nombre
   - Filtrado por categoría
   - Botones de editar/eliminar (solo admin)

3. **Movimientos**
   - Historial completo de entradas/salidas
   - Filtrado por tipo, fecha, producto
   - Registro de nuevos movimientos

4. **Categorías** (solo admin)
   - Gestión de categorías
   - Crear, editar, eliminar categorías

---

## 7. EXPLICACIÓN TÉCNICA

### Sistema de Almacenamiento
La aplicación usa **localStorage** para persistencia. Todos los datos se guardan en una estructura JSON única bajo la clave `zona21_datos`. Un `StorageManager` centraliza todas las operaciones de lectura/escritura.

### Validaciones de Seguridad
- Verificación de rol antes de operaciones críticas
- Diferenciación de permisos en HTML (botones deshabilitados)
- Validaciones en JavaScript

### Historial de Movimientos
Cada vez que se realiza un movimiento (entrada/salida), se registra:
- Fecha exacta (ISO string)
- Tipo de movimiento
- Producto afectado
- Cantidad
- Usuario que lo realizó
- Descripción

Esto permite auditoria completa y permite reconstruir el estado del inventario en cualquier momento.

### Bajo Stock
El sistema detecta automáticamente productos con stock ≤ stock mínimo y los muestra en el dashboard con advertencias visuales.

---

## 8. CARACTERÍSTICAS DE SEGURIDAD Y UX

### Seguridad
✅ Autenticación simple con sesiones  
✅ Control de acceso por rol  
✅ Validaciones en el cliente  
✅ Confirmaciones antes de eliminar  
✅ Auditoría completa de movimientos  

### User Experience
✅ Interfaz limpia con Bootstrap 5  
✅ Búsqueda y filtrado en tiempo real  
✅ Tablas responsivas  
✅ Modales para formularios  
✅ Alertas y validaciones claras  
✅ Animaciones suaves  

### Persistencia
✅ Datos persisten entre sesiones  
✅ Sesión en sessionStorage (temporal)  
✅ Datos en localStorage (persistente)  
✅ Inicialización con datos de ejemplo  

---

## 9. TECNOLOGÍAS Y LIBRERÍAS

### Frontend
- **HTML5:** Estructura semántica
- **CSS3:** Estilos modernos
- **Bootstrap 5:** Framework responsivo
- **Font Awesome 6:** Iconografía
- **JavaScript ES6+:** Lógica de la aplicación

### Almacenamiento
- **localStorage:** Datos persistentes
- **sessionStorage:** Datos de sesión

---

## 10. REFLEXIÓN PERSONAL

### ¿Cómo ayudó la IA?

La IA fue fundamental en este proyecto por varias razones:

1. **Estructuración:** Proporcionó una arquitectura clara separando responsabilidades en módulos JavaScript independientes (auth, products, movements, storage, app).

2. **Mejores Prácticas:** Sugirió patrones como:
   - Managers/Controllers para centralizar lógica
   - Separación de datos (localStorage) del UI
   - Métodos helper para funciones comunes

3. **Solución de Problemas:** Ayudó a resolver desafíos técnicos como:
   - Sincronización de stock con movimientos
   - Filtrado eficiente de datos
   - Gestión de permisos por rol

4. **Optimización:** Propuso usar sessionStorage para sesiones temporales en lugar de cookies, localStorage para datos persistentes, y un patrón centralizador.

5. **Completitud:** Resultó en una aplicación funcional, organizada y profesional que cubre todos los requisitos.

### Aprendizajes Obtenidos

1. **Importancia de la Arquitectura:** Un buen diseño inicial facilita enormemente el mantenimiento y escalabilidad.

2. **localStorage es Poderoso:** Para aplicaciones frontend-only, localStorage es suficiente para contextos de demostración y prototipado.

3. **Validaciones en Cliente:** Son importantes para UX pero no para seguridad real (que requiere backend).

4. **Separación de Concerns:** Cada módulo tiene una responsabilidad clara, haciendo el código más mantenible.

5. **Bootstrap Acelera Desarrollo:** Un framework CSS profesional ahorra mucho tiempo en estilos.

### Mejoras Futuras

1. Backend con validaciones de seguridad real
2. Autenticación JWT
3. Base de datos relacional
4. Reportes exportables a PDF
5. Gráficos interactivos con Chart.js
6. Notificaciones en tiempo real
7. Sincronización cloud
8. Integración con puntos de venta

### Conclusión

Este proyecto demuestra que es posible crear una aplicación de gestión empresarial robusta usando solo frontend, con patrón de arquitectura limpia, buenas prácticas y una experiencia de usuario profesional. La IA fue invaluable para optimizar el proceso y asegurar una solución de calidad.

---

## 11. CÓMO EJECUTAR

1. Abrir `index.html` en un navegador web
2. Ingresar con las credenciales de demo
3. Explorar las funcionalidades según el rol

**No requiere servidor ni instalación de dependencias.**

---

## 12. NOTAS TÉCNICAS

- La aplicación usa solo JavaScript Vanilla (sin frameworks)
- localStorage tiene un límite de ~5-10MB por dominio (suficiente para este proyecto)
- Las sesiones se almacenan en sessionStorage (se limpian al cerrar el navegador)
- El proyecto es completamente responsive en dispositivos móviles

---

**Desarrollado con ayuda de IA (Claude Haiku)**  
**Fecha:** Febrero 2024  
**Proyecto:** ZONA 21 - Gestión de Inventarios Empresarial
