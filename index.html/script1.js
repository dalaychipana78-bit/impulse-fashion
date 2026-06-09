/* ==================================
   CARRITO DE COMPRAS
================================== */

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
actualizarCarrito();
/* Inicializar la variable carrito con el carrito guardado en localStorage si existe, o con un arreglo vacío si no existe.
Maneja de forma segura el caso en que no haya datos guardados aún.
Evita errores cuando el almacenamiento está vacío.*/

/* ==================================
   AGREGAR PRODUCTOS
================================== */

function agregarCarrito(nombre, precio) {//Define una función llamada agregarCarrito. Recibe dos datos: nombre: nombre del producto precio: precio del producto
    const producto = {//Crea un objeto llamado producto que representa el artículo que se va a guardar.
        id: Date.now(),//Genera un identificador único usando la fecha y hora actual en milisegundos. Sirve para diferenciar cada producto.
        nombre: nombre,//Guarda el nombre recibido como parámetro.
        precio: precio//Guarda el precio recibido como parámetro.
    };
    carrito.push(producto);//Agrega el objeto producto al arreglo carrito. Es decir, lo mete dentro del carrito de compras.
    guardarCarrito();//Llama a una función que normalmente: Guarda el carrito en localStorage Sirve para no perder los productos aunque se recargue la página.
    actualizarCarrito();//Llama a una función que: Actualiza lo que se muestra en pantalla Refresca la lista del carrito o el contador
    mostrarAlerta(//Muestra un mensaje al usuario.
        `${nombre} agregado al carrito`,//Es un texto dinámico. Muestra el nombre del producto que se agregó.
        "success"//Indica el tipo de mensaje (generalmente verde o de éxito).
    );
}
//Esta función sirve para agregar un producto al carrito de compras, guardarlo y actualizar la pantalla del usuario mostrando un mensaje de confirmación.

/* ==================================
   ACTUALIZAR CARRITO
================================== */

function actualizarCarrito() {//Define una función llamada actualizarCarrito. Su objetivo es refrescar la información del carrito en pantalla.
    const listaCarrito =
        document.getElementById("listaCarrito");//Selecciona el lugar donde se mostrarán los productos.
    const contador =
        document.getElementById("contadorCarrito");//Selecciona el elemento que muestra cuántos productos hay.
    const totalElemento =
        document.getElementById("total");//Selecciona el elemento que muestra el precio total.
    listaCarrito.innerHTML = "";//Limpia la lista del carrito. Evita duplicar productos cada vez que se actualiza.
    let total = 0;//Crea una variable para sumar el total de los productos.
    carrito.forEach(producto => {//carrito.forEach(producto => { ... }) Recorre todos los productos dentro del carrito.
        total += producto.precio;//Suma el precio de cada producto al total.
        //listaCarrito.innerHTML += `...`; Va agregando cada producto como una tarjeta dentro del carrito. Muestra: Nombre del producto Precio
        listaCarrito.innerHTML += `
        <div class="item-carrito">
            <div>
                <h6>${producto.nombre}</h6>
                <small>
                    Bs. ${producto.precio}
                </small>
            </div>
            <button
                class="btn btn-danger btn-sm"
                onclick="eliminarProducto(${producto.id})"> 
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
        `;
        //onclick="eliminarProducto(${producto.id})" Crea un botón para eliminar el producto. Envía el id del producto a la función eliminarProducto.
    });
    contador.textContent = carrito.length;//Muestra cuántos productos hay en el carrito.
    totalElemento.textContent = total;//Muestra la suma total de los precios.
}
//“Esta función actualiza el carrito en la página: muestra los productos, calcula el total y actualiza el número de artículos.”//

/* ==================================
   ELIMINAR PRODUCTO
================================== */

function eliminarProducto(id) {
    carrito = carrito.filter(
        producto => producto.id !== id
    );
    guardarCarrito();
    actualizarCarrito();

}
//“Esta función elimina un producto del carrito según su id, guarda los cambios y actualiza lo que se muestra en la página.”//

/* ==================================
   VACIAR CARRITO
================================== */

function vaciarCarrito() {
    if (carrito.length === 0) {
        mostrarAlerta(
            "El carrito ya está vacío",
            "warning"
        );
        return;
    }
    const confirmar =
        confirm("¿Deseas vaciar el carrito?");
    if (confirmar) {
        carrito = [];
        guardarCarrito();
        actualizarCarrito();
        mostrarAlerta("Carrito vaciado correctamente", "danger");
    }
}
//“Esta función vacía todo el carrito, pero antes pide confirmación al usuario y luego actualiza la página y guarda los cambios.”//
/* ==================================
   GUARDAR LOCALSTORAGE
================================== */

function guardarCarrito() {
    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );
}
//“Esta función guarda el carrito en el navegador convirtiéndolo en texto para que no se pierda aunque se recargue la página.”//
/* ==================================
   BUSCADOR DE PRODUCTOS
================================== */

const buscador =
    document.getElementById("buscador");
if (buscador) {
    buscador.addEventListener("keyup", () => {
        const texto =
            buscador.value.toLowerCase();
        const productos =
            document.querySelectorAll(".producto");
        productos.forEach(producto => {
            const contenido =
                producto.textContent.toLowerCase();
            if (contenido.includes(texto)) {
                producto.style.display = "block";
            } else {
                producto.style.display = "none";
            }
        });
    });
}

/* ==================================
   FORMULARIO DE REGISTRO
================================== */

const formulario =
    document.getElementById("formRegistro");
if (formulario) {
    formulario.addEventListener(
        "submit",
        function (e) {
            e.preventDefault();
            const nombre =
                document.getElementById("nombre").value.trim();
            const correo =
                document.getElementById("correo").value.trim();
            const password =
                document.getElementById("password").value.trim();
            const mensaje =
                document.getElementById("mensaje");
            mensaje.innerHTML = "";
            if (nombre === "" || correo === "" || password === "" ) 
            {
                //mensaje.innerHTML = `
                //<div class="alert alert-danger">
                   // Complete todos los campos.
                //</div>
                //`;
                alert(`Complete todos los campos.`)
                return;
            }

            if (nombre.length < 3) {
                //mensaje.innerHTML = `
                //<div class="alert alert-warning">
                   // El nombre debe tener al menos 3 caracteres.
                //</div>
                //`;
                alert(`El nombre debe tener al menos 3 caracteres.`)
                return;
            }

            if (!validarCorreo(correo)) {
                mensaje.innerHTML = `
                <div class="alert alert-warning">
                    Correo electrónico inválido.
                </div>
                `;
                return;
            }

            if (password.length < 6) {
                mensaje.innerHTML = `
                <div class="alert alert-warning">
                    La contraseña debe tener mínimo 6 caracteres.
                </div>
                `;
                return;
            }
            const usuario = {
                nombre,
                correo
            };

            localStorage.setItem(
                "usuario",
                JSON.stringify(usuario)
            );

            //mensaje.innerHTML = `
           //<div class="alert alert-success">
                //Registro exitoso.
                //Bienvenido ${nombre}
            //</div>
           // `;
           alert(`Registro exitoso. Bienvenido ${nombre}`);
            formulario.reset();
        }
    );
}

/* ==================================
   VALIDAR EMAIL
================================== */

function validarCorreo(correo) {
    const expresion =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return expresion.test(correo);
}



/* ==================================
   ALERTAS GENERALES
================================== */

function mostrarAlerta(texto, tipo) {
    const alerta = document.createElement("div");
    alerta.className =
        `alert alert-${tipo} position-fixed`;
    alerta.style.top = "90px";
    alerta.style.right = "20px";
    alerta.style.zIndex = "9999";
    alerta.innerHTML = texto;
    document.body.appendChild(alerta);
    setTimeout(() => {
        alerta.remove();
    }, 2500);
}

/* ==================================
   MOSTRAR USUARIO GUARDADO
================================== */

window.addEventListener("load", () => {
    const usuario =
        JSON.parse(
            localStorage.getItem("usuario")
        );
    if (usuario) {
        console.log(
           "Usuario registrado:",
           usuario.nombre
        );
    }
});

// Convertir texto a mayúsculas
        function aMayusculas(campo) {
            campo.value = campo.value.toUpperCase();
        }


/* ==================================
   EFECTO SCROLL NAVBAR
================================== */

window.addEventListener("scroll", () => {
    const navbar =
        document.querySelector(".navbar");
    if (window.scrollY > 50) {
        navbar.style.background =
            "#111111";} else {
        navbar.style.background =
            "rgba(17,17,17,.95)";
    }
});

/* ==================================
   BOTÓN FINALIZAR COMPRA
================================== */

function finalizarCompra() {
    if (carrito.length === 0) {
        mostrarAlerta(
            "No hay productos en el carrito",
            "warning");
        return;
    }
    mostrarAlerta(
        "Compra realizada correctamente",
        "success"
    );
    carrito = [];
    guardarCarrito();
    actualizarCarrito();
}
//“Esta función finaliza la compra: si el carrito está vacío muestra un aviso, y si tiene productos muestra éxito, luego vacía el carrito y actualiza la página.”
