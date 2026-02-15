/**
 * ARCHIVO: movements.js
 * Descripción: Gestión de movimientos de inventario (entradas y salidas)
 * Módulo: Historial y registro de movimientos
 */

/**
 * Abre el formulario para registrar un nuevo movimiento
 */
function abrirFormMovimiento() {
    // Limpiar formulario
    document.getElementById('formMovimiento').reset();

    // Cargar productos en el select
    const productos = StorageManager.obtenerProductos();
    const selectProducto = document.getElementById('movimientoProducto');
    selectProducto.innerHTML = '<option value="">Seleccione producto</option>';

    productos.forEach(prod => {
        const option = document.createElement('option');
        option.value = prod.id;
        option.textContent = prod.nombre;
        selectProducto.appendChild(option);
    });

    const modal = new bootstrap.Modal(document.getElementById('modalMovimiento'));
    modal.show();
}

/**
 * Guarda un nuevo movimiento
 */
function guardarMovimiento() {
    const tipo = document.getElementById('movimientoTipo').value;
    const idProducto = parseInt(document.getElementById('movimientoProducto').value);
    const cantidad = parseInt(document.getElementById('movimientoCantidad').value);
    const descripcion = document.getElementById('movimientoDescripcion').value.trim();

    // Validaciones
    if (!tipo || !idProducto || cantidad <= 0) {
        alert('Por favor, complete los campos requeridos correctamente');
        return;
    }

    let productos = StorageManager.obtenerProductos();
    const producto = productos.find(p => p.id === idProducto);

    if (!producto) {
        alert('Producto no encontrado');
        return;
    }

    // Realizar el movimiento
    if (tipo === 'salida' && producto.stock < cantidad) {
        alert(`Stock insuficiente. Disponible: ${producto.stock}`);
        return;
    }

    // Actualizar stock
    if (tipo === 'entrada') {
        producto.stock += cantidad;
    } else if (tipo === 'salida') {
        producto.stock -= cantidad;
    }

    StorageManager.actualizarProductos(productos);

    // Registrar movimiento en el historial
    const movimientos = StorageManager.obtenerMovimientos();
    const nuevoMovimiento = {
        id: StorageManager.obtenerSiguienteId('movimientos'),
        fecha: new Date().toISOString(),
        tipo,
        producto: idProducto,
        cantidad,
        usuario: AuthManager.obtenerUsernameActual(),
        descripcion: descripcion || (tipo === 'entrada' ? 'Compra de productos' : 'Venta/Pérdida de productos')
    };

    movimientos.push(nuevoMovimiento);
    StorageManager.actualizarMovimientos(movimientos);

    alert(`Movimiento registrado exitosamente. Nuevo stock: ${producto.stock}`);

    cerrarModalMovimiento();
    cargarMovimientos();
    cargarProductos(); // Actualizar vista de productos
}

/**
 * Carga y muestra el historial de movimientos
 */
function cargarMovimientos() {
    const movimientos = StorageManager.obtenerMovimientos();
    const productos = StorageManager.obtenerProductos();
    const tbody = document.getElementById('movimientosTableBody');

    // Ordenar movimientos por fecha descendente (más recientes primero)
    const movimientosOrdenados = [...movimientos].sort((a, b) => 
        new Date(b.fecha) - new Date(a.fecha)
    );

    tbody.innerHTML = '';

    movimientosOrdenados.forEach(movimiento => {
        const producto = productos.find(p => p.id === movimiento.producto);
        const fecha = new Date(movimiento.fecha).toLocaleString('es-ES');
        const tipoBadge = movimiento.tipo === 'entrada' 
            ? '<span class="badge bg-success">Entrada</span>' 
            : '<span class="badge bg-danger">Salida</span>';

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${fecha}</td>
            <td>${tipoBadge}</td>
            <td>${producto ? producto.nombre : 'Producto no encontrado'}</td>
            <td>${movimiento.cantidad}</td>
            <td>${movimiento.usuario}</td>
            <td>${movimiento.descripcion || '-'}</td>
        `;

        tbody.appendChild(row);
    });

    // Si no hay movimientos
    if (movimientosOrdenados.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">No hay movimientos registrados</td></tr>';
    }
}

/**
 * Filtra movimientos por tipo, fecha y producto
 */
function filtrarMovimientos() {
    const filtroTipo = document.getElementById('filtroTipo').value;
    const filtroFecha = document.getElementById('filtroFecha').value;
    const filtroProducto = document.getElementById('filtroProductoMovimiento').value.toLowerCase();

    const filas = document.querySelectorAll('#movimientosTableBody tr');

    filas.forEach(fila => {
        const tipo = fila.cells[1].textContent.toLowerCase();
        const fecha = fila.cells[0].textContent;
        const producto = fila.cells[2].textContent.toLowerCase();

        let mostrar = true;

        // Filtrar por tipo
        if (filtroTipo && !tipo.includes(filtroTipo)) {
            mostrar = false;
        }

        // Filtrar por fecha
        if (filtroFecha) {
            const fechaMovimiento = new Date(fecha).toISOString().split('T')[0];
            if (fechaMovimiento !== filtroFecha) {
                mostrar = false;
            }
        }

        // Filtrar por producto
        if (filtroProducto && !producto.includes(filtroProducto)) {
            mostrar = false;
        }

        fila.style.display = mostrar ? '' : 'none';
    });
}

/**
 * Cierra el modal de movimiento
 */
function cerrarModalMovimiento() {
    bootstrap.Modal.getInstance(document.getElementById('modalMovimiento')).hide();
    document.getElementById('formMovimiento').reset();
}

/**
 * Obtiene estadísticas de movimientos
 * @returns {Object} Objeto con estadísticas
 */
function obtenerEstadísticasMovimientos() {
    const movimientos = StorageManager.obtenerMovimientos();
    const productos = StorageManager.obtenerProductos();

    let totalEntradas = 0;
    let totalSalidas = 0;
    const productosMovimientos = {};

    movimientos.forEach(mov => {
        if (mov.tipo === 'entrada') {
            totalEntradas += mov.cantidad;
        } else if (mov.tipo === 'salida') {
            totalSalidas += mov.cantidad;
        }

        // Contar movimientos por producto
        if (!productosMovimientos[mov.producto]) {
            productosMovimientos[mov.producto] = 0;
        }
        productosMovimientos[mov.producto]++;
    });

    // Obtener top 5 productos más movimentados
    const topProductos = Object.entries(productosMovimientos)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    return {
        totalMovimientos: movimientos.length,
        totalEntradas,
        totalSalidas,
        topProductos: topProductos.map(([idProd, count]) => {
            const prod = productos.find(p => p.id === parseInt(idProd));
            return { nombre: prod?.nombre || 'N/A', movimientos: count };
        })
    };
}

/**
 * Obtiene productos con bajo stock
 * @returns {Array} Array de productos con bajo stock
 */
function obtenerProductosConBajoStock() {
    const productos = StorageManager.obtenerProductos();
    return productos.filter(p => p.stock <= p.stockMinimo);
}
