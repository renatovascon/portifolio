class HeroService {
  constructor() {
    this.heroElement = document.querySelector('.hero');
  }

  initHeroCarousel() {
    const heroElement = document.querySelector('.hero');
    const slides = document.querySelectorAll('.hero-text-slider .slide');
    if (!heroElement || slides.length === 0) return;

    const backgrounds = [
      "url('../assets/img/banner.png')",
      "url('../assets/img/banner-claro.png')" // Certifique-se que este arquivo existe
    ];

    let currentSlide = 0;
    const slideInterval = 6000; // 6 segundos

    // Garante que o primeiro slide já comece com a animação
    const initialH1 = slides[currentSlide].querySelector('h1');
    if (initialH1) {
      initialH1.classList.add('typing');
    }

    setInterval(() => {
      // Remove a classe 'active' do slide atual
      slides[currentSlide].classList.remove('active');
      const currentH1 = slides[currentSlide].querySelector('h1');
      if (currentH1) currentH1.classList.remove('typing');

      // Calcula o próximo slide
      currentSlide = (currentSlide + 1) % slides.length;

      // Adiciona a classe 'active' ao novo slide
      slides[currentSlide].classList.add('active');
      const nextH1 = slides[currentSlide].querySelector('h1');
      if (nextH1) {
        // Força o reinício da animação de digitação
        void nextH1.offsetWidth; // Força um reflow para reiniciar a animação CSS
        nextH1.classList.add('typing');
      }
      
      // Alterna a imagem de fundo
      heroElement.style.backgroundImage = backgrounds[currentSlide % backgrounds.length];
    }, slideInterval);
  }
}
const heroService = new HeroService();