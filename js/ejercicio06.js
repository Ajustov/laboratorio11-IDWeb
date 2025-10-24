document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('run-ej6');
  const out = document.getElementById('out-ej6');

  btn.addEventListener('click', () => {
    const num = parseInt(prompt("Ingrese un número:"), 10);
    if (isNaN(num)) { out.textContent = "Número inválido."; return; }

    let tabla = "";
    for (let i = 1; i <= 12; i++) {
      tabla += `${num} × ${i} = ${num * i}\n`;
      console.log(`${num} × ${i} = ${num * i}`);
    }

    out.textContent = tabla;
  });
});
