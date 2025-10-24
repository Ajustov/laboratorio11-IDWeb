document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('run-ej4');
    const out = document.getElementById('out-ej4');

    btn.addEventListener('click', () => {
        const edad = parseInt(prompt('Ingrese su edad:'), 10);
        if (isNaN(edad) || edad < 0) {
        out.textContent = 'Edad inválida.';
        return;
        }

        let categoria;
        if (edad < 12) categoria = 'Niño';
        else if (edad < 18) categoria = 'Adolescente';
        else if (edad < 60) categoria = 'Adulto';
        else categoria = 'Adulto mayor';

        out.textContent = `Edad: ${edad}\nCategoría: ${categoria}`;
    });
});
