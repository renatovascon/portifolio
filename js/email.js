// Módulo de funcionalidades de e-mail
class EmailService {
  constructor() {
    this.isInitialized = false;
  }

  async init() {
    if (window.emailjs && typeof emailjs.init === 'function') {
      emailjs.init('AfkmtkQ67J7_h0Xao4sPP');
      this.isInitialized = true;
    }
  }

  async sendEmail(formData) {
    if (!this.isInitialized || !window.emailjs) {
      throw new Error('Serviço de email indisponível.');
    }

    const serviceId = 'service_6qspykn';
    const templateId = 'template_05pkula';
    const templateParams = {
      from_name: formData.nome,
      reply_to: formData.email,
      message: formData.mensagem
    };

    return await emailjs.send(serviceId, templateId, templateParams);
  }
}

// Instância global do serviço de e-mail
const emailService = new EmailService();

// Função para configurar o formulário de contato
function setupContactForm() {
  const form = document.getElementById('form');
  const submitBtn = document.getElementById('contato-submit');
  const statusEl = document.getElementById('contato-status');

  if (!form || !submitBtn || !statusEl) return;

  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const nome = document.getElementById('contato-nome').value.trim();
    const email = document.getElementById('contato-email').value.trim();
    const mensagem = document.getElementById('contato-mensagem').value.trim();

    submitBtn.disabled = true;
    statusEl.textContent = 'Enviando...';
    statusEl.style.color = '#555';

    try {
      await emailService.sendEmail({ nome, email, mensagem });
      statusEl.textContent = 'Mensagem enviada com sucesso!';
      statusEl.style.color = '#2e7d32';
      form.reset();
    } catch (err) {
      console.error('Erro ao enviar e-mail:', err);
      statusEl.textContent = 'Falha ao enviar. Tente novamente mais tarde.';
      statusEl.style.color = '#c62828';
    } finally {
      submitBtn.disabled = false;
    }
  });
}