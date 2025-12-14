const productoContainer = document.querySelector(".productos");

fetch("https://dummyjson.com/products/category/smartphones")
  .then(res => res.json())
  .then(data => {
    const productos = data.products.slice(0, 4);
    console.log(productos);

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
};

//array par ael carrito//
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
//agregamos productos al carrito//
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

  guardarCarrito();
  actualizarContador();
}


//guardar en el localStorage//
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}
//actualizar numero de carrito //
function actualizarContador() {
  const contador = document.getElementById("contador-carrito");
  if (contador) {
    contador.textContent = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    }
  }
  
actualizarContador();


