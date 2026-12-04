/**
 * Lógica del encabezado corporativo:
 * controla la apertura, cierre y accesibilidad del menú de navegación móvil.
 */

export function inicializarHeader(): void {
  const botonMenuMovil = document.getElementById('mobile-menu-btn');
  const menuMovil = document.getElementById('mobile-menu');

  if (!botonMenuMovil || !menuMovil) {
    return;
  }

  const iconoMenu = botonMenuMovil.querySelector('.material-symbols-outlined');

  const actualizarEstadoMenu = (estaAbierto: boolean): void => {
    menuMovil.hidden = !estaAbierto;
    botonMenuMovil.setAttribute('aria-expanded', String(estaAbierto));
    botonMenuMovil.setAttribute(
      'aria-label',
      estaAbierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
    );

    if (iconoMenu) {
      iconoMenu.textContent = estaAbierto ? 'close' : 'menu';
    }
  };

  botonMenuMovil.addEventListener('click', () => {
    const abrir = menuMovil.hidden;
    actualizarEstadoMenu(abrir);
  });

  // Cierra el menú móvil al seleccionar un enlace
  const enlacesMovil = menuMovil.querySelectorAll('a');
  enlacesMovil.forEach((enlace) => {
    enlace.addEventListener('click', () => actualizarEstadoMenu(false));
  });

  // Cierra el menú móvil al presionar la tecla Escape
  document.addEventListener('keydown', (evento: KeyboardEvent) => {
    if (evento.key === 'Escape' && !menuMovil.hidden) {
      actualizarEstadoMenu(false);
      botonMenuMovil.focus();
    }
  });
}
