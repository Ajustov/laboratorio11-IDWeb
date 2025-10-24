
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('run-ej5');
  const out = document.getElementById('out-ej5');

  btn.addEventListener('click', () => {
    let pares = 0, impares = 0;

    for (let i = 1; i <= 10; i++) {
      const num = parseInt(prompt(`Ingrese el número ${i}:`), 10);
      if (isNaN(num)) { alert("Ingrese un número válido."); i--; continue; }

      if (num % 2 === 0) pares++;
      else impares++;

      console.log(`Número ${num} → ${num % 2 === 0 ? 'par' : 'impar'}`);
    }

    out.textContent = `Pares: ${pares}\nImpares: ${impares}`;
  });
});
