document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('run-ej9');
  const out = document.getElementById('out-ej9');

  btn.addEventListener('click', () => {
    const n = parseInt(prompt("Ingrese N:"), 10);
    if (isNaN(n) || n <= 0) { out.textContent = "Número inválido."; return; }

    let suma = 0;
    for (let i = 1; i <= n; i++) {
      if (i % 5 === 0) continue;
      suma += i;
      console.log(`Suma parcial (${i}): ${suma}`);
    }

    out.textContent = `Suma total (sin múltiplos de 5): ${suma}`;
  });
});
