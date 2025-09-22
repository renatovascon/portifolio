// Módulo para gerenciar a navegação responsiva
class NavbarService {
  constructor() {
    this.menuToggle = document.querySelector('.menu-toggle');
    this.navLinks = document.getElementById('nav-links');
  }

  // Método para inicializar o comportamento do menu
  initNavbar() {
    // Verifique se os elementos existem antes de adicionar os listeners
    console.log('Inicializando Navbar...', this.menuToggle, this.navLinks);
    if (!this.menuToggle || !this.navLinks) {
      console.error('Elementos do navbar não encontrados.');
      return;
    }

    // Adiciona o listener para abrir/fechar o menu ao clicar no botão
    this.menuToggle.addEventListener('click', () => {
      this.navLinks.classList.toggle('active');
      this.menuToggle.classList.toggle('active');
    });

    // Fecha o menu ao clicar em um link
    this.navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        this.navLinks.classList.remove('active');
        this.menuToggle.classList.remove('active');
      });
    });
  }
}

// Garante que o script só rode após o DOM estar completamente carregado
document.addEventListener('DOMContentLoaded', () => {
  const navbarService = new NavbarService();
  navbarService.initNavbar();
});
// const navbarService = new NavbarService();