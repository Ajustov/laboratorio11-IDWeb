document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('run-ej13');
  const out = document.getElementById('out-ej13');

  btn.addEventListener('click', () => {
    let total = 0;
    let continuar;

    do {
      const precio = parseFloat(prompt("Ingrese el precio del producto:"));
      if (isNaN(precio) || precio <= 0) { alert("Precio inválido"); continue; }
      total += precio;
      continuar = confirm("¿Desea agregar otro producto?");
    } while (continuar);

    let mensaje;
    if (total > 100) { mensaje = "Descuento 10%"; total *= 0.9; }
    else if (total >= 50) { mensaje = "Cupón 5%"; total *= 0.95; }
    else mensaje = "No aplica descuento";

    console.log("Total final:", total);
    out.textContent = `${mensaje}\nTotal final: ${total.toFixed(2)}`;
  });
});
