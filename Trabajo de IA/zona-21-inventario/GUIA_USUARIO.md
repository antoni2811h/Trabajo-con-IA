# GUÍA RÁPIDA DE USUARIO - ZONA 21

## 🚀 INICIO RÁPIDO

### Paso 1: Abrir la Aplicación
- Abrir `index.html` en cualquier navegador web
- La aplicación cargará la pantalla de login

### Paso 2: Iniciar Sesión

**Opción A - Ingresar como ADMINISTRADOR:**
```
Usuario: admin
Contraseña: 1234
Rol: Administrador
```

**Opción B - Ingresar como EMPLEADO:**
```
Usuario: empleado
Contraseña: 1234
Rol: Empleado
```

---

## 👤 FUNCIONES POR ROL

### 🔑 ADMINISTRADOR

#### 1. Dashboard
- Ver total de productos
- Ver total de entradas y salidas
- Ver productos con bajo stock (rojo)
- Ver productos más movimentados

#### 2. Gestionar Productos
- **Crear:** Clic en "Nuevo Producto"
  - Completar nombre, categoría, stock, precio
  - Clic en "Guardar"
  
- **Editar:** Clic en botón editar (lápiz) del producto
  - Modificar datos
  - Clic en "Guardar"
  
- **Eliminar:** Clic en botón eliminar (basurero)
  - Confirmar eliminación

#### 3. Ver Inventario
- Tabla con todos los productos
- Buscar por nombre
- Filtrar por categoría
- Ver stock, precio, valor total

#### 4. Gestionar Movimientos
- Ver historial completo
- Registrar nuevos movimientos
- Filtrar por tipo, fecha, producto

#### 5. Gestionar Categorías
- Crear nuevas categorías
- Editar categorías existentes
- Eliminar categorías

---

### 👷 EMPLEADO

#### 1. Dashboard
- Ver resumen general de estadísticas
- Ver productos con bajo stock
- Ver productos más vendidos

#### 2. Ver Productos
- Ver tabla de productos
- Buscar y filtrar
- Ver disponibilidad
- **NO puede crear/editar/eliminar**

#### 3. Registrar Movimientos
- **Registrar Entrada (Compra):**
  - Clic en "Nuevo Movimiento"
  - Seleccionar "Entrada"
  - Seleccionar producto
  - Ingresar cantidad
  - Clic en "Registrar Movimiento"
  
- **Registrar Salida (Venta/Pérdida):**
  - Clic en "Nuevo Movimiento"
  - Seleccionar "Salida"
  - Seleccionar producto
  - Ingresar cantidad
  - Clic en "Registrar Movimiento"

#### 4. Ver Movimientos
- Ver historial de entradas/salidas
- Filtrar movimientos

---

## 📊 SECCIONES DE LA APLICACIÓN

### 1. DASHBOARD
**Acceso:** Clic en "Dashboard" o al iniciar sesión

Muestra:
- 4 tarjetas con estadísticas clave
- Tabla de productos con bajo stock
- Tabla de productos más movimentados

### 2. PRODUCTOS
**Acceso:** Clic en "Productos"

Funciones:
- Búsqueda en tiempo real
- Filtrado por categoría
- CRUD completo (admin)
- Vista de stock actual

### 3. MOVIMIENTOS
**Acceso:** Clic en "Movimientos"

Funciones:
- Historial completo de entradas/salidas
- Filtrado por tipo, fecha, producto
- Registro de nuevos movimientos

### 4. CATEGORÍAS (Admin)
**Acceso:** Clic en "Categorías" (solo admin)

Funciones:
- Crear categorías
- Editar categorías
- Eliminar categorías

---

## 💡 CONSEJOS Y TRUCOS

### Para Administrador
1. Revisa el Dashboard regularmente para detectar productos con bajo stock
2. Las categorías te ayudan a organizar mejor el inventario
3. El historial de movimientos te permite hacer auditorías
4. Usa filtros para buscar movimientos específicos

### Para Empleado
1. Actualiza las existencias después de cada recepción
2. Registra las salidas para mantener el stock actualizado
3. Usa la búsqueda de productos para encontrar rápidamente lo que buscas

### General
1. Todos los datos se guardan automáticamente
2. Los cambios persisten aunque cierres el navegador
3. Mejores es usar la búsqueda (filtro) en tablas grandes

---

## ⚙️ INFORMACIÓN TÉCNICA

### Datos de Ejemplo
La aplicación viene preconfigurada con:
- 3 productos de ejemplo
- 5 categorías de calzado predeterminadas
- 2 usuarios demo (admin y empleado)

### Almacenamiento
- Todos los datos se guardan en localStorage del navegador
- No hay sincronización con servidor
- Los datos persisten entre sesiones

### Navegador Compatible
- Chrome (recomendado)
- Firefox
- Edge
- Safari
- Cualquier navegador moderno con soporte a localStorage

---

## ❓ PREGUNTAS FRECUENTES

**P: ¿Puedo agregar más usuarios?**  
R: En la versión actual no, pero se guardarían en localStorage si editas el código.

**P: ¿Qué pasa si borro un producto con movimientos?**  
R: Se elimina el producto pero el historial de movimientos se mantiene.

**P: ¿Puedo ver el historial de cambios de cada producto?**  
R: Sí, en la sección "Movimientos" con filtros.

**P: ¿Dónde se guardan los datos?**  
R: En localStorage del navegador (5-10MB disponible).

**P: ¿Puedo usar la aplicación sin internet?**  
R: Sí, funciona completamente offline.

**P: ¿Cómo borro todos los datos?**  
R: Abre la consola del navegador y ejecuta: `limpiarDatos()`

---

## 🎯 FLUJO DE TRABAJO TÍPICO

### Profesional de Compras (Entrada)
1. Recibe mercancía de proveedor
2. Entra a sección "Movimientos"
3. Clic en "Nuevo Movimiento"
4. Selecciona "Entrada"
5. Selecciona productos recibidos
6. Ingresa cantidades
7. Guarda movimiento
8. El sistema actualiza automáticamente el stock

### Vendedor (Salida)
1. Cliente compra productos
2. Entra a sección "Movimientos"
3. Clic en "Nuevo Movimiento"
4. Selecciona "Salida"
5. Selecciona productos vendidos
6. Ingresa cantidades vendidas
7. Guarda movimiento
8. El stock se disminuye automáticamente

### Administrador (Control)
1. Revisa Dashboard para ver estado general
2. Identifica productos con bajo stock
3. Entra a "Productos" para revisar detalles
4. Entra a "Movimientos" para auditar transacciones
5. Entra a "Categorías" para mantener organización

---

**¡Listo para usar ZONA 21!** 🎉

Para problemas técnicos, revisa la consola del navegador (F12) para mensajes de error.
