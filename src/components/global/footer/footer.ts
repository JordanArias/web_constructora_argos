/**
 * Lógica del pie de página corporativo:
 * gestiona el botón compartido de contacto por WhatsApp.
 */

// ==========================================
// CONFIGURACIÓN DE WHATSAPP DEL FOOTER
// ==========================================

const numeroWhatsAppFooter = '525541208900';

const mensajesWhatsAppFooter: Record<string, string> = {
  contactoFooter:
    'Hola, me comunico desde el sitio web de Argos Ingeniería y Construcción para solicitar información corporativa.',
};

function abrirWhatsAppFooter(identificador: string): void {
  const mensaje = mensajesWhatsAppFooter[identificador];
  if (!mensaje) {
    return;
  }

  const enlaceWhatsApp = `https://wa.me/${numeroWhatsAppFooter}?text=${encodeURIComponent(mensaje)}`;
  window.open(enlaceWhatsApp, '_blank', 'noopener,noreferrer');
}

export function inicializarFooter(): void {
  const botonesWhatsApp = document.querySelectorAll<HTMLElement>(
    '.site-footer [data-whatsapp-id]'
  );

  botonesWhatsApp.forEach((botonWhatsApp) => {
    botonWhatsApp.addEventListener('click', (evento) => {
      evento.preventDefault();
      const identificador = botonWhatsApp.dataset.whatsappId;
      if (identificador) {
        abrirWhatsAppFooter(identificador);
      }
    });
  });
}
