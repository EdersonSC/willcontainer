/* ============================================================
   WillContainers — script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ----------------------------------------------------------
       1. MENU MOBILE
    ---------------------------------------------------------- */
    const menuBtn  = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            menuBtn.setAttribute('aria-expanded', isOpen);
        });
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ----------------------------------------------------------
       2. REVEAL AO ROLAR
       — Detecta file:// e ativa tudo imediatamente
    ---------------------------------------------------------- */
    const revealEls = document.querySelectorAll('.reveal');

    // Se for arquivo local (file://) ativa tudo de uma vez
    if (window.location.protocol === 'file:') {
        revealEls.forEach(el => el.classList.add('active'));
    } else if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealEls.forEach(el => observer.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('active'));
    }

    /* ----------------------------------------------------------
       3. FORMULÁRIO DE CONTATO
    ---------------------------------------------------------- */
    const form     = document.getElementById('contact-form');
    const statusEl = document.getElementById('form-status');

    if (form && statusEl) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.disabled = true;
            btn.textContent = 'Enviando...';

            setTimeout(() => {
                form.reset();
                btn.disabled = false;
                btn.textContent = originalText;
                statusEl.textContent = '✔ Recebido! Sua mensagem Will ser respondida em breve.';
                statusEl.style.display = 'block';
                setTimeout(() => { statusEl.style.display = 'none'; }, 6000);
            }, 1400);
        });
    }

    /* ----------------------------------------------------------
       4. SOMBRA DINÂMICA NO HEADER
    ---------------------------------------------------------- */
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            header.style.boxShadow = window.scrollY > 50
                ? '0 4px 22px rgba(11,31,59,0.16)'
                : '0 2px 12px rgba(11,31,59,0.08)';
        }, { passive: true });
    }

});