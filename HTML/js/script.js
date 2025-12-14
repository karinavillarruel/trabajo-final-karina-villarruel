console.log("JS conectado correctamente");

// Función para manejar el formulario
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactoForm");
  const msg = document.getElementById("msg");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // Evita recargar la página

      const nombre = document.getElementById("nombre").value.trim();
      const correo = document.getElementById("correo").value.trim();
      const mensaje = document.getElementById("mensaje").value.trim();

      if (nombre === "" || correo === "" || mensaje === "") {
        msg.textContent = "Todos los campos son obligatorios";
        msg.style.color = "red";
        return;
      }

      if (!correo.includes("@")) {
        msg.textContent = "⚠ Ingresa un Correo Válido ";
        msg.style.color = "red";
        return;
      }

      msg.textContent = "Formulario enviado correctamente ✔";
      msg.style.color = "green";
    });
  }
});

// Función para mostrar los productos
const productoContainer = document.querySelector(".productos");

if (productoContainer) {
  fetch("https://dummyjson.com/products/category/smartphones")
    .then(res => res.json())
    .then(data => {
      const productos = data.products.slice(0, 4);

      productos.forEach(producto => {
        productoContainer.innerHTML += `
          <article class="card">
            <img src="${producto.thumbnail}" alt="${producto.title}">
            <h3>${producto.title}</h3>
            <p>$${producto.price}</p>
            <button 
              class="btn-carrito"
              data-id="${producto.id}"
              data-title="${producto.title}"
              data-price="${producto.price}"
              data-img="${producto.thumbnail}"
            >
              Agregar al carrito
            </button>
          </article>
        `;
      });

      activarBotonesCarrito();
    })
    .catch(error => console.error(error));
}

// Función para activar los botones de "Agregar al carrito"
function activarBotonesCarrito() {
  const botones = document.querySelectorAll(".btn-carrito");

  botones.forEach(boton => {
    boton.addEventListener("click", () => {
      const producto = {
        id: Number(boton.dataset.id),
        title: boton.dataset.title,
        price: Number(boton.dataset.price),
        img: boton.dataset.img
      };

      agregarAlCarrito(producto);
    });
  });
}

// Definir la función para agregar productos al carrito
function agregarAlCarrito(producto) {
  console.log("Producto agregado:", producto);
  // Aquí agrega el producto al carrito (localStorage o array)
}
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function agregarAlCarrito(producto) {
  const existe = carrito.find(item => item.id === producto.id);

  if (existe) {
    existe.cantidad++;
  } else {
    carrito.push({
      id: producto.id,
      title: producto.title,
      price: producto.price,
      img: producto.img,
      cantidad: 1
    });
  }

  localStorage.setItem("carrito", JSON.stringify(carrito));
  actualizarContador();
}
function actualizarContador() {
  const contador = document.getElementById("contador-carrito");

  if (!contador) return;

  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  const total = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  contador.textContent = total;
}
actualizarContador();

