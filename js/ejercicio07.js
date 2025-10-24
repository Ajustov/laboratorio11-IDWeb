document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('run-ej7');
  const out = document.getElementById('out-ej7');

  btn.addEventListener('click', () => {
    let monto = parseInt(prompt("Ingrese el monto a retirar:"), 10);
    if (isNaN(monto) || monto <= 0) { out.textContent = "Monto inválido."; return; }

    const billetes = [100, 50, 20, 10];
    const resultado = {};

    for (let b of billetes) {
      resultado[b] = Math.floor(monto / b);
      monto %= b;
      console.log(`Billetes de ${b}: ${resultado[b]}`);
    }

    out.textContent = `Desglose:\n${Object.entries(resultado).map(([b, c]) => `${b}: ${c}`).join('\n')}`;
  });
});
