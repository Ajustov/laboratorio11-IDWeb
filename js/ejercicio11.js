document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('run-ej11');
  const out = document.getElementById('out-ej11');

  btn.addEventListener('click', () => {
    const num = prompt("Ingrese un número:");
    if (!/^\d+$/.test(num)) { out.textContent = "Número inválido."; return; }

    const n = num.length;
    const suma = [...num].reduce((acc, d) => acc + Math.pow(+d, n), 0);
    const esArmstrong = suma === +num;

    console.log(`${num} → ${esArmstrong ? 'Sí' : 'No'} es Armstrong`);
    out.textContent = esArmstrong ? `${num} es un número Armstrong.` : `${num} no lo es.`;
  });
});
