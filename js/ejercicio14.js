document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('run-ej14');
  const out = document.getElementById('out-ej14');

  btn.addEventListener('click', () => {
    const presupuesto = parseFloat(prompt("Ingrese su presupuesto:"));
    if (isNaN(presupuesto) || presupuesto <= 0) { out.textContent = "Presupuesto inválido"; return; }

    let total = 0, continuar;
    do {
      const precio = parseFloat(prompt("Ingrese el precio del producto:"));
      if (isNaN(precio) || precio <= 0) { alert("Precio inválido"); continue; }
      if (total + precio > presupuesto) {
        alert("No puede agregar este producto, supera su presupuesto.");
        continuar = false;
        break;
      }
      total += precio;
      continuar = confirm("¿Desea agregar otro producto?");
    } while (continuar);

    out.textContent = `Total gastado: ${total.toFixed(2)} / Presupuesto: ${presupuesto.toFixed(2)}`;
  });
});
