document.addEventListener('DOMContentLoaded', () => {
    // Menú hamburguesa
    const mobileMenu = document.getElementById('mobile-menu');
    const navList = document.querySelector('.nav-links');
    const body = document.body;
    const navLinks = document.querySelectorAll('nav a');

    if (mobileMenu && navList) {
        mobileMenu.setAttribute('aria-expanded', 'false');
        mobileMenu.addEventListener('click', function() {
            const isActive = navList.classList.contains('active');
            navList.classList.toggle('active');
            mobileMenu.classList.toggle('is-active');
            body.classList.toggle('menu-open', !isActive);
            mobileMenu.setAttribute('aria-expanded', !isActive);
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navList.classList.remove('active');
                mobileMenu.classList.remove('is-active');
                body.classList.remove('menu-open');
                mobileMenu.setAttribute('aria-expanded', 'false');
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                navList.classList.remove('active');
                mobileMenu.classList.remove('is-active');
                body.classList.remove('menu-open');
                mobileMenu.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Animaciones al hacer scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section-animated').forEach(section => {
        observer.observe(section);
    });

    // Lógica de Modales (para la página de business.html)
    const modalButtons = document.querySelectorAll('[data-modal-target]');
    const closeModals = document.querySelectorAll('.close-button');

    modalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = document.querySelector(button.dataset.modalTarget);
            if (modal) {
                modal.style.display = 'block';
            }
        });
    });

    closeModals.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });

    window.onclick = function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    };

    // Lógica del formulario Formspree (para la página de cotizacion.html)
    const form = document.getElementById('contact-form-formspree');
    const modal = document.getElementById('success-modal');
    const closeButton = document.querySelector('.close-button');

    if (form && modal && closeButton) {
        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            const formData = new FormData(form);
            const url = "https://formspree.io/f/xblapeyq";

            try {
                const response = await fetch(url, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    modal.style.display = "block";
                    form.reset();
                } else {
                    alert("Hubo un error al enviar tu solicitud. Por favor, inténtalo de nuevo.");
                }
            } catch (error) {
                alert("Hubo un error de conexión. Por favor, verifica tu conexión e inténtalo de nuevo.");
            }
        });

        closeButton.addEventListener('click', () => {
            modal.style.display = "none";
        });

        window.addEventListener('click', (event) => {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        });
    }
});