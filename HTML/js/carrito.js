// Obtener carrito de localStorage o crear uno vacío
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contenedor = document.getElementById("lista-carrito");
const totalSpan = document.getElementById("total");

// Mostrar carrito
function mostrarCarrito() {
  contenedor.innerHTML = "";

  if (carrito.length === 0) {
    contenedor.innerHTML = "<p>El carrito está vacío</p>";
    totalSpan.textContent = "0";
    return;
  }

  carrito.forEach((producto, index) => {
    const div = document.createElement("div");
    div.classList.add("item-carrito");
    div.innerHTML = `
        <h3>${producto.title}</h3>
        <p>Precio: $${producto.price}</p>
        <p>Cantidad: ${producto.cantidad}</p>
        <p>Subtotal:$${producto.price*producto.cantidad}</p>
        
        <button onclick="sumar(${index})">+</button>
        <button onclick="restar(${index})">-</button>
        <button onclick="eliminar(${index})">Eliminar</button>
        <hr>
        `;
        contenedor.appendChild(div);
    }
        
)};  

    
  
  calcularTotal();


// Sumar cantidad
function sumar(index) {
  carrito[index].cantidad++;
  guardarCarrito();
  mostrarCarrito();
}

// Restar cantidad
function restar(index) {
  if (carrito[index].cantidad > 1) {
    carrito[index].cantidad--;
  } else {
    carrito.splice(index, 1);
  }
  guardarCarrito();
  mostrarCarrito();
}

// Eliminar producto
function eliminar(index) {
  carrito.splice(index, 1);
  guardarCarrito();
  mostrarCarrito();
}

// Calcular total
function calcularTotal() {
  let total = 0;
  carrito.forEach(producto => {
    total += producto.price * producto.cantidad;
  });
  totalSpan.textContent = total;
}

// Guardar carrito en localStorage
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Mostrar cantidad de productos
function actualizarContador() {
  const contador = document.querySelector("#contador-carrito");
  if (contador) {
    const total = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    contador.textContent = total;
  }
}

// Ejecutar al cargar
mostrarCarrito();
actualizarContador();
