// Efeito de rolagem suave ao clicar nos links do menu
document.querySelectorAll('header nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 80, // Desconto da altura do menu fixo
                behavior: 'smooth'
            });
        }
    });
});

// Animação dinâmica simples: Revelar elementos ao rolar a página (Scroll Reveal)
const animarElementos = document.querySelectorAll('.card, .project-item, .ref-list li');

const verificarScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;

    animarElementos.forEach(elemento => {
        const elementoTop = elemento.getBoundingClientRect().top;

        // Se o elemento estiver visível na tela, aplica uma leve transição de opacidade/movimento
        if (elementoTop < triggerBottom) {
            elemento.style.opacity = '1';
            elemento.style.transform = 'translateY(0)';
            elemento.style.transition = 'all 0.6s ease-out';
        }
    });
};

// Configuração inicial para a animação do scroll funcionar adequadamente
animarElementos.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
});

// Ativa as funções
window.addEventListener('scroll', verificarScroll);
window.addEventListener('load', verificarScroll); // Dispara uma vez ao carregar a página
