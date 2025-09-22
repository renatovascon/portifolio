// Módulo para animações e efeitos visuais
class AnimationManager {
  constructor() {
    this.isRevealEnabled = true;
  }

  // Animação de fade-in ao rolar a página
  revealOnScroll() {
    if (!this.isRevealEnabled) return;

    const elements = document.querySelectorAll('.fade-in');
    const windowHeight = window.innerHeight;
    
    elements.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < windowHeight - 60) {
        el.classList.add('visible');
      }
    });
  }

  // Configurar listeners de scroll
  setupScrollAnimations() {
    window.addEventListener('scroll', () => this.revealOnScroll());
    // Executar uma vez no carregamento
    this.revealOnScroll();
  }

  // Animar elementos específicos
  animateElement(element, animationClass, duration = 1000) {
    if (!element) return;

    element.classList.add(animationClass);
    
    setTimeout(() => {
      element.classList.remove(animationClass);
    }, duration);
  }

  // Fade in suave para elementos
  fadeIn(element, duration = 500) {
    if (!element) return;

    element.style.opacity = '0';
    element.style.transition = `opacity ${duration}ms ease-in-out`;
    
    requestAnimationFrame(() => {
      element.style.opacity = '1';
    });
  }

  // Fade out suave para elementos
  fadeOut(element, duration = 500) {
    if (!element) return;

    element.style.transition = `opacity ${duration}ms ease-in-out`;
    element.style.opacity = '0';
    
    setTimeout(() => {
      if (element.parentNode) {
        element.parentNode.removeChild(element);
      }
    }, duration);
  }

  // Parar animações (útil para performance)
  disableAnimations() {
    this.isRevealEnabled = false;
  }

  // Reativar animações
  enableAnimations() {
    this.isRevealEnabled = true;
  }
}

// Instância global do gerenciador de animações
const animationManager = new AnimationManager();