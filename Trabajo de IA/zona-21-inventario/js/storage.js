/**
 * ARCHIVO: storage.js
 * Descripción: Manejo de localStorage para persistencia de datos
 * Módulo: Almacenamiento y recuperación de datos
 */

class StorageManager {
    /**
     * Inicializa localStorage con datos por defecto si es la primera vez
     */
    static init() {
        // Verificar si es la primera vez que se carga la aplicación
        if (!localStorage.getItem('zona21_initialized')) {
            // Crear datos iniciales
            const datosInicial = {
                productos: [],
                movimientos: [],
                categorias: [
                    { id: 1, nombre: 'Zapatillas', descripcion: 'Zapatos deportivos y casuales' },
                    { id: 2, nombre: 'Botas', descripcion: 'Botas de seguridad y de moda' },
                    { id: 3, nombre: 'Sandalias', descripcion: 'Sandalias y pantuflas' },
                    { id: 4, nombre: 'Tacones', descripcion: 'Zapatos con tacón' },
                    { id: 5, nombre: 'Otros', descripcion: 'Otros tipos de calzado' }
                ],
                usuarios: [
                    { id: 1, nombre: 'admin', contraseña: '1234', rol: 'admin' },
                    { id: 2, nombre: 'empleado', contraseña: '1234', rol: 'empleado' }
                ]
            };

            // Agregar algunos productos de ejemplo
            datosInicial.productos = [
                {
                    id: 1,
                    nombre: 'Zapatilla Nike Air',
                    categoria: 1,
                    stock: 15,
                    precioUnitario: 89.99,
                    stockMinimo: 5,
                    descripcion: 'Zapatilla deportiva de alta calidad Nike Air Max'
                },
                {
                    id: 2,
                    nombre: 'Bota Caterpillar',
                    categoria: 2,
                    stock: 8,
                    precioUnitario: 120.00,
                    stockMinimo: 3,
                    descripcion: 'Bota de seguridad industrial Caterpillar'
                },
                {
                    id: 3,
                    nombre: 'Sandalia Havaianas',
                    categoria: 3,
                    stock: 20,
                    precioUnitario: 25.00,
                    stockMinimo: 10,
                    descripcion: 'Sandalia clásica Havaianas'
                }
            ];

            // Guardar datos iniciales
            localStorage.setItem('zona21_datos', JSON.stringify(datosInicial));
            localStorage.setItem('zona21_initialized', 'true');
        }
    }

    /**
     * Obtiene todos los datos del localStorage
     * @returns {Object} Objeto con productos, movimientos, categorías y usuarios
     */
    static obtenerDatos() {
        const datos = localStorage.getItem('zona21_datos');
        return datos ? JSON.parse(datos) : null;
    }

    /**
     * Guarda datos en localStorage
     * @param {Object} datos - Datos a guardar
     */
    static guardarDatos(datos) {
        localStorage.setItem('zona21_datos', JSON.stringify(datos));
    }

    /**
     * Obtiene todos los productos
     * @returns {Array} Array de productos
     */
    static obtenerProductos() {
        const datos = this.obtenerDatos();
        return datos ? datos.productos : [];
    }

    /**
     * Obtiene todos los movimientos
     * @returns {Array} Array de movimientos
     */
    static obtenerMovimientos() {
        const datos = this.obtenerDatos();
        return datos ? datos.movimientos : [];
    }

    /**
     * Obtiene todas las categorías
     * @returns {Array} Array de categorías
     */
    static obtenerCategorias() {
        const datos = this.obtenerDatos();
        return datos ? datos.categorias : [];
    }

    /**
     * Obtiene todos los usuarios
     * @returns {Array} Array de usuarios
     */
    static obtenerUsuarios() {
        const datos = this.obtenerDatos();
        return datos ? datos.usuarios : [];
    }

    /**
     * Actualiza productos en localStorage
     * @param {Array} productos - Array de productos a guardar
     */
    static actualizarProductos(productos) {
        const datos = this.obtenerDatos();
        datos.productos = productos;
        this.guardarDatos(datos);
    }

    /**
     * Actualiza movimientos en localStorage
     * @param {Array} movimientos - Array de movimientos a guardar
     */
    static actualizarMovimientos(movimientos) {
        const datos = this.obtenerDatos();
        datos.movimientos = movimientos;
        this.guardarDatos(datos);
    }

    /**
     * Actualiza categorías en localStorage
     * @param {Array} categorias - Array de categorías a guardar
     */
    static actualizarCategorias(categorias) {
        const datos = this.obtenerDatos();
        datos.categorias = categorias;
        this.guardarDatos(datos);
    }

    /**
     * Obtiene la sesión actual
     * @returns {Object} Objeto con información de la sesión actual
     */
    static obtenerSesion() {
        const sesion = sessionStorage.getItem('zona21_sesion');
        return sesion ? JSON.parse(sesion) : null;
    }

    /**
     * Establece la sesión actual
     * @param {Object} sesion - Datos de sesión a guardar
     */
    static establecerSesion(sesion) {
        sessionStorage.setItem('zona21_sesion', JSON.stringify(sesion));
    }

    /**
     * Limpia la sesión actual
     */
    static limpiarSesion() {
        sessionStorage.removeItem('zona21_sesion');
    }

    /**
     * Obtiene el siguiente ID disponible para un tipo de elemento
     * @param {string} tipo - Tipo de elemento (productos, movimientos, categorias)
     * @returns {number} Siguiente ID disponible
     */
    static obtenerSiguienteId(tipo) {
        const datos = this.obtenerDatos();
        const items = datos[tipo] || [];
        
        if (items.length === 0) return 1;
        
        const maxId = Math.max(...items.map(item => item.id || 0));
        return maxId + 1;
    }
}

// Inicializar storage cuando la página carga
document.addEventListener('DOMContentLoaded', () => {
    StorageManager.init();
});
