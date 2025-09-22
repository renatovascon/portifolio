// Módulo para carregamento de componentes HTML
class ComponentLoader {
  constructor() {
    this.components = [
      { id: 'navbar', path: 'components/navbar.html' },
      { id: 'hero', path: 'components/hero.html' },
      { id: 'sobre', path: 'components/sobre.html' },
      { id: 'tecnologias', path: 'components/tecnologias.html' },
      { id: 'projetos', path: 'components/projetos.html' },
      { id: 'experiencias', path: 'components/experiencias.html' },
      { id: 'contato', path: 'components/contato.html' },
      { id: 'footer', path: 'components/footer.html' }
    ];
  }

  async loadComponent(id, path) {
    try {
      const res = await fetch(path);
      if (!res.ok) {
        throw new Error(`Erro ao carregar componente ${id}: ${res.status}`);
      }
      const html = await res.text();
      const element = document.getElementById(id);
      if (element) {
        element.innerHTML = html;
      } else {
        console.warn(`Elemento com id '${id}' não encontrado`);
      }
    } catch (error) {
      console.error(`Erro ao carregar componente ${id}:`, error);
    }
  }

  async loadAllComponents() {
    const loadPromises = this.components.map(component => 
      this.loadComponent(component.id, component.path)
    );
    
    await Promise.all(loadPromises);
    console.log('Todos os componentes carregados');
  }
}

// Instância global do carregador de componentes
const componentLoader = new ComponentLoader();