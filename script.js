document.addEventListener("DOMContentLoaded", function() {
    
    // 1. ELEMENTOS DEL MODAL
    const modal = document.getElementById("modalSolicitud");
    const btnCerrar = document.getElementById("btnCerrar");
    const botonesSolicitar = document.querySelectorAll(".btn-solicitar");

    // 2. FUNCIÓN ABRIR MODAL
    botonesSolicitar.forEach(boton => {
        boton.addEventListener("click", function(e) {
            e.preventDefault();
            if (modal) {
                modal.style.display = "flex";
            }
        });
    });

    // 3. FUNCIÓN CERRAR MODAL (Botón X)
    if (btnCerrar) {
        btnCerrar.addEventListener("click", function() {
            modal.style.display = "none";
        });
    }

    // 4. CERRAR SI CLIQUEAN FUERA DEL RECUADRO
    window.addEventListener("click", function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });

    // 5. EFECTO STICKY HEADER (El que ya tenías)
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (header) {
            header.classList.toggle('sticky', window.scrollY > 0);
        }
    });

});

// 6. FUNCIÓN EXTRA (La del alert que tenías)
function mostrarDetalle(titulo) {
    alert("Próximamente podrás leer: " + titulo + "\nEstamos preparando el contenido para ti.");
}