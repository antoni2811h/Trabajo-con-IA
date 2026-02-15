/**
 * ARCHIVO: products.js
 * Descripción: CRUD de productos y gestión de categorías
 * Módulo: Gestión de productos
 */

// Variable para almacenar el ID del producto en edición
let productoEnEdicion = null;
let categoriaEnEdicion = null;

/**
 * Abre el formulario para crear un nuevo producto
 */
function abrirFormProducto(idProducto = null) {
    // Verificar permisos (solo admin puede crear/editar)
    if (!AuthManager.esAdmin()) {
        alert('Solo administradores pueden crear o editar productos');
        return;
    }

    // Limpiar formulario
    document.getElementById('formProducto').reset();
    productoEnEdicion = null;

    // Cargar categorías en el select
    const categorias = StorageManager.obtenerCategorias();
    const selectCategoria = document.getElementById('productCategoria');
    selectCategoria.innerHTML = '<option value="">Seleccione categoría</option>';
    
    categorias.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.id;
        option.textContent = cat.nombre;
        selectCategoria.appendChild(option);
    });

    // Si es edición, cargar datos
    if (idProducto) {
        const productos = StorageManager.obtenerProductos();
        const producto = productos.find(p => p.id === idProducto);

        if (producto) {
            document.getElementById('productNombre').value = producto.nombre;
            document.getElementById('productCategoria').value = producto.categoria;
            document.getElementById('productStock').value = producto.stock;
            document.getElementById('productPrecio').value = producto.precioUnitario;
            document.getElementById('productMinimo').value = producto.stockMinimo;
            document.getElementById('productDescripcion').value = producto.descripcion || '';

            productoEnEdicion = idProducto;
            document.getElementById('modalProductoTitulo').textContent = 'Editar Producto';
        }
    } else {
        document.getElementById('modalProductoTitulo').textContent = 'Nuevo Producto';
    }

    // Mostrar modal
    const modal = new bootstrap.Modal(document.getElementById('modalProducto'));
    modal.show();
}

/**
 * Guarda o actualiza un producto
 */
function guardarProducto() {
    if (!AuthManager.esAdmin()) {
        alert('No tiene permisos para esta acción');
        return;
    }

    const nombre = document.getElementById('productNombre').value.trim();
    const categoria = parseInt(document.getElementById('productCategoria').value);
    const stock = parseInt(document.getElementById('productStock').value);
    const precio = parseFloat(document.getElementById('productPrecio').value);
    const minimo = parseInt(document.getElementById('productMinimo').value);
    const descripcion = document.getElementById('productDescripcion').value.trim();

    // Validaciones
    if (!nombre || !categoria || stock < 0 || precio <= 0 || minimo < 0) {
        alert('Por favor, ingrese datos válidos');
        return;
    }

    let productos = StorageManager.obtenerProductos();

    if (productoEnEdicion) {
        // Actualizar producto existente
        const index = productos.findIndex(p => p.id === productoEnEdicion);
        if (index !== -1) {
            productos[index] = {
                ...productos[index],
                nombre,
                categoria,
                precioUnitario: precio,
                stockMinimo: minimo,
                descripcion
            };
            alert('Producto actualizado correctamente');
        }
    } else {
        // Crear nuevo producto
        const nuevoProducto = {
            id: StorageManager.obtenerSiguienteId('productos'),
            nombre,
            categoria,
            stock,
            precioUnitario: precio,
            stockMinimo: minimo,
            descripcion
        };

        productos.push(nuevoProducto);
        alert('Producto creado correctamente');

        // Registrar movimiento de entrada inicial
        if (stock > 0) {
            registrarMovimientoInterno('entrada', nuevoProducto.id, stock, 'Stock inicial del producto');
        }
    }

    StorageManager.actualizarProductos(productos);
    cerrarModalProducto();
    cargarProductos();
}

/**
 * Carga y muestra todos los productos en la tabla
 */
function cargarProductos() {
    const productos = StorageManager.obtenerProductos();
    const categorias = StorageManager.obtenerCategorias();
    const tbody = document.getElementById('productosTableBody');
    const selectCategoria = document.getElementById('filtroCategoria');

    // Limpiar tabla
    tbody.innerHTML = '';

    // Llenar select de categorías
    selectCategoria.innerHTML = '<option value="">Todas las categorías</option>';
    categorias.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.id;
        option.textContent = cat.nombre;
        selectCategoria.appendChild(option);
    });

    // Llenar tabla de productos
    productos.forEach(producto => {
        const categoria = categorias.find(c => c.id === producto.categoria);
        const valorTotal = (producto.stock * producto.precioUnitario).toFixed(2);

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${producto.id}</td>
            <td>${producto.nombre}</td>
            <td>${categoria ? categoria.nombre : 'N/A'}</td>
            <td>
                <span class="badge ${producto.stock <= producto.stockMinimo ? 'bg-danger' : 'bg-success'}">
                    ${producto.stock}
                </span>
            </td>
            <td>$${producto.precioUnitario.toFixed(2)}</td>
            <td>$${valorTotal}</td>
            <td>${producto.stockMinimo}</td>
            <td>
                <button class="btn btn-sm btn-info" onclick="abrirFormProducto(${producto.id})" 
                    ${!AuthManager.esAdmin() ? 'disabled' : ''} title="Editar">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="confirmarEliminarProducto(${producto.id})" 
                    ${!AuthManager.esAdmin() ? 'disabled' : ''} title="Eliminar">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;

        tbody.appendChild(row);
    });
}

/**
 * Filtra productos por nombre y categoría
 */
function filtrarProductos() {
    const filtroNombre = document.getElementById('filtroProducto').value.toLowerCase();
    const filtroCategoria = document.getElementById('filtroCategoria').value;
    
    const filas = document.querySelectorAll('#productosTableBody tr');

    filas.forEach(fila => {
        const nombre = fila.cells[1].textContent.toLowerCase();
        const categoria = fila.cells[2].textContent;

        const mostrar = 
            nombre.includes(filtroNombre) &&
            (filtroCategoria === '' || categoria.includes(filtroCategoria));

        fila.style.display = mostrar ? '' : 'none';
    });
}

/**
 * Confirma la eliminación de un producto
 */
function confirmarEliminarProducto(idProducto) {
    if (!AuthManager.esAdmin()) {
        alert('No tiene permisos para estar acción');
        return;
    }

    const productos = StorageManager.obtenerProductos();
    const producto = productos.find(p => p.id === idProducto);

    if (!producto) {
        alert('Producto no encontrado');
        return;
    }

    const mensajeConfirmar = document.getElementById('mensajeConfirmar');
    mensajeConfirmar.textContent = `¿Está seguro de que desea eliminar "${producto.nombre}"? Esta acción no se puede deshacer.`;

    window.productoEliminar = idProducto;
    const modal = new bootstrap.Modal(document.getElementById('modalConfirmar'));
    modal.show();
}

/**
 * Ejecuta la eliminación de un producto
 */
function confirmarEliminar() {
    if (window.productoEliminar) {
        eliminarProducto(window.productoEliminar);
        bootstrap.Modal.getInstance(document.getElementById('modalConfirmar')).hide();
    }
}

/**
 * Elimina un producto del inventario
 */
function eliminarProducto(idProducto) {
    if (!AuthManager.esAdmin()) {
        alert('No tiene permisos para esta acción');
        return;
    }

    let productos = StorageManager.obtenerProductos();
    const index = productos.findIndex(p => p.id === idProducto);

    if (index !== -1) {
        productos.splice(index, 1);
        StorageManager.actualizarProductos(productos);
        alert('Producto eliminado correctamente');
        cargarProductos();
    }
}

/**
 * Cierra el modal de producto
 */
function cerrarModalProducto() {
    bootstrap.Modal.getInstance(document.getElementById('modalProducto')).hide();
    document.getElementById('formProducto').reset();
    productoEnEdicion = null;
}

// ==================== GESTIÓN DE CATEGORÍAS ====================

/**
 * Abre el formulario para crear una nueva categoría
 */
function abrirFormCategoria(idCategoria = null) {
    if (!AuthManager.esAdmin()) {
        alert('Solo administradores pueden gestionar categorías');
        return;
    }

    document.getElementById('formCategoria').reset();
    categoriaEnEdicion = null;

    if (idCategoria) {
        const categorias = StorageManager.obtenerCategorias();
        const categoria = categorias.find(c => c.id === idCategoria);

        if (categoria) {
            document.getElementById('categoriaNombre').value = categoria.nombre;
            document.getElementById('categoriaDescripcion').value = categoria.descripcion || '';
            categoriaEnEdicion = idCategoria;
            document.getElementById('modalCategoriaTitulo').textContent = 'Editar Categoría';
        }
    } else {
        document.getElementById('modalCategoriaTitulo').textContent = 'Nueva Categoría';
    }

    const modal = new bootstrap.Modal(document.getElementById('modalCategoria'));
    modal.show();
}

/**
 * Guarda o actualiza una categoría
 */
function guardarCategoria() {
    if (!AuthManager.esAdmin()) {
        alert('No tiene permisos para esta acción');
        return;
    }

    const nombre = document.getElementById('categoriaNombre').value.trim();
    const descripcion = document.getElementById('categoriaDescripcion').value.trim();

    if (!nombre) {
        alert('Por favor, ingrese el nombre de la categoría');
        return;
    }

    let categorias = StorageManager.obtenerCategorias();

    if (categoriaEnEdicion) {
        // Actualizar
        const index = categorias.findIndex(c => c.id === categoriaEnEdicion);
        if (index !== -1) {
            categorias[index] = { ...categorias[index], nombre, descripcion };
            alert('Categoría actualizada correctamente');
        }
    } else {
        // Crear nueva
        const nuevaCategoria = {
            id: StorageManager.obtenerSiguienteId('categorias'),
            nombre,
            descripcion
        };
        categorias.push(nuevaCategoria);
        alert('Categoría creada correctamente');
    }

    StorageManager.actualizarCategorias(categorias);
    cerrarModalCategoria();
    cargarCategorias();
}

/**
 * Carga y muestra las categorías en tarjetas
 */
function cargarCategorias() {
    const categorias = StorageManager.obtenerCategorias();
    const container = document.getElementById('categoriasContainer');

    container.innerHTML = '';

    categorias.forEach(categoria => {
        const card = document.createElement('div');
        card.className = 'col-md-4 mb-3';
        card.innerHTML = `
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title">${categoria.nombre}</h5>
                    <p class="card-text">${categoria.descripcion || 'Sin descripción'}</p>
                    <button class="btn btn-sm btn-info" onclick="abrirFormCategoria(${categoria.id})">
                        <i class="fas fa-edit"></i> Editar
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="eliminarCategoria(${categoria.id})">
                        <i class="fas fa-trash"></i> Eliminar
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

/**
 * Elimina una categoría
 */
function eliminarCategoria(idCategoria) {
    if (!AuthManager.esAdmin()) {
        alert('No tiene permisos para esta acción');
        return;
    }

    if (!confirm('¿Está seguro de que desea eliminar esta categoría?')) {
        return;
    }

    let categorias = StorageManager.obtenerCategorias();
    const index = categorias.findIndex(c => c.id === idCategoria);

    if (index !== -1) {
        categorias.splice(index, 1);
        StorageManager.actualizarCategorias(categorias);
        alert('Categoría eliminada correctamente');
        cargarCategorias();
    }
}

/**
 * Cierra el modal de categoría
 */
function cerrarModalCategoria() {
    bootstrap.Modal.getInstance(document.getElementById('modalCategoria')).hide();
    document.getElementById('formCategoria').reset();
    categoriaEnEdicion = null;
}

/**
 * Obtiene una categoría por ID
 */
function obtenerCategoriaPorId(idCategoria) {
    const categorias = StorageManager.obtenerCategorias();
    return categorias.find(c => c.id === idCategoria);
}

/**
 * Registra un movimiento interno (sin interfaz visual)
 */
function registrarMovimientoInterno(tipo, idProducto, cantidad, descripcion) {
    const movimientos = StorageManager.obtenerMovimientos();
    
    const nuevoMovimiento = {
        id: StorageManager.obtenerSiguienteId('movimientos'),
        fecha: new Date().toISOString(),
        tipo,
        producto: idProducto,
        cantidad,
        usuario: 'Sistema',
        descripcion
    };

    movimientos.push(nuevoMovimiento);
    StorageManager.actualizarMovimientos(movimientos);
}
