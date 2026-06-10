// 1. Lógica del menú hamburguesa
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navList = document.querySelector('nav ul');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navList.classList.toggle('active');
            // Cambiar icono entre barras y cerrar
            const icon = menuToggle.querySelector('i');
            if (navList.classList.contains('active')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });
    }

    // 2. Validación del formulario de contacto
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Previene recargar la página

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Validación básica de email con Regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name || !email || !message) {
                showMessage('Por favor, completa todos los campos.', 'error');
                return;
            }

            if (!emailRegex.test(email)) {
                showMessage('Por favor, introduce un correo electrónico válido.', 'error');
                return;
            }

            // Si todo es correcto
            showMessage(`¡Gracias ${name}! Te contactaré pronto.`, 'success');
            contactForm.reset();
        });
    }

    // Función auxiliar para mostrar mensajes en el formulario
    function showMessage(text, type) {
        formMessage.textContent = text;
        formMessage.style.color = type === 'error' ? '#d9534f' : '#28a745';
        formMessage.style.fontWeight = 'bold';
        
        // Limpiar mensaje después de 5 segundos
        setTimeout(() => {
            formMessage.textContent = '';
        }, 5000);
    }
});