// Entrada suave: cada elemento aparece um depois do outro.
document.documentElement.classList.add('js');

window.addEventListener('DOMContentLoaded', () => {
  const itens = document.querySelectorAll('.stack, h1, .tag, .divider, .links a');
  const intervalo = 120; // tempo (ms) entre um elemento e o próximo

  itens.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * intervalo}ms`;

    // Depois que aparecer, tira o atraso para o hover dos botões continuar rápido.
    el.addEventListener('transitionend', () => {
      el.style.transitionDelay = '';
    }, { once: true });
  });

  // Espera um quadro para o navegador aplicar o estado inicial antes de animar.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      itens.forEach((el) => el.classList.add('show'));
    });
  });
});
