function prepararLuces(): void {
  const portada = document.querySelector<HTMLElement>('[data-luces]');
  const interruptor = document.querySelector<HTMLButtonElement>('[data-interruptor]');
  if (!portada || !interruptor) return;
  interruptor.hidden = false;
  interruptor.addEventListener('click', () => {
    const encender = portada.dataset['luces'] !== 'si';
    portada.dataset['luces'] = encender ? 'si' : 'no';
    interruptor.setAttribute('aria-checked', String(encender));
  });
}

function prepararVisor(): void {
  const visor = document.querySelector<HTMLDialogElement>('.visor');
  const imagen = visor?.querySelector('img');
  const pie = visor?.querySelector('p');
  if (!visor || !imagen || !pie) return;
  for (const enlace of document.querySelectorAll<HTMLAnchorElement>('[data-ampliar]')) {
    enlace.addEventListener('click', (evento) => {
      if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
      evento.preventDefault();
      imagen.src = enlace.href;
      imagen.alt = enlace.querySelector('img')?.alt ?? '';
      pie.textContent = enlace.dataset['pie'] ?? '';
      visor.showModal();
    });
  }
  visor.addEventListener('click', (evento) => {
    if (evento.target === visor) visor.close();
  });
}

prepararLuces();
prepararVisor();
