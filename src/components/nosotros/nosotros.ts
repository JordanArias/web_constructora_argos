/**
 * Lógica e interacciones del módulo Nosotros:
 * gestiona los botones de WhatsApp institucionales y la validación
 * del formulario de contacto corporativo.
 */

// ==========================================
// CONFIGURACIÓN DE WHATSAPP DE NOSOTROS
// ==========================================

const numeroWhatsAppNosotros = '525541208900';

const mensajesWhatsAppNosotros: Record<string, string> = {
  contactoNosotros:
    'Hola, me comunico desde la sección de contacto de Argos Ingeniería y Construcción para agendar una reunión comercial o licitación.',
};

function abrirWhatsAppNosotros(identificador: string): void {
  const mensaje = mensajesWhatsAppNosotros[identificador];
  if (!mensaje) {
    return;
  }

  const enlaceWhatsApp = `https://wa.me/${numeroWhatsAppNosotros}?text=${encodeURIComponent(mensaje)}`;
  window.open(enlaceWhatsApp, '_blank', 'noopener,noreferrer');
}

// ==========================================
// INICIALIZACIÓN DEL MÓDULO NOSOTROS
// ==========================================

export function inicializarModuloNosotros(): void {
  const contenedorNosotros = document.getElementById('modulo-nosotros');
  if (!contenedorNosotros) {
    return;
  }

  configurarBotonesWhatsAppNosotros(contenedorNosotros);
  configurarFormularioContacto();
}

function configurarBotonesWhatsAppNosotros(contenedor: HTMLElement): void {
  const botonesWhatsApp = contenedor.querySelectorAll<HTMLElement>('[data-whatsapp-id]');

  botonesWhatsApp.forEach((botonWhatsApp) => {
    botonWhatsApp.addEventListener('click', (evento) => {
      evento.preventDefault();
      const identificador = botonWhatsApp.dataset.whatsappId;
      if (identificador) {
        abrirWhatsAppNosotros(identificador);
      }
    });
  });
}

function configurarFormularioContacto(): void {
  const formularioContacto = document.getElementById('contact-form') as HTMLFormElement | null;
  const mensajeEstado = document.getElementById('contact-feedback');

  if (!formularioContacto || !mensajeEstado) {
    return;
  }

  const campoNombre = document.getElementById('contact-name') as HTMLInputElement | null;
  const campoCorreo = document.getElementById('contact-email') as HTMLInputElement | null;
  const campoAsunto = document.getElementById('contact-subject') as HTMLInputElement | null;
  const campoMensaje = document.getElementById('contact-message') as HTMLTextAreaElement | null;
  const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  formularioContacto.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const nombre = campoNombre?.value.trim() ?? '';
    const correo = campoCorreo?.value.trim() ?? '';
    const asunto = campoAsunto?.value.trim() ?? '';
    const mensaje = campoMensaje?.value.trim() ?? '';

    [campoNombre, campoCorreo, campoAsunto, campoMensaje].forEach((campo) => {
      campo?.classList.remove('contact-form__control--error');
    });

    if (nombre.length < 3) {
      campoNombre?.classList.add('contact-form__control--error');
      mostrarEstadoContacto(mensajeEstado, 'Ingresa tu nombre completo para continuar.', true);
      campoNombre?.focus();
      return;
    }

    if (!patronCorreo.test(correo)) {
      campoCorreo?.classList.add('contact-form__control--error');
      mostrarEstadoContacto(mensajeEstado, 'Ingresa una dirección de correo electrónico válida.', true);
      campoCorreo?.focus();
      return;
    }

    if (asunto.length < 4) {
      campoAsunto?.classList.add('contact-form__control--error');
      mostrarEstadoContacto(mensajeEstado, 'Indica el asunto de tu consulta.', true);
      campoAsunto?.focus();
      return;
    }

    if (mensaje.length < 10) {
      campoMensaje?.classList.add('contact-form__control--error');
      mostrarEstadoContacto(mensajeEstado, 'Escribe un mensaje con los detalles de tu requerimiento.', true);
      campoMensaje?.focus();
      return;
    }

    mostrarEstadoContacto(
      mensajeEstado,
      'Mensaje enviado correctamente. Nos pondremos en contacto contigo.',
      false
    );
    formularioContacto.reset();
  });
}

function mostrarEstadoContacto(elemento: HTMLElement, texto: string, esError: boolean): void {
  elemento.textContent = texto;
  elemento.classList.toggle('contact-form__feedback--error', esError);
  elemento.hidden = false;
}
