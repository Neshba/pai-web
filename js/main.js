// === Módulo 1: Renderizado Dinámico de Habilidades (Escalabilidad) ===

const habilidades = [
    "HTML5", "CSS3", "JavaScript (ES6+)", "Git & GitHub", 
    "Diseño Responsivo", "APIs REST", /* Agrega tus otras habilidades */
];

function renderizarHabilidades() {
    const contenedor = document.getElementById('lista-habilidades');
    contenedor.innerHTML = '<ul>' + 
        habilidades.map(habilidad => `<li>${habilidad}</li>`).join('') + 
        '</ul>';
}


// === Módulo 2: Formulario de Contacto con Validación ===

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inicializa el año del footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // 2. Renderiza las habilidades
    renderizarHabilidades();
    
    // 3. Lógica del formulario
    const form = document.getElementById('formulario-contacto');
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Evita el envío tradicional
        
        // **Validación Básica de JS**
        const nombre = document.getElementById('nombre').value;
        if (nombre.length < 2) {
            alert("Por favor, ingresa un nombre válido.");
            return;
        }

        // **Simulación de Envío** (Aquí es donde integrarías un servicio de formularios externo como Formspree o Netlify Forms si deseas que sea funcional)
        console.log("Datos del formulario capturados. Preparado para envío.");
        alert(`¡Gracias por tu mensaje, ${nombre}! Pronto me pondré en contacto.`);
        form.reset();
    });
});


// === EXPANSION FUTURA: Módulo de Juego/Gamificación ===
/*
Aquí, podrías cargar un script externo para el juego o el CV gamificado.

function cargarCVGamificado() {
    const cvSection = document.getElementById('cv-gamificado');
    cvSection.style.display = 'block';
    
    // ... Código para inicializar el juego o el CV interactivo ...
}

// Puedes añadir un botón para 'cargar' el CV gamificado
// document.getElementById('boton-gamificar').addEventListener('click', cargarCVGamificado);
*/