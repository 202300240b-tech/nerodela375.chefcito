let ventas = JSON.parse(localStorage.getItem("ventas")) || [];
let inventario = JSON.parse(localStorage.getItem("inventario")) || [
    {nombre:"Arroz", stock:25, minimo:10},
    {nombre:"Limón", stock:2, minimo:5},
    {nombre:"Pollo", stock:8.5, minimo:5}
];
let reservas = JSON.parse(localStorage.getItem("reservas")) || [];
let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
// Navegación entre secciones
const menuItems = document.querySelectorAll('.menu-item');
const secciones = document.querySelectorAll('.seccion');
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');

menuItems.forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Quitar clase activa de todos
        menuItems.forEach(i => i.classList.remove('active'));
        secciones.forEach(s => s.classList.remove('activa'));
        
        // Agregar clase activa al seleccionado
        this.classList.add('active');
        const seccionId = this.getAttribute('href').substring(1);
        document.getElementById(seccionId).classList.add('activa');
        
        // Cerrar menú en móvil
        if(window.innerWidth < 768) sidebar.classList.remove('mostrar');
    });
});

// Mostrar/Ocultar menú lateral
menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('mostrar');
});

// --------------------------
// LÓGICA DE PEDIDOS
// --------------------------
function agregarPedido() {

    const tipo = document.getElementById('tipoPedido').value;
    const dato = document.getElementById('datoPedido').value;
    const prod = document.getElementById('productoPedido').value;
    const cant = document.getElementById('cantidadPedido').value;

    if(!prod || !cant){

        alert('Completa los datos obligatorios');

        return;
    }

    const pedido = {

        id: Math.floor(Math.random()*10000),

        tipo: tipo,

        dato: dato,

        producto: prod,

        cantidad: cant,

        estado: 'Pendiente'

    };

    pedidos.push(pedido);

    localStorage.setItem("pedidos", JSON.stringify(pedidos));

    mostrarPedidos();

    // LIMPIAR

    document.getElementById('datoPedido').value = '';
    document.getElementById('productoPedido').value = '';
    document.getElementById('cantidadPedido').value = '';

}
function mostrarPedidos(){

    const tabla = document.getElementById('listaPedidos');

    tabla.innerHTML = '';

    pedidos.forEach((pedido,index)=>{

        tabla.innerHTML += `

        <tr>

            <td>#${pedido.id}</td>

            <td>${pedido.tipo}</td>

            <td>
                ${pedido.dato} - 
                ${pedido.producto} 
                (x${pedido.cantidad})
            </td>

            <td>

                <span class="estado pendiente">

                    ${pedido.estado}

                </span>

            </td>

            <td>

                <button 
                class="btn-principal"
                style="padding:0.3rem 0.6rem; font-size:0.8rem"
                onclick="completarPedido(${index})">

                    ✓ Listo

                </button>

                <button 
                class="btn-principal"
                style="padding:0.3rem 0.6rem; font-size:0.8rem; background:red;"
                onclick="eliminarPedido(${index})">

                    ✕
                </button>

            </td>

        </tr>

        `;
    });

}
function completarPedido(boton){

    const fila = boton.parentElement.parentElement;

    const estado = fila.querySelector('.estado');

    estado.innerHTML = 'Entregado';

    estado.style.background = '#16a34a';

    estado.style.color = 'white';

    boton.innerHTML = 'Completado';

    boton.disabled = true;

}
function completarPedido(index){

    pedidos[index].estado = "Entregado";

    // CREAR VENTA AUTOMÁTICA
    const venta = {

        id: pedidos[index].id,
        descripcion: pedidos[index].producto + " x" + pedidos[index].cantidad,
        total: calcularTotal(pedidos[index]),
        fecha: new Date().toLocaleString()

    };

    ventas.push(venta);

    localStorage.setItem("ventas", JSON.stringify(ventas));

    localStorage.setItem("pedidos", JSON.stringify(pedidos));

    mostrarPedidos();

    mostrarVentas();

    actualizarDashboard();


}
function eliminarPedido(index){

    pedidos.splice(index,1);

    localStorage.setItem("pedidos", JSON.stringify(pedidos));

    mostrarPedidos();

}
mostrarPedidos();

// --------------------------
// LÓGICA DE RESERVAS
// --------------------------
function agregarReserva() {

    const nombre = document.getElementById('nombreRes').value;
    const tel = document.getElementById('telRes').value;
    const fecha = document.getElementById('fechaRes').value;
    const hora = document.getElementById('horaRes').value;
    const pers = document.getElementById('persRes').value;

    if(!nombre || !fecha || !hora){
        alert('Completa los datos obligatorios');
        return;
    }

    const reserva = {

        id: Math.floor(Math.random()*10000),
        nombre,
        tel,
        fecha,
        hora,
        personas: pers,
        estado: "Confirmada"

    };

    reservas.push(reserva);

    localStorage.setItem("reservas", JSON.stringify(reservas));

    mostrarReservas();

    // limpiar
    document.getElementById('nombreRes').value = '';
    document.getElementById('telRes').value = '';
    document.getElementById('fechaRes').value = '';
    document.getElementById('horaRes').value = '';
    document.getElementById('persRes').value = '';
}
function mostrarReservas(){

    const tabla = document.getElementById('listaReservas');

    tabla.innerHTML = '';

    reservas.forEach((r,index)=>{

        tabla.innerHTML += `

        <tr>

            <td>${r.fecha.split('-').reverse().join('/')}</td>
            <td>${r.hora}</td>
            <td>${r.nombre}</td>
            <td>${r.personas} Personas</td>

            <td>
                <span class="estado listo">
                    ${r.estado}
                </span>
            </td>

            <td>
                <button class="btn-principal"
                style="padding:0.3rem 0.6rem; font-size:0.8rem"
                onclick="confirmarReserva(${index})">
                    ✓
                </button>

                <button class="btn-principal"
                style="padding:0.3rem 0.6rem; font-size:0.8rem; background:red"
                onclick="eliminarReserva(${index})">
                    ✕
                </button>
            </td>

        </tr>

        `;
    });

}
function confirmarReserva(index){

    reservas[index].estado = "Confirmada";

    localStorage.setItem("reservas", JSON.stringify(reservas));

    mostrarReservas();
}
function eliminarReserva(index){

    reservas.splice(index,1);

    localStorage.setItem("reservas", JSON.stringify(reservas));

    mostrarReservas();
}
mostrarReservas();

// --------------------------
// LÓGICA DE INVENTARIO
// --------------------------
function registrarMovimiento() {

    const nombre = document.getElementById('nombreProd').value;
    const cant = parseFloat(document.getElementById('cantProd').value);
    const tipo = document.getElementById('tipoMov').value;

    if(!nombre || !cant){
        alert('Ingresa nombre y cantidad');
        return;
    }

    let producto = inventario.find(p => p.nombre.toLowerCase() === nombre.toLowerCase());

    // si no existe lo crea
    if(!producto){
        producto = {
            nombre: nombre,
            stock: 0,
            minimo: 5
        };
        inventario.push(producto);
    }

    // actualizar stock
    if(tipo === "entrada"){
        producto.stock += cant;
    } else {
        producto.stock -= cant;
        if(producto.stock < 0) producto.stock = 0;
    }

    localStorage.setItem("inventario", JSON.stringify(inventario));

    mostrarInventario();

    alert(`Movimiento registrado: ${tipo} de ${cant} unidades de ${nombre}`);

    // limpiar
    document.getElementById('nombreProd').value = '';
    document.getElementById('cantProd').value = '';

}
function mostrarInventario(){

    const tabla = document.getElementById("stockActual");

    tabla.innerHTML = "";

    inventario.forEach(prod => {

        let estado = "";
        let clase = "";

        if(prod.stock <= 0){
            estado = "❌ Agotado";
            clase = "critico";
        }
        else if(prod.stock <= prod.minimo){
            estado = "⚠️ Stock Bajo";
            clase = "bajo";
        }
        else{
            estado = "✅ Disponible";
            clase = "ok";
        }

        tabla.innerHTML += `
<tr>
    <td>${prod.nombre}</td>
    <td>${prod.stock.toFixed(2)}</td>
    <td>kg</td>
    <td>${prod.minimo}</td>
    <td><span class="estado ${clase}">${estado}</span></td>
    <td>
        <button 
        class="btn-principal"
        style="padding:0.3rem 0.6rem; font-size:0.8rem; background:red"
        onclick="eliminarProducto('${prod.nombre}')">
            ✕
        </button>
    </td>
</tr>
`;
    });

}
function eliminarProducto(nombre){

    inventario = inventario.filter(p => p.nombre !== nombre);

    localStorage.setItem("inventario", JSON.stringify(inventario));

    mostrarInventario();

    alert("Producto eliminado del inventario");
}
mostrarInventario();

// --------------------------
// CREAR FUNCIÓN PRINCIPAL
// --------------------------
function actualizarDashboard(){

    // PEDIDOS
    const totalPedidos = pedidos.length;
    const pedidosActivos = pedidos.filter(p => p.estado === "Pendiente").length;

    // RESERVAS
    const totalReservas = reservas.length;

    // INVENTARIO BAJO
    const productosBajoStock = inventario.filter(p => p.stock <= p.minimo).length;

    // CAJA
    let totalIngresos = ventas.reduce((sum, v) => sum + v.total, 0);
    if(document.getElementById("dashIngresos")){
    document.getElementById("dashIngresos").textContent = "S/ " + totalIngresos.toFixed(2);
}
    const totalEgresos = egresos;

    // ACTUALIZAR EN HTML (si existen los elementos)

    if(document.getElementById("dashPedidos")){
        document.getElementById("dashPedidos").textContent = totalPedidos;
    }

    if(document.getElementById("dashActivos")){
        document.getElementById("dashActivos").textContent = pedidosActivos;
    }

    if(document.getElementById("dashReservas")){
        document.getElementById("dashReservas").textContent = totalReservas;
    }

    if(document.getElementById("dashStock")){
        document.getElementById("dashStock").textContent = productosBajoStock;
    }

    if(document.getElementById("dashIngresos")){
        document.getElementById("dashIngresos").textContent = "S/ " + totalIngresos.toFixed(2);
    }
}
setInterval(actualizarDashboard, 1000);






function calcularTotal(pedido){

    // precios simulados según producto
    let precio = 0;

    if(pedido.producto.toLowerCase().includes("lomo")) precio = 32;
    else if(pedido.producto.toLowerCase().includes("ceviche")) precio = 35;
    else if(pedido.producto.toLowerCase().includes("mostrito")) precio = 28;
    else precio = 20;

    return precio * pedido.cantidad;
}
function mostrarVentas(){

    const tabla = document.querySelector("#ventas tbody");

    if(!tabla) return;

    tabla.innerHTML = "";

    ventas.forEach(v => {

        tabla.innerHTML += `
        <tr>
            <td>${v.fecha}</td>
            <td>Cliente General</td>
            <td>S/ ${v.total.toFixed(2)}</td>
            <td><span class="etiqueta">Boleta</span></td>
            <td><span class="estado entregado">Pagado</span></td>
        </tr>
        `;
    });
}




// --------------------------
// LÓGICA DE CAJA
// --------------------------
let ingresos = 1850.00;
let egresos = 150.00;

function registrarCaja() {
    const tipo = document.getElementById('tipoMovCaja').value;
    const concepto = document.getElementById('conceptoCaja').value;
    const monto = parseFloat(document.getElementById('montoCaja').value);

    if(!concepto || !monto) return alert('Completa todos los campos');

    if(tipo === 'ingreso') ingresos += monto;
    if(tipo === 'egreso') egresos += monto;

    // Actualizar vista
    document.getElementById('ingresosDia').textContent = `S/ ${ingresos.toFixed(2)}`;
    document.getElementById('egresosDia').textContent = `S/ ${egresos.toFixed(2)}`;

    alert(`✅ Movimiento guardado: •${tipo}• - S/ ${monto.toFixed(2)}`);

    // Limpiar
    document.getElementById('conceptoCaja').value = '';
    document.getElementById('montoCaja').value = '';
}