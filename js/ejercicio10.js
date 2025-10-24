document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('run-ej10');
  const out = document.getElementById('out-ej10');

  btn.addEventListener('click', () => {
    let opcion;
    do {
      opcion = prompt("1. Área del círculo\n2. Área del rectángulo\n3. Salir\nElija una opción:");
      if (opcion === '1') {
        const r = parseFloat(prompt("Radio:"));
        out.textContent = `Área círculo: ${(Math.PI * r ** 2).toFixed(2)}`;
      } else if (opcion === '2') {
        const a = parseFloat(prompt("Ancho:"));
        const b = parseFloat(prompt("Alto:"));
        out.textContent = `Área rectángulo: ${(a * b).toFixed(2)}`;
      }
    } while (opcion !== '3');
  });
});
