let projects = [];

async function fetchProjects() {
  const res = await fetch('./data/projects.json');
  const data = await res.json();
  projects = data.projects;
}

async function loadComponent(id, path) {
  const res = await fetch(path);
  const html = await res.text();
  document.getElementById(id).innerHTML = html;
}

async function loadAllComponents() {
  await loadComponent('navbar', 'components/navbar.html');
  await loadComponent('hero', 'components/hero.html');
  await loadComponent('sobre', 'components/sobre.html');
  await loadComponent('projetos', 'components/projetos.html');
  await loadComponent('tecnologias', 'components/tecnologias.html');
  await loadComponent('contato', 'components/contato.html');
  await loadComponent('footer', 'components/footer.html');
  await fetchProjects();
  // Após carregar tudo, inicializa scripts de animação e formulário
  revealOnScroll();

  // EmailJS init (preencher sua public key)
  if (window.emailjs && typeof emailjs.init === 'function') {
    emailjs.init('lCcQwa4BVXTOFOVUZ');
  }

  const form = document.getElementById('form');
  const submitBtn = document.getElementById('contato-submit');
  const statusEl = document.getElementById('contato-status');
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    if (!window.emailjs) {
      alert('Serviço de email indisponível.');
      return;
    }
    const nome = document.getElementById('contato-nome').value.trim();
    const email = document.getElementById('contato-email').value.trim();
    const mensagem = document.getElementById('contato-mensagem').value.trim();

    submitBtn.disabled = true;
    statusEl.textContent = 'Enviando...';
    statusEl.style.color = '#555';

    try {
      // Preencher com seus IDs do EmailJS
      const serviceId = 'service_6qspykn';
      const templateId = 'template_05pkula';
      const templateParams = {
        from_name: nome,
        reply_to: email,
        message: mensagem
      };
      await emailjs.send(serviceId, templateId, templateParams);
      statusEl.textContent = 'Mensagem enviada com sucesso!';
      statusEl.style.color = '#2e7d32';
      form.reset();
    } catch (err) {
      console.error(err);
      statusEl.textContent = 'Falha ao enviar. Tente novamente mais tarde.';
      statusEl.style.color = '#c62828';
    } finally {
      submitBtn.disabled = false;
    }
  });

  // Carregar projetos dinamicamente
  renderizarProjetos();
}

// Animação de fade-in ao rolar
function revealOnScroll() {
  const elements = document.querySelectorAll('.fade-in');
  const windowHeight = window.innerHeight;
  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < windowHeight - 60) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', loadAllComponents);

function createProjectCard(project) {
  const card = document.createElement('div');
  card.className = 'card-list';

  const imageWrapper = document.createElement('div');
  imageWrapper.className = 'img-wrapper';

  const img = document.createElement('img');
  img.className = 'projeto-img';
  img.src = project.image;
  img.alt = project.title;
  imageWrapper.appendChild(img);

  const title = document.createElement('h3');
  title.textContent = project.title;

  const desc = document.createElement('p');
  desc.textContent = project.description;

  const links = document.createElement('div');
  links.className = 'links';

  if (project.link) {
    const more = document.createElement('a');
    more.href = project.link;
    more.target = '_blank';
    more.textContent = 'Ver mais';
    links.appendChild(more);
  }

  if (project.gitHub) {
    const git = document.createElement('a');
    git.href = project.gitHub;
    git.target = '_blank';
    git.className = 'projeto-github';
    git.innerHTML = `
      <svg height="18" width="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
      </svg>
      GitHub
    `;
    links.appendChild(git);
  }

  card.appendChild(imageWrapper);
  card.appendChild(title);
  card.appendChild(desc);
  card.appendChild(links);

  return card;
}

function renderizarProjetos() {
  const lista = document.getElementById('projetos-lista');
  if (!lista) return;
  lista.innerHTML = '';
  const fragment = document.createDocumentFragment();
  projects.forEach(p => {
    fragment.appendChild(createProjectCard(p));
  });
  lista.appendChild(fragment);
}