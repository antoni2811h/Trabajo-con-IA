/**
 * ARCHIVO: app.js
 * Descripción: Lógica principal de la aplicación
 * Módulo: Controlador principal e inicialización
 */

/**
 * Inicializa la aplicación después del login exitoso
 */
function inicializarApp() {
    // Cargar datos iniciales
    cargarProductos();
    cargarMovimientos();
    cargarDashboard();

    // Mostrar dashboard por defecto
    showDashboard();
}

/**
 * Muestra la sección de Dashboard
 */
function showDashboard() {
    // Ocultar todas las secciones
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.add('d-none');
    });

    // Mostrar dashboard
    document.getElementById('dashboardContent').classList.remove('d-none');

    // Cargar datos del dashboard
    cargarDashboard();
}

/**
 * Muestra la sección de Productos
 */
function showProductos() {
    // Ocultar todas las secciones
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.add('d-none');
    });

    // Mostrar productos
    document.getElementById('productosContent').classList.remove('d-none');

    // Cargar productos
    cargarProductos();
}

/**
 * Muestra la sección de Movimientos
 */
function showMovimientos() {
    // Ocultar todas las secciones
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.add('d-none');
    });

    // Mostrar movimientos
    document.getElementById('movimientosContent').classList.remove('d-none');

    // Cargar movimientos
    cargarMovimientos();
}

/**
 * Muestra la sección de Categorías (solo admin)
 */
function showCategorias() {
    if (!AuthManager.esAdmin()) {
        alert('Solo administradores pueden acceder a esta sección');
        return;
    }

    // Ocultar todas las secciones
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.add('d-none');
    });

    // Mostrar categorías
    document.getElementById('categoriasContent').classList.remove('d-none');

    // Cargar categorías
    cargarCategorias();
}

/**
 * Carga y actualiza el dashboard con estadísticas
 */
function cargarDashboard() {
    const productos = StorageManager.obtenerProductos();
    const estadisticas = obtenerEstadísticasMovimientos();
    const productosBarostock = obtenerProductosConBajoStock();

    // Actualizar tarjetas de estadísticas
    document.getElementById('totalProductos').textContent = productos.length;
    document.getElementById('totalEntradas').textContent = estadisticas.totalEntradas;
    document.getElementById('totalSalidas').textContent = estadisticas.totalSalidas;
    document.getElementById('bajoStock').textContent = productosBarostock.length;

    // Cargar tabla de productos con bajo stock
    const tbodyBaroStock = document.getElementById('productosBarostockTable');
    tbodyBaroStock.innerHTML = '';

    if (productosBarostock.length === 0) {
        tbodyBaroStock.innerHTML = '<tr><td colspan="3" class="text-center text-success">✓ No hay productos con bajo stock</td></tr>';
    } else {
        productosBarostock.forEach(prod => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${prod.nombre}</td>
                <td><span class="badge bg-danger">${prod.stock}</span></td>
                <td>${prod.stockMinimo}</td>
            `;
            tbodyBaroStock.appendChild(row);
        });
    }

    // Cargar tabla de productos más movimentados
    const tBodyMasMovidos = document.getElementById('productosMasMovidosTable');
    tBodyMasMovidos.innerHTML = '';

    if (estadisticas.topProductos.length === 0) {
        tBodyMasMovidos.innerHTML = '<tr><td colspan="2" class="text-center text-muted">Sin movimientos registrados</td></tr>';
    } else {
        estadisticas.topProductos.forEach(prod => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${prod.nombre}</td>
                <td><span class="badge bg-info">${prod.movimientos}</span></td>
            `;
            tBodyMasMovidos.appendChild(row);
        });
    }
}

/**
 * Verifica autenticación al cargar la página
 */
document.addEventListener('DOMContentLoaded', () => {
    // Verifia si el usuario está autenticado
    if (AuthManager.estaAutenticado()) {
        mostrarApp();
        inicializarApp();
    } else {
        // Mostrar login
        document.getElementById('loginSection').classList.remove('d-none');
        document.getElementById('appSection').classList.add('d-none');
    }

    // Configurar permisos de botones según rol
    actualizarBotonesPorRol();
});

/**
 * Actualiza la visibilidad de botones según el rol del usuario
 */
function actualizarBotonesPorRol() {
    const btnNuevoProducto = document.getElementById('btnNuevoProducto');

    if (AuthManager.esEmpleado()) {
        // Ocultar botón de nuevo producto para empleados
        btnNuevoProducto.style.display = 'none';
    } else {
        // Mostrar para admin
        btnNuevoProducto.style.display = 'inline-block';
    }
}

/**
 * Event listener para proteger navegación de empleados
 */
document.addEventListener('DOMContentLoaded', () => {
    // Proteger la creación de productos para empleados
    if (AuthManager.esEmpleado()) {
        document.getElementById('btnNuevoProducto').disabled = true;
    }
});

/**
 * Exporta los datos a JSON (función útil para debugging)
 */
function exportarDatos() {
    const datos = StorageManager.obtenerDatos();
    const json = JSON.stringify(datos, null, 2);
    
    const elemento = document.createElement('a');
    elemento.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(json));
    elemento.setAttribute('download', 'zona21_backup.json');
    elemento.style.display = 'none';
    
    document.body.appendChild(elemento);
    elemento.click();
    document.body.removeChild(elemento);
}

/**
 * Limpia todos los datos (desarrollo)
 */
function limpiarDatos() {
    if (confirm('⚠️ ADVERTENCIA: ¿Desea eliminar TODOS los datos? Esta acción no se puede deshacer.')) {
        if (confirm('¿Está completamente seguro? Escriba "SI" en la siguiente ventana para confirmar')) {
            localStorage.removeItem('zona21_datos');
            localStorage.removeItem('zona21_initialized');
            alert('Datos eliminados. La página se recargará.');
            window.location.reload();
        }
    }
}

// ==================== VALIDACIONES Y SEGURIDAD ====================

/**
 * Valida permisos de usuario en operaciones críticas
 */
function validarPermisoAdmin() {
    if (!AuthManager.esAdmin()) {
        alert('No tiene permisos para realizar esta acción');
        return false;
    }
    return true;
}

/**
 * Redirige a dashboard si se intenta acceder a una sección no permitida
 */
function protegerAcceso(requiereAdmin = false) {
    if (requiereAdmin && !AuthManager.esAdmin()) {
        alert('Acceso denegado: Se requieren permisos de administrador');
        showDashboard();
        return false;
    }
    return true;
}

// ==================== UTILIDADES ====================

/**
 * Formatea una fecha al formato local
 */
function formatearFecha(fecha) {
    return new Date(fecha).toLocaleString('es-ES');
}

/**
 * Formatea dinero al formato local
 */
function formatearDinero(cantidad) {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'USD'
    }).format(cantidad);
}

/**
 * Validate input number
 */
function esNumero(valor) {
    return !isNaN(parseFloat(valor)) && isFinite(valor);
}

/**
 * Muestra notificaciones (puede ser mejorado con toastr o similar)
 */
function mostrarNotificacion(mensaje, tipo = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${tipo} alert-dismissible fade show`;
    alertDiv.setAttribute('role', 'alert');
    alertDiv.innerHTML = `
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    // Agregarlo al inicio del contenedor principal
    const container = document.querySelector('.container-fluid');
    if (container) {
        container.insertBefore(alertDiv, container.firstChild);
        
        // Remover después de 5 segundos
        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }
}
