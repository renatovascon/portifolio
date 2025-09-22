
class PortfolioApp {
  constructor() {
    this.isInitialized = false;
  }

  async initialize() {
    if (this.isInitialized) return;

    try {
      console.log('Inicializando aplicação...');

      // 1. Carregar componentes HTML
      await componentLoader.loadAllComponents();
      console.log('✓ Componentes carregados');

      // 2. Inicializar serviço de e-mail
      await emailService.init();
      console.log('✓ Serviço de e-mail inicializado');

      // 2. Inicializar navbar
      const navbarService = new NavbarService(); // Crie a instância AQUI
      navbarService.initNavbar();
      console.log('✓ Navbar inicializada');

      // 3. Inicializar animador do terminal
      aboutService.initTerminalAnimation();
      console.log('✓ Animador de terminal inicializado');


      // 3. Carregar projetos
      await projectManager.fetchProjects();
      console.log('✓ Projetos carregados');

      // 4. Carregar experiências
      await experienceManager.fetchExperiences();
      console.log('✓ Experiências carregadas');

      // 5. Configurar animações
      animationManager.setupScrollAnimations();
      console.log('✓ Animações configuradas');

      // 6. Configurar formulário de contato
      setupContactForm();
      console.log('✓ Formulário de contato configurado');

      // 7. Renderizar projetos
      projectManager.renderProjects();
      console.log('✓ Projetos renderizados');

      // 8. Renderizar experiências
      experienceManager.renderExperiences();
      console.log('✓ Experiências renderizadas');

      // 9. Inicializar o carrossel do Hero
      heroService.initHeroCarousel();
      console.log('✓ Carrossel do Hero inicializado');

      this.isInitialized = true;
      console.log('🎉 Aplicação inicializada com sucesso!');

    } catch (error) {
      console.error('Erro ao inicializar aplicação:', error);
    }
  }

  // Método para reinicializar a aplicação (útil para desenvolvimento)
  async reinitialize() {
    this.isInitialized = false;
    await this.initialize();
  }
};

// Instância global da aplicação
const app = new PortfolioApp();

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
  app.initialize();
});

// Expor app globalmente para debugging (opcional)
window.portfolioApp = app;