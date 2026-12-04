/**
 * Lógica e interacciones del módulo Servicios:
 * gestiona los mensajes de WhatsApp por servicio, la preselección al cotizar
 * y la validación del formulario de cotización técnica.
 */

// ==========================================
// CONFIGURACIÓN DE WHATSAPP DE SERVICIOS
// ==========================================

const numeroWhatsAppServicios = '525541208900';

const mensajesWhatsAppServicios: Record<string, string> = {
  servicioResidencial:
    'Hola, quiero solicitar información y cotización sobre Construcción Residencial.',
  servicioComercial:
    'Hola, quiero solicitar información y cotización sobre Construcción Comercial.',
  servicioIndustrial:
    'Hola, quiero solicitar información y cotización sobre Construcción Industrial.',
  servicioInfraestructura:
    'Hola, quiero solicitar información y cotización sobre Obras Civiles e Infraestructura.',
  servicioArquitectonico:
    'Hola, quiero solicitar información sobre Diseño Arquitectónico, Planificación y BIM.',
  servicioRemodelaciones:
    'Hola, quiero solicitar información sobre Remodelaciones y Mantenimiento.',
  cotizacionDirecta:
    'Hola, deseo coordinar una evaluación técnica y cotización para mi próximo proyecto de obra.',
};

function abrirWhatsAppServicios(identificador: string): void {
  const mensaje = mensajesWhatsAppServicios[identificador];
  if (!mensaje) {
    return;
  }

  const enlaceWhatsApp = `https://wa.me/${numeroWhatsAppServicios}?text=${encodeURIComponent(mensaje)}`;
  window.open(enlaceWhatsApp, '_blank', 'noopener,noreferrer');
}

// ==========================================
// INICIALIZACIÓN DEL MÓDULO SERVICIOS
// ==========================================

export function inicializarModuloServicios(): void {
  const contenedorServicios = document.getElementById('modulo-servicios');
  if (!contenedorServicios) {
    return;
  }

  configurarBotonesWhatsApp(contenedorServicios);
  configurarPreseleccionServicio(contenedorServicios);
  configurarFormularioCotizacion();
}

function configurarBotonesWhatsApp(contenedor: HTMLElement): void {
  const botonesWhatsApp = contenedor.querySelectorAll<HTMLElement>('[data-whatsapp-id]');

  botonesWhatsApp.forEach((botonWhatsApp) => {
    botonWhatsApp.addEventListener('click', (evento) => {
      evento.preventDefault();
      const identificador = botonWhatsApp.dataset.whatsappId;
      if (identificador) {
        abrirWhatsAppServicios(identificador);
      }
    });
  });
}

function configurarPreseleccionServicio(contenedor: HTMLElement): void {
  const selectorServicio = document.getElementById('quote-service') as HTMLSelectElement | null;
  const enlacesCotizar = contenedor.querySelectorAll<HTMLAnchorElement>('[data-select-service]');

  if (!selectorServicio) {
    return;
  }

  enlacesCotizar.forEach((enlace) => {
    enlace.addEventListener('click', () => {
      const servicioElegido = enlace.dataset.selectService;
      if (servicioElegido) {
        selectorServicio.value = servicioElegido;
      }
    });
  });
}

function configurarFormularioCotizacion(): void {
  const formularioCotizacion = document.getElementById('quote-form') as HTMLFormElement | null;
  const mensajeEstado = document.getElementById('quote-feedback');

  if (!formularioCotizacion || !mensajeEstado) {
    return;
  }

  const campoNombre = document.getElementById('quote-name') as HTMLInputElement | null;
  const campoCorreo = document.getElementById('quote-email') as HTMLInputElement | null;
  const campoDescripcion = document.getElementById('quote-description') as HTMLTextAreaElement | null;
  const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  formularioCotizacion.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const nombre = campoNombre?.value.trim() ?? '';
    const correo = campoCorreo?.value.trim() ?? '';
    const descripcion = campoDescripcion?.value.trim() ?? '';

    [campoNombre, campoCorreo, campoDescripcion].forEach((campo) => {
      campo?.classList.remove('quote-form__control--error');
    });

    if (nombre.length < 3) {
      campoNombre?.classList.add('quote-form__control--error');
      mostrarEstadoCotizacion(mensajeEstado, 'Ingresa tu nombre completo para registrar la solicitud.', true);
      campoNombre?.focus();
      return;
    }

    if (!patronCorreo.test(correo)) {
      campoCorreo?.classList.add('quote-form__control--error');
      mostrarEstadoCotizacion(mensajeEstado, 'Ingresa un correo corporativo válido.', true);
      campoCorreo?.focus();
      return;
    }

    if (descripcion.length < 10) {
      campoDescripcion?.classList.add('quote-form__control--error');
      mostrarEstadoCotizacion(mensajeEstado, 'Describe brevemente tu proyecto y su ubicación estimada.', true);
      campoDescripcion?.focus();
      return;
    }

    mostrarEstadoCotizacion(
      mensajeEstado,
      'Solicitud registrada. Un ingeniero especialista te contactará pronto.',
      false
    );
    formularioCotizacion.reset();
  });
}

function mostrarEstadoCotizacion(elemento: HTMLElement, texto: string, esError: boolean): void {
  elemento.textContent = texto;
  elemento.classList.toggle('quote-form__feedback--error', esError);
  elemento.hidden = false;
}
