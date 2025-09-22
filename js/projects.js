// Módulo para funcionalidades de projetos
class ProjectManager {
  constructor() {
    this.projects = [];
  }

  async fetchProjects() {
    try {
      const res = await fetch('./data/projects.json');
      if (!res.ok) {
        throw new Error(`Erro ao carregar projetos: ${res.status}`);
      }
      const data = await res.json();
      this.projects = data.projects || [];
    } catch (error) {
      console.error('Erro ao carregar projetos:', error);
      this.projects = [];
    }
  }

  createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'card-list';

    // Header com logo e informações principais
    const header = document.createElement('div');
    header.className = 'card-header';

    const logoWrapper = document.createElement('div');
    logoWrapper.className = 'logo-wrapper';

    const img = document.createElement('img');
    img.className = 'logo';
    img.src = project.image;
    img.alt = project.title;
    img.loading = 'lazy';
    logoWrapper.appendChild(img);

    const info = document.createElement('div');
    info.className = 'info';

    const title = document.createElement('h3');
    title.className = 'title';
    title.textContent = project.title;

    const company = document.createElement('h4');
    company.className = 'company';
    company.textContent = project.company || 'Projeto Pessoal';

    const period = document.createElement('span');
    period.className = 'period';
    period.textContent = project.period || '2024';

    info.appendChild(title);
    info.appendChild(company);
    info.appendChild(period);

    header.appendChild(logoWrapper);
    header.appendChild(info);

    // Descrição
    const desc = document.createElement('p');
    desc.className = 'description';
    desc.textContent = project.description;

    // Tecnologias
    const technologies = document.createElement('div');
    technologies.className = 'technologies';
    
    const techLabel = document.createElement('span');
    techLabel.className = 'tech-label';
    techLabel.textContent = 'Tecnologias: ';
    technologies.appendChild(techLabel);

    const techTags = document.createElement('div');
    techTags.className = 'tech-tags';
    
    if (project.technologies && project.technologies.length > 0) {
      project.technologies.forEach(tech => {
        const tag = document.createElement('span');
        tag.className = 'tech-tag';
        tag.textContent = tech;
        techTags.appendChild(tag);
      });
    }
    
    technologies.appendChild(techTags);

    // Links
    const links = document.createElement('div');
    links.className = 'links';

    if (project.link && project.link !== '#') {
      const moreLink = document.createElement('a');
      moreLink.href = project.link;
      moreLink.target = '_blank';
      moreLink.rel = 'noopener noreferrer';
      moreLink.className = 'link';
      moreLink.textContent = 'Ver projeto';
      links.appendChild(moreLink);
    }

    if (project.gitHub) {
      const gitLink = document.createElement('a');
      gitLink.href = project.gitHub;
      gitLink.target = '_blank';
      gitLink.rel = 'noopener noreferrer';
      gitLink.className = 'projeto-github';
      gitLink.innerHTML = `
        <svg height="18" width="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
        </svg>
        GitHub
      `;
      links.appendChild(gitLink);
    }

    // Montar o card
    card.appendChild(header);
    card.appendChild(desc);
    card.appendChild(technologies);
    card.appendChild(links);

    return card;
  }

  renderProjects() {
    const lista = document.getElementById('projetos-lista');
    if (!lista) {
      console.warn('Elemento projetos-lista não encontrado');
      return;
    }

    lista.innerHTML = '';
    
    if (this.projects.length === 0) {
      lista.innerHTML = '<p>Nenhum projeto encontrado.</p>';
      return;
    }

    const fragment = document.createDocumentFragment();
    this.projects.forEach(project => {
      fragment.appendChild(this.createProjectCard(project));
    });
    
    lista.appendChild(fragment);
  }
}

// Instância global do gerenciador de projetos
const projectManager = new ProjectManager();