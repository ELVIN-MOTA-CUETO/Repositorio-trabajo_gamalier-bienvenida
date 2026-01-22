function saludar() {
    let nombre = document.getElementById("ingresar").value;
    let mensaje = document.getElementById("mensaje");

    if (nombre === "") {
      mensaje.textContent = "⚠️ Debe ingresar un nombre.";
    } else {
      mensaje.textContent = "Bienvenido " + nombre + ", da lo mejor de tí";
    }
  }