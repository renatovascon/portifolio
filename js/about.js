class AboutSection {
    constructor() {}
  async initTerminalAnimation() {
  const line1Element = document.querySelector('.monitor-line-1');
  const line2Container = document.querySelector('.monitor-line-2');
  
  if (!line1Element || !line2Container) {
    console.error('Elementos .monitor-line-1 ou .monitor-line-2 não encontrados.');
    return;
  }

  // Lista de comandos para o terminal
  const comandos = [
    'user:~$ echo "Moro em São Paulo - Brasil"',
    'user:~$ echo "Mestre e Barcharel em Física pela USP"',
    'user:~$ echo "Graduando em Engenharia da Computação"',
    'user:~$ echo "Arquiteto de Software (MBA)"',
    'user:~$ echo "Vamos fazer um projeto juntos?"',
  ];

  // Lista de saídas correspondentes
  const saidas = [
    'Moro em São Paulo - Brasil',
    'Mestre e Barcharel em Física pela USP',
    'Graduando em Engenharia da Computação',
    'Arquiteto de Software (MBA)',
    'Vamos fazer um projeto juntos?',
  ];

  // Usamos o número de comandos para definir o limite do loop
  const numeroDeRepeticoes = comandos.length;
  
  // Função auxiliar para esperar um tempo
  const delay = ms => new Promise(res => setTimeout(res, ms));

  for (let i = 0; i < numeroDeRepeticoes; i++) {
    const comandoAtual = comandos[i];
    const saidaAtual = saidas[i];
    const duracaoAnimacao = comandoAtual.length * 30; // 30ms por caractere

    // 1. Digita o comando
    line1Element.textContent = comandoAtual;
    line1Element.style.width = '0';
    line1Element.classList.remove('typing');
    void line1Element.offsetWidth; // Força o reflow
    line1Element.style.animationDuration = `${duracaoAnimacao}ms`; // Ajusta a duração da animação
    line1Element.classList.add('typing');

    // Espera o tempo da animação de digitação
    await delay(duracaoAnimacao + 500); // Espera a animação + buffer

    // 2. Apaga o comando e o cursor
    line1Element.textContent = '';
    line1Element.classList.remove('typing');

    // 3. Exibe a linha de saída
    const linhaSaida = document.createElement('div');
    linhaSaida.className = 'line';
    linhaSaida.textContent = saidaAtual;
    line2Container.appendChild(linhaSaida);

    // Espera um pequeno tempo antes de ir para a próxima iteração
    await delay(500);
  }
}

}
const aboutService = new AboutSection();