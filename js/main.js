// Lista de productos a clasificar
const productos = ["crema", "lechuga", "banana", "azucar", "manzana", "espinaca", "sal"];

// Variables para dinfir que cajas existen
let pendientes, frios, verduras, frutas, descartados;

const destinoCorrecto = {
  crema: "Frios",
  lechuga: "Verduras",
  espinaca: "Verduras",
  banana: "Frutas",
  manzana: "Frutas",
  azucar: "Descartar",
  sal: "Descartar"
};

//Función para reiniciar el juego, reseteando los arrays a su estado inicial
function reiniciarJuego() {
  pendientes = [...productos];
  frios = [];
  verduras = [];
  frutas = [];
  descartados = [];
  console.log("Juego reiniciado");
}

//Funcion para mostrar estado actual del juego, mostrando los productos en cada caja y los pendientes
function mostrarEstado() {
  console.log("ESTADO:", { pendientes, frios, verduras, frutas, descartados });

  alert(
    "📦 ESTADO DEL JUEGO\n\n" +
      "Pendientes:\n" + (pendientes.join(" - ") || "-") + "\n\n" +
      "Frios:\n" + (frios.join(" - ") || "-") + "\n\n" +
      "Verduras:\n" + (verduras.join(" - ") || "-") + "\n\n" +
      "Frutas:\n" + (frutas.join(" - ") || "-") + "\n\n" +
      "Descartados:\n" + (descartados.join(" - ") || "-")
  );
}

//Función para organizar un producto, mostrando los pendientes y preguntando por el destino correcto, validando la respuesta y actualizando el estado del juego
function organizarProducto() {
  if (pendientes.length === 0) {
    alert("No quedan productos pendientes.");
    return;
  }

  let listaPendientes = "PENDIENTES:\n\n";
  for (let i = 0; i < pendientes.length; i++) {
    listaPendientes += `${i + 1}) ${pendientes[i]}\n`;
  }

  const numeroIngresado = prompt(listaPendientes + "\nElegí un número (Cancelar vuelve al menú):");
  if (numeroIngresado === null) return;

  const indiceElegido = Number(numeroIngresado) - 1;
  if (isNaN(indiceElegido) || indiceElegido < 0 || indiceElegido >= pendientes.length) {
    alert("Número inválido.");
    return;
  }

  const productoElegido = pendientes[indiceElegido];
  const destinoEsperado = destinoCorrecto[productoElegido];

  while (true) {
    const opcionCaja = prompt(
      `Producto: ${productoElegido}\n\n` +
        "¿Dónde lo guardás?\n" +
        "1) Frios\n" +
        "2) Verduras\n" +
        "3) Frutas\n" +
        "4) Descartar\n\n" +
        "Cancelar vuelve al menú"
    );

    if (opcionCaja === null) return;

    const opcion = opcionCaja.trim();

    let destinoElegido = "";

  switch (opcion) {
    case "1":
      destinoElegido = "Frios";
      break;
    case "2":
      destinoElegido = "Verduras";
      break;
    case "3":
      destinoElegido = "Frutas";
      break;
    case "4":
      destinoElegido = "Descartar";
      break;
    default:
      alert("Opción inválida.");
      continue;
}

    // Si está mal, devuelto mensaje de error
    if (destinoElegido !== destinoEsperado) {
      alert("❌ Incorrecto. Volvé a intentar.");
      continue;
    }

    // Si está bien lo saco de pendientes con splice
    pendientes.splice(indiceElegido, 1);

    // Y lo agrega a la caja correspondiente con push
    switch (destinoEsperado) {
  case "Frios":
    frios.push(productoElegido);
    break;
  case "Verduras":
    verduras.push(productoElegido);
    break;
  case "Frutas":
    frutas.push(productoElegido);
    break;
  case "Descartar":
    descartados.push(productoElegido);
    break;
}

    console.log("OK:", productoElegido, "->", destinoElegido);
    alert(`✅ Correcto: "${productoElegido}" fue guardado.`);
    return;
  }
}

//funcion jugar
function jugar() {
  alert(
    "🧺 MINIJUEGO: CLASIFICAR PRODUCTOS\n\n" +
      "Reglas:\n" +
      "- Cada producto tiene una caja correcta.\n" +
      "- Si no corresponde a ninguna caja, se DESCARTA.\n" +
      "Empecemos!"
  );

  reiniciarJuego();

  while (true) {
    if (pendientes.length === 0) {
      mostrarEstado();
      alert("🎉 Terminaste todos los productos.");
      break;
    }

    const opcionMenu = prompt(
      "MENÚ\n\n" +
        "1) Ver estado\n" +
        "2) Organizar producto\n" +
        "3) Salir\n\n" +
        "Ingresá 1, 2 o 3:"
    );

    if (opcionMenu === null) break;

    const opcion = opcionMenu.trim();

    switch (opcion) {
      case "1":
        mostrarEstado();
        break;

      case "2":
        organizarProducto();
        break;

      case "3":
        alert("Saliste del juego.");
        break; 

      default:
        alert("Opción inválida.");
    }

    if (opcion === "3") break;
  }
}

//ejecuta el juego, ejecuta funcion jugar
jugar();

