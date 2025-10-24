document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('run-ej8');
  const out = document.getElementById('out-ej8');

  btn.addEventListener('click', () => {
    const n = parseInt(prompt("Ingrese un número:"), 10);
    if (isNaN(n) || n < 2) { out.textContent = "Número inválido."; return; }

    const primos = [];
    for (let i = 2; i <= n; i++) {
      let esPrimo = true;
      for (let j = 2; j <= Math.sqrt(i); j++) {
        if (i % j === 0) { esPrimo = false; break; }
      }
      if (esPrimo) primos.push(i);
    }

    console.log("Primos:", primos);
    out.textContent = `Primos hasta ${n}:\n${primos.join(', ')}`;
  });
});
