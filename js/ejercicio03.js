document.addEventListener('DOMContentLoaded', function () {//Esto asegura que todo el código dentro solo se ejecute cuando el documento HTML haya terminado de cargarse completamente.
    const btn = document.getElementById('run-ej3');//Hace referencia al botón que el usuario presionará para ejecutar el ejercicio.
    const out = document.getElementById('out-ej3');//Es el elemento (como un <pre> o <div>) donde se mostrará el resultado.

    function pedirNota(i) {
        while (true) {
        let v = prompt(`Ingrese la nota ${i+1} (0-20):`);
        if (v === null) return null;
        v = v.replace(',', '.').trim();
        if (v === '') continue;
        const n = Number(v);
        if (!Number.isFinite(n)) { alert('Ingrese un número válido'); continue; }
        if (n < 0 || n > 20) { alert('La nota debe estar entre 0 y 20'); continue; }
        return n;
        }
    }
    btn.addEventListener('click', function () { //Sirve para ejecutar la funcion al hacer click
        const notas = [];
        for (let i = 0; i < 5; i++) {
        const val = pedirNota(i);
        if (val === null) { out.textContent = 'Operación cancelada'; return; }
        notas.push(val);
        }
        const suma = notas.reduce((a,b)=>a+b,0);
        const promedio = suma / notas.length;
        out.textContent = `Notas: ${notas.join(', ')}\nPromedio: ${promedio.toFixed(2)}`;//Es lo que se muestra como salida
    });
});

