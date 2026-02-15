/**
 * ARCHIVO: auth.js
 * Descripción: Sistema de autenticación y gestión de usuarios
 * Módulo: Autenticación y control de roles
 */

class AuthManager {
    /**
     * Autentica un usuario con sus credenciales
     * @param {string} username - Nombre de usuario
     * @param {string} password - Contraseña
     * @param {string} role - Rol seleccionado
     * @returns {Object|null} Objeto de sesión si es válido, null si no
     */
    static autenticar(username, password, role) {
        const usuarios = StorageManager.obtenerUsuarios();
        
        // Validar credenciales
        const usuario = usuarios.find(u => 
            u.nombre === username && 
            u.contraseña === password && 
            u.rol === role
        );

        if (usuario) {
            // Crear sesión
            const sesion = {
                id: usuario.id,
                username: usuario.nombre,
                rol: usuario.rol,
                fechaLogin: new Date().toISOString()
            };

            StorageManager.establecerSesion(sesion);
            return sesion;
        }

        return null;
    }

    /**
     * Obtiene la sesión actual
     * @returns {Object|null} Datos de sesión o null si no hay sesión
     */
    static obtenerSesionActual() {
        return StorageManager.obtenerSesion();
    }

    /**
     * Verifica si el usuario está autenticado
     * @returns {boolean} true si está autenticado, false si no
     */
    static estaAutenticado() {
        return this.obtenerSesionActual() !== null;
    }

    /**
     * Obtiene el rol del usuario actual
     * @returns {string|null} Rol del usuario o null si no hay sesión
     */
    static obtenerRolActual() {
        const sesion = this.obtenerSesionActual();
        return sesion ? sesion.rol : null;
    }

    /**
     * Verifica si el usuario actual es administrador
     * @returns {boolean} true si es admin, false si no
     */
    static esAdmin() {
        return this.obtenerRolActual() === 'admin';
    }

    /**
     * Verifica si el usuario actual es empleado
     * @returns {boolean} true si es empleado, false si no
     */
    static esEmpleado() {
        return this.obtenerRolActual() === 'empleado';
    }

    /**
     * Cierra la sesión actual
     */
    static cerrarSesion() {
        StorageManager.limpiarSesion();
    }

    /**
     * Obtiene el nombre de usuario actual
     * @returns {string|null} Nombre de usuario
     */
    static obtenerUsernameActual() {
        const sesion = this.obtenerSesionActual();
        return sesion ? sesion.username : null;
    }
}

// ==================== EVENT LISTENERS ====================

/**
 * Event listener para el formulario de login
 */
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value;
            const role = document.getElementById('role').value;

            if (!username || !password || !role) {
                alert('Por favor, complete todos los campos');
                return;
            }

            // Intentar autenticación
            const sesion = AuthManager.autenticar(username, password, role);

            if (sesion) {
                // Autenticación exitosa
                loginForm.reset();
                mostrarApp();
                inicializarApp();
            } else {
                // Autenticación fallida
                alert('Usuario, contraseña o rol incorrectos');
            }
        });
    }
});

/**
 * Muestra la sección de la aplicación y oculta login
 */
function mostrarApp() {
    document.getElementById('loginSection').classList.add('d-none');
    document.getElementById('appSection').classList.remove('d-none');
    
    // Actualizar información del usuario en la navbar
    const sesion = AuthManager.obtenerSesionActual();
    const rolBadge = AuthManager.esAdmin() ? 
        '<span class="badge bg-danger">Administrador</span>' : 
        '<span class="badge bg-info">Empleado</span>';
    
    document.getElementById('userBadge').textContent = sesion.username;
    document.getElementById('rolBadge').innerHTML = rolBadge;

    // Mostrar/ocultar opciones según rol
    actualizarNavegacionPorRol();
}

/**
 * Actualiza la navegación según el rol del usuario
 */
function actualizarNavegacionPorRol() {
    const categoriasNavItem = document.getElementById('categoriasNavItem');
    
    if (AuthManager.esAdmin()) {
        // Mostrar opción de categorías para admin
        categoriasNavItem.classList.remove('d-none');
    } else {
        // Ocultar para empleados
        categoriasNavItem.classList.add('d-none');
    }
}

/**
 * Cierra la sesión del usuario
 */
function logout() {
    if (confirm('¿Desea cerrar sesión?')) {
        AuthManager.cerrarSesion();
        document.getElementById('appSection').classList.add('d-none');
        document.getElementById('loginSection').classList.remove('d-none');
        document.getElementById('loginForm').reset();
    }
}
