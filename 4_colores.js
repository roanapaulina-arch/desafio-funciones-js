// 1. Esperar a que el HTML esté cargado completamente
document.addEventListener('DOMContentLoaded', () => {

    // PARTE 1: Cambiar a negro al hacer click 
    const cambiarANegro = (event) => {
        event.target.style.backgroundColor = 'black';
    };

    // Asegúrate de que estos IDs coincidan exactamente con tu HTML
    document.getElementById('azul').addEventListener('click', cambiarANegro);
    document.getElementById('rojo').addEventListener('click', cambiarANegro);
    document.getElementById('verde').addEventListener('click', cambiarANegro);
    document.getElementById('amarillo').addEventListener('click', cambiarANegro);

    // PARTE 2: Eventos de teclado 
    let colorGlobal; 

    document.addEventListener('keydown', function (event) {
        const keyDiv = document.getElementById('key');
        const tecla = event.key.toLowerCase(); 

        // Cambiar color del div "key" 
        if (tecla === 'a') {
            colorGlobal = 'pink';
            keyDiv.style.backgroundColor = colorGlobal;
        } else if (tecla === 's') {
            colorGlobal = 'orange';
            keyDiv.style.backgroundColor = colorGlobal;
        } else if (tecla === 'd') {
            colorGlobal = 'skyblue';
            keyDiv.style.backgroundColor = colorGlobal;
        } 
        // Crear nuevos divs (q, w, e) 
        else if (tecla === 'q') {
            crearNuevoDiv('purple');
        } else if (tecla === 'w') {
            crearNuevoDiv('gray');
        } else if (tecla === 'e') {
            crearNuevoDiv('brown');
        }
    });

    // Función auxiliar para crear nuevos elementos (dentro del DOMContentLoaded)
    function crearNuevoDiv(color) {
        const nuevoDiv = document.createElement('div');
        nuevoDiv.style.width = '200px';
        nuevoDiv.style.height = '200px';
        nuevoDiv.style.backgroundColor = color;
        nuevoDiv.style.marginTop = '10px';
        nuevoDiv.style.border = '2px solid black'; 
        document.body.appendChild(nuevoDiv);
    }

}); 