document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((el) => {
        el.style.opacity = 0;
        setTimeout(() => {
            el.style.transition = 'opacity 0.5s ease-in';
            el.style.opacity = 1;
        }, 200);
    });
});

// Adicionalmente, adicionar transições a elementos
const btns = document.querySelectorAll('.button');
btns.forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
        btn.classList.add('transition-transform', 'scale-105');
    });
    btn.addEventListener('mouseleave', () => {
        btn.classList.remove('transition-transform', 'scale-105');
    });
});