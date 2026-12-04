/**
 * Lógica e interacciones del módulo Inicio:
 * gestiona los botones de WhatsApp propios de la página principal.
 */

// ==========================================
// CONFIGURACIÓN DE WHATSAPP DEL MÓDULO INICIO
// ==========================================

const numeroWhatsAppInicio = '525541208900';

const mensajesWhatsAppInicio: Record<string, string> = {
  asesoriaInicio:
    'Hola, visité la página principal de Argos Ingeniería y Construcción y me gustaría recibir asesoría técnica sobre un proyecto.',
};

function abrirWhatsAppInicio(identificador: string): void {
  const mensaje = mensajesWhatsAppInicio[identificador];
  if (!mensaje) {
    return;
  }

  const enlaceWhatsApp = `https://wa.me/${numeroWhatsAppInicio}?text=${encodeURIComponent(mensaje)}`;
  window.open(enlaceWhatsApp, '_blank', 'noopener,noreferrer');
}

export function inicializarModuloInicio(): void {
  const contenedorInicio = document.getElementById('modulo-inicio');
  if (!contenedorInicio) {
    return;
  }

  const botonesWhatsApp = contenedorInicio.querySelectorAll<HTMLElement>('[data-whatsapp-id]');

  botonesWhatsApp.forEach((botonWhatsApp) => {
    botonWhatsApp.addEventListener('click', (evento) => {
      evento.preventDefault();
      const identificador = botonWhatsApp.dataset.whatsappId;
      if (identificador) {
        abrirWhatsAppInicio(identificador);
      }
    });
  });
}
