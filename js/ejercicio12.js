document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('run-ej12');
  const out = document.getElementById('out-ej12');

  btn.addEventListener('click', () => {
    let opcion;
    do {
      opcion = prompt("1. Promedio notas\n2. Máximo\n3. Mínimo\n4. Pares/Impares\n5. Por encima del promedio\n6. Rango pares/impares\n7. Tabla multiplicar\n8. Salir");
      switch(opcion) {
        case '1': alert("Promedio de notas..."); break;
        case '7': alert("Tabla de multiplicar..."); break;
      }
    } while (opcion !== '8');
  });
});
