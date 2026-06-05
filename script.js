// Esperamos a que todo el HTML cargue antes de ejecutar el script
document.addEventListener("DOMContentLoaded", () => {
    
    // Diccionario con las descripciones técnicas de cada habilidad
    const descripciones = {
        "postgresql": "Gestión de bases de datos relacionales, creación de consultas complejas y automatización con PL/pgSQL.",
        "net": "Creación de backend robusto, APIs RESTful seguras y arquitectura escalable para aplicaciones empresariales.",
        "angular": "Desarrollo de interfaces de usuario dinámicas (SPA) modulares y consumo eficiente de servicios web.",
        "kotlin": "Programación orientada a objetos para el desarrollo de aplicaciones móviles nativas optimizadas en Android.",
        "nodejs": "Construcción de servidores rápidos y asíncronos basados en el ecosistema de JavaScript.",
        "csharp": "Desarrollo de lógica de negocio fuertemente tipada para aplicaciones web, escritorio y móviles.",
        "maui": "Creación de aplicaciones móviles multiplataforma para iOS y Android compartiendo una sola base de código.",
        "git": "Control de versiones distribuido, gestión avanzada de ramas y flujos de trabajo colaborativos."
    };

    // Obtenemos los elementos del HTML
    const botonesTech = document.querySelectorAll(".skill-tag.interactivo");
    const cajaInfo = document.getElementById("info-tech-box");
    const textoInfo = document.getElementById("info-tech-text");

    // Le agregamos el evento click a cada botón
    botonesTech.forEach(boton => {
        boton.addEventListener("click", () => {
            // Obtenemos qué tecnología se clickeó
            const tech = boton.getAttribute("data-tech");
            
            // Actualizamos el texto con un efecto visual estilo terminal
            textoInfo.innerHTML = `<span style="color: #BB86FC;">&gt; ${boton.textContent}:</span> ${descripciones[tech]}`;
            
            // Animación visual de la caja
            cajaInfo.classList.add("activa");
            
            // Opcional: Quitar la animación después de un rato para que se pueda volver a activar
            setTimeout(() => {
                cajaInfo.classList.remove("activa");
            }, 500);
        });
    });
});