/**
 * Lógica e interacciones del módulo Proyectos:
 * gestiona el filtrado dinámico por categoría, el contador visible
 * y los mensajes de WhatsApp específicos por obra.
 */

// ==========================================
// CONFIGURACIÓN DE WHATSAPP DE PROYECTOS
// ==========================================

const numeroWhatsAppProyectos = '525541208900';

const mensajesWhatsAppProyectos: Record<string, string> = {
  proyectoTorreHorizonte:
    'Hola, me interesa conocer más detalles técnicos sobre el proyecto Torre Horizonte y soluciones similares.',
  proyectoSedeValle:
    'Hola, me interesa conocer más detalles sobre Sede Corporativa Valle para un proyecto corporativo.',
  proyectoPuenteNorte:
    'Hola, quiero consultar sobre su experiencia en infraestructura como el Puente Fluvial del Norte.',
  proyectoElMirador:
    'Hola, quiero información sobre desarrollos habitacionales como Residencial El Mirador.',
  proyectoParquePacifico:
    'Hola, quiero consultar sobre naves y complejos logísticos como Parque Industrial Pacífico.',
  proyectoCentroReforma:
    'Hola, me gustaría solicitar información sobre edificaciones corporativas como Centro Empresarial Reforma.',
};

function abrirWhatsAppProyectos(identificador: string): void {
  const mensaje = mensajesWhatsAppProyectos[identificador];
  if (!mensaje) {
    return;
  }

  const enlaceWhatsApp = `https://wa.me/${numeroWhatsAppProyectos}?text=${encodeURIComponent(mensaje)}`;
  window.open(enlaceWhatsApp, '_blank', 'noopener,noreferrer');
}

// ==========================================
// INICIALIZACIÓN DEL MÓDULO PROYECTOS
// ==========================================

export function inicializarModuloProyectos(): void {
  const contenedorProyectos = document.getElementById('modulo-proyectos');
  if (!contenedorProyectos) {
    return;
  }

  configurarFiltrosProyectos(contenedorProyectos);
  configurarBotonesWhatsAppProyectos(contenedorProyectos);
}

function configurarFiltrosProyectos(contenedor: HTMLElement): void {
  const botonesFiltro = contenedor.querySelectorAll<HTMLButtonElement>('.proyectos-filtros__btn');
  const tarjetasProyecto = contenedor.querySelectorAll<HTMLElement>('.proyecto-card');
  const contadorProyectos = document.getElementById('project-count');

  botonesFiltro.forEach((botonFiltro) => {
    botonFiltro.addEventListener('click', () => {
      const categoriaSeleccionada = botonFiltro.dataset.filter ?? 'todos';

      botonesFiltro.forEach((boton) => {
        const esActivo = boton === botonFiltro;
        boton.classList.toggle('proyectos-filtros__btn--active', esActivo);
        boton.setAttribute('aria-selected', String(esActivo));
      });

      let proyectosVisibles = 0;

      tarjetasProyecto.forEach((tarjeta) => {
        const coincide =
          categoriaSeleccionada === 'todos' || tarjeta.dataset.category === categoriaSeleccionada;
        tarjeta.hidden = !coincide;
        if (coincide) {
          proyectosVisibles += 1;
        }
      });

      if (contadorProyectos) {
        const etiquetaCantidad = proyectosVisibles === 1 ? 'proyecto' : 'proyectos';
        contadorProyectos.textContent = `Mostrando ${proyectosVisibles} ${etiquetaCantidad}`;
      }
    });
  });
}

function configurarBotonesWhatsAppProyectos(contenedor: HTMLElement): void {
  const botonesWhatsApp = contenedor.querySelectorAll<HTMLElement>('[data-whatsapp-id]');

  botonesWhatsApp.forEach((botonWhatsApp) => {
    botonWhatsApp.addEventListener('click', (evento) => {
      evento.preventDefault();
      const identificador = botonWhatsApp.dataset.whatsappId;
      if (identificador) {
        abrirWhatsAppProyectos(identificador);
      }
    });
  });
}
