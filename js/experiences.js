// Módulo para funcionalidades de experiências profissionais
class ExperienceManager {
  constructor() {
    this.experiences = [];
  }

  async fetchExperiences() {
    try {
      const res = await fetch('./data/experiences.json');
      if (!res.ok) {
        throw new Error(`Erro ao carregar experiências: ${res.status}`);
      }
      const data = await res.json();
      this.experiences = data.experiences || [];
    } catch (error) {
      console.error('Erro ao carregar experiências:', error);
      this.experiences = [];
    }
  }

  createExperienceCard(experience) {
    const card = document.createElement('div');
    card.className = 'card-list';

    // Header com logo e informações principais
    const header = document.createElement('div');
    header.className = 'card-header';

    const logoWrapper = document.createElement('div');
    logoWrapper.className = 'logo-wrapper';

    const logo = document.createElement('img');
    logo.className = 'logo';
    logo.src = experience.image;
    logo.alt = experience.company;
    logo.loading = 'lazy';
    logoWrapper.appendChild(logo);

    const info = document.createElement('div');
    info.className = 'info';

    const title = document.createElement('h3');
    title.className = 'title';
    title.textContent = experience.title;

    const company = document.createElement('h4');
    company.className = 'company';
    company.textContent = experience.company;

    const period = document.createElement('span');
    period.className = 'experiencia-period';
    period.textContent = experience.period;

    info.appendChild(title);
    info.appendChild(company);
    info.appendChild(period);

    header.appendChild(logoWrapper);
    header.appendChild(info);

    // Descrição
    const description = document.createElement('p');
    description.className = 'description';
    description.textContent = experience.description;

    // Tecnologias
    const technologies = document.createElement('div');
    technologies.className = 'technologies';
    
    const techLabel = document.createElement('span');
    techLabel.className = 'tech-label';
    techLabel.textContent = 'Tecnologias: ';
    technologies.appendChild(techLabel);

    const techTags = document.createElement('div');
    techTags.className = 'tech-tags';
    
    experience.technologies.forEach(tech => {
      const tag = document.createElement('span');
      tag.className = 'tech-tag';
      tag.textContent = tech;
      techTags.appendChild(tag);
    });
    
    technologies.appendChild(techTags);

    // Links
    const links = document.createElement('div');
    links.className = 'links';

    if (experience.link && experience.link !== '#') {
      const moreLink = document.createElement('a');
      moreLink.href = experience.link;
      moreLink.target = '_blank';
      moreLink.rel = 'noopener noreferrer';
      moreLink.className = 'link';
      moreLink.textContent = 'Ver empresa';
      links.appendChild(moreLink);
    }

    // Montar o card
    card.appendChild(header);
    card.appendChild(description);
    card.appendChild(technologies);
    card.appendChild(links);

    return card;
  }

  renderExperiences() {
    const lista = document.getElementById('experiencias-lista');
    if (!lista) {
      console.warn('Elemento experiencias-lista não encontrado');
      return;
    }

    lista.innerHTML = '';
    
    if (this.experiences.length === 0) {
      lista.innerHTML = '<p>Nenhuma experiência encontrada.</p>';
      return;
    }

    const fragment = document.createDocumentFragment();
    this.experiences.forEach(experience => {
      fragment.appendChild(this.createExperienceCard(experience));
    });
    
    lista.appendChild(fragment);
  }
}

// Instância global do gerenciador de experiências
const experienceManager = new ExperienceManager();