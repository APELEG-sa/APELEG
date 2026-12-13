/* Apeleg Minería — JavaScript principal (sin dependencias) */
(function () {
  'use strict';

  /* Datos de demostración incorporados: la maqueta no usa fetch ni un servidor. */
  var DEMO_DATA = {
  "es": {
    "projects": {
      "updated": "2026-12-02",
      "source": "Apeleg Minería. Datos corporativos, diciembre 2026.",
      "items": [
        {
          "id": "zascar",
          "name": "Zascar",
          "location": "Malargüe, Mendoza, Argentina",
          "stage": "Exploración y prospección",
          "minerals": "Programa regional: Cu · V · U · Mo · Au",
          "summary": "Proyecto de exploración y prospección en Malargüe. La ficha técnica, el cronograma específico y la documentación pública se incorporarán cuando estén validados.",
          "timeline": [
            {
              "phase": "Prospección y exploración",
              "detail": "Etapa actual de la empresa. Fechas específicas a confirmar."
            },
            {
              "phase": "Evaluación",
              "detail": "Sujeta a resultados, permisos y DIA."
            }
          ],
          "documents": [],
        },
        {
          "id": "vecindario",
          "name": "Vecindario",
          "location": "Malargüe, Mendoza, Argentina",
          "stage": "Exploración y prospección",
          "minerals": "Programa regional: Cu · V · U · Mo · Au",
          "summary": "Proyecto de exploración y prospección en Malargüe. La ficha técnica, el cronograma específico y la documentación pública se incorporarán cuando estén validados.",
          "timeline": [
            {
              "phase": "Prospección y exploración",
              "detail": "Etapa actual de la empresa. Fechas específicas a confirmar."
            },
            {
              "phase": "Evaluación",
              "detail": "Sujeta a resultados, permisos y DIA."
            }
          ],
          "documents": [],
        },
        {
          "id": "las-estrellas",
          "name": "Las Estrellas",
          "location": "Malargüe, Mendoza, Argentina",
          "stage": "Exploración y prospección",
          "minerals": "Programa regional: Cu · V · U · Mo · Au",
          "summary": "Proyecto de exploración y prospección en Malargüe. La ficha técnica, el cronograma específico y la documentación pública se incorporarán cuando estén validados.",
          "timeline": [
            {
              "phase": "Prospección y exploración",
              "detail": "Etapa actual de la empresa. Fechas específicas a confirmar."
            },
            {
              "phase": "Evaluación",
              "detail": "Sujeta a resultados, permisos y DIA."
            }
          ],
          "documents": [],
        },
        {
          "id": "la-herradura",
          "name": "La Herradura",
          "location": "Malargüe, Mendoza, Argentina",
          "stage": "Exploración y prospección",
          "minerals": "Programa regional: Cu · V · U · Mo · Au",
          "summary": "Proyecto de exploración y prospección en Malargüe. La ficha técnica, el cronograma específico y la documentación pública se incorporarán cuando estén validados.",
          "timeline": [
            {
              "phase": "Prospección y exploración",
              "detail": "Etapa actual de la empresa. Fechas específicas a confirmar."
            },
            {
              "phase": "Evaluación",
              "detail": "Sujeta a resultados, permisos y DIA."
            }
          ],
          "documents": [],
        }
      ]
    },
    "news": {
      "updated": "2026-12-02",
      "items": [
        {
          "id": "sitio-institucional-2026-12",
          "date": "2026-12-02",
          "category": "Institucional",
          "title": "Apeleg Minería pone en línea su sitio institucional",
          "summary": "El sitio reúne información corporativa sobre la empresa, sus proyectos en Malargüe y sus canales de contacto.",
          "body": [
            "Apeleg Minería informa la puesta en línea de este sitio institucional, que reúne información sobre la empresa, sus proyectos de exploración y prospección en Malargüe, Mendoza, y sus canales de contacto para consultas y proveedores.",
            "Los contenidos de esta maqueta son ilustrativos: las cifras y textos pueden cambiar y no deben considerarse información definitiva."
          ],
        }
      ]
    },
    "documents": {
      "updated": "2026-12-02",
      "items": [
        {
          "title": "Perfil corporativo",
          "description": "Información institucional, proyectos, etapa y gobierno corporativo.",
          "type": "PDF",
          "size": "56 KB",
          "date": "2026-12",
        },
        {
          "title": "Política de privacidad",
          "description": "Tratamiento de datos, conservación, derechos y seguridad.",
          "type": "PDF",
          "size": "56 KB",
          "date": "2026-12",
        },
        {
          "title": "Política de privacidad (versión web)",
          "description": "Documento de ejemplo de la maqueta.",
          "type": "HTML",
          "date": "2026-12",
        },
        {
          "title": "Política de cookies",
          "description": "Almacenamiento técnico, mapa de Google y control de preferencias.",
          "type": "PDF",
          "size": "54 KB",
          "date": "2026-12",
        },
        {
          "title": "Política de cookies (versión web)",
          "description": "Texto completo en la sección legal del sitio.",
          "type": "HTML",
          "date": "2026-12",
        },
        {
          "title": "Aviso legal",
          "description": "Titularidad, alcance de la información y responsabilidad.",
          "type": "PDF",
          "size": "55 KB",
          "date": "2026-12",
        }
      ]
    },
    "indicators": {
      "updated": "2026-12-02",
      "items": [],
      "note": "No se publican indicadores de ambiente, agua, seguridad o comunidad hasta contar con mediciones verificables, fuente, fecha y metodología."
    },
    "jobs": {
      "updated": "2026-12-02",
      "items": [],
      "note": "No hay búsquedas abiertas publicadas. Las postulaciones espontáneas se reciben a través del formulario."
    }
  },
  "en": {
    "projects": {
      "updated": "2026-12-02",
      "source": "Apeleg Minería. Corporate data, December 2026.",
      "items": [
        {
          "id": "zascar",
          "name": "Zascar",
          "location": "Malargüe, Mendoza, Argentina",
          "stage": "Exploration and prospecting",
          "minerals": "Regional program: Cu · V · U · Mo · Au",
          "summary": "Exploration and prospecting project in Malargüe. The technical profile, specific schedule and public documentation will be added once validated.",
          "timeline": [
            {
              "phase": "Prospecting and exploration",
              "detail": "Current company stage. Specific dates to be confirmed."
            },
            {
              "phase": "Evaluation",
              "detail": "Subject to results, permits and DIA."
            }
          ],
          "documents": [],
        },
        {
          "id": "vecindario",
          "name": "Vecindario",
          "location": "Malargüe, Mendoza, Argentina",
          "stage": "Exploration and prospecting",
          "minerals": "Regional program: Cu · V · U · Mo · Au",
          "summary": "Exploration and prospecting project in Malargüe. The technical profile, specific schedule and public documentation will be added once validated.",
          "timeline": [
            {
              "phase": "Prospecting and exploration",
              "detail": "Current company stage. Specific dates to be confirmed."
            },
            {
              "phase": "Evaluation",
              "detail": "Subject to results, permits and DIA."
            }
          ],
          "documents": [],
        },
        {
          "id": "las-estrellas",
          "name": "Las Estrellas",
          "location": "Malargüe, Mendoza, Argentina",
          "stage": "Exploration and prospecting",
          "minerals": "Regional program: Cu · V · U · Mo · Au",
          "summary": "Exploration and prospecting project in Malargüe. The technical profile, specific schedule and public documentation will be added once validated.",
          "timeline": [
            {
              "phase": "Prospecting and exploration",
              "detail": "Current company stage. Specific dates to be confirmed."
            },
            {
              "phase": "Evaluation",
              "detail": "Subject to results, permits and DIA."
            }
          ],
          "documents": [],
        },
        {
          "id": "la-herradura",
          "name": "La Herradura",
          "location": "Malargüe, Mendoza, Argentina",
          "stage": "Exploration and prospecting",
          "minerals": "Regional program: Cu · V · U · Mo · Au",
          "summary": "Exploration and prospecting project in Malargüe. The technical profile, specific schedule and public documentation will be added once validated.",
          "timeline": [
            {
              "phase": "Prospecting and exploration",
              "detail": "Current company stage. Specific dates to be confirmed."
            },
            {
              "phase": "Evaluation",
              "detail": "Subject to results, permits and DIA."
            }
          ],
          "documents": [],
        }
      ]
    },
    "news": {
      "updated": "2026-12-02",
      "items": [
        {
          "id": "corporate-website-2026-12",
          "date": "2026-12-02",
          "category": "Corporate",
          "title": "Apeleg Minería launches its corporate website",
          "summary": "The site brings together corporate information about the company, its projects in Malargüe and its contact channels.",
          "body": [
            "Apeleg Minería announces the launch of this corporate website, which brings together information about the company, its exploration and prospecting projects in Malargüe, Mendoza, and its contact channels for inquiries and suppliers.",
            "The content in this mockup is illustrative: figures and texts may change and should not be considered final information."
          ],
        }
      ]
    },
    "documents": {
      "updated": "2026-12-02",
      "items": [
        {
          "title": "Corporate profile",
          "description": "Corporate information, projects, stage and governance (Spanish-language document).",
          "type": "PDF",
          "size": "56 KB",
          "date": "2026-12",
        },
        {
          "title": "Privacy policy",
          "description": "Data processing, retention, rights and security (Spanish-language document).",
          "type": "PDF",
          "size": "56 KB",
          "date": "2026-12",
        },
        {
          "title": "Privacy policy (web version)",
          "description": "Sample document for the mockup.",
          "type": "HTML",
          "date": "2026-12",
        },
        {
          "title": "Cookie policy",
          "description": "Technical storage, Google map and preference management (Spanish-language document).",
          "type": "PDF",
          "size": "54 KB",
          "date": "2026-12",
        },
        {
          "title": "Cookie policy (web version)",
          "description": "Full text in the legal section of this site.",
          "type": "HTML",
          "date": "2026-12",
        },
        {
          "title": "Legal notice",
          "description": "Ownership, scope of information and liability (Spanish-language document).",
          "type": "PDF",
          "size": "55 KB",
          "date": "2026-12",
        }
      ]
    },
    "indicators": {
      "updated": "2026-12-02",
      "items": [],
      "note": "No environmental, water, safety or community indicators are published until verifiable measurements, source, date and methodology are available."
    },
    "jobs": {
      "updated": "2026-12-02",
      "items": [],
      "note": "No open roles are currently published. Spontaneous applications are accepted through the form."
    }
  }
};

  var doc = document;
  var root = doc.documentElement;
  var lang = root.lang === 'en' ? 'en' : 'es';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ui = {
    es: {
      loading: 'Cargando…',
      loadError: 'No se pudo cargar la información. Intentá nuevamente más tarde.',
      emptyProjects: 'No hay proyectos publicados.',
      emptyNews: 'No hay comunicados publicados.',
      emptyDocs: 'No hay documentos publicados.',
      emptyJobs: 'No hay búsquedas abiertas publicadas. Podés enviar una postulación espontánea.',
      noDocs: 'No hay documentos públicos cargados. Podés solicitar información desde la página de contacto.',
      viewProfile: 'Ver ficha',
      readRelease: 'Leer comunicado',
      apply: 'Postularme',
      source: 'Fuente',
      date: 'Fecha',
      download: 'Descargar',
      demoData: 'Dato de ejemplo',
      demoDoc: 'Documento de ejemplo',
      demoDocBody: 'Este enlace es un marcador de la maqueta. El documento real no está incluido.',
      demoModalTitle: 'Así le llegaría la consulta a la empresa',
      demoEmailBar: 'Nuevo mensaje · Vista de ejemplo',
      demoTo: 'Para',
      demoArea: 'Área destinataria',
      demoType: 'Tipo de consulta',
      demoName: 'Nombre',
      demoEmail: 'Email',
      demoTracking: 'Número de seguimiento',
      demoDate: 'Fecha y hora',
      demoMessage: 'Mensaje',
      demoAttachments: 'Adjuntos',
      demoNoAttachments: 'Sin adjuntos',
      demoClose: 'Cerrar',
      demoNote: 'Vista ilustrativa: no se envió ningún dato ni se subió ningún archivo.',
      demoSuccess: 'Solicitud simulada. No se envió información.',
      demoRetention: 'Los adjuntos solo se muestran por nombre y no se suben.',
      demoFileSelected: 'Archivo seleccionado:',
      demoNoFile: 'Sin archivo',
      demoSelectFile: 'Ningún archivo seleccionado.',
      demoAreaGeneral: 'General',
      demoAreaSuppliers: 'Proveedores',
      demoAreaJobs: 'Empleo',
      demoAreaCommunity: 'Comunidad',
      demoAreaPress: 'Prensa',
      demoTypeSupplier: 'Alta de proveedor',
      demoTypeJob: 'Postulación',
      demoTypeCommunity: 'Consulta comunitaria',
      demoNoMessage: 'Sin mensaje.',
      demoToastTitle: 'Documento de ejemplo',
      demoToastBody: 'Los documentos descargables son marcadores en esta maqueta.',
      demoFormNote: 'Formulario de demostración. No se envía información ni se suben archivos.',
      demoConfirmTitle: 'Solicitud simulada',
      demoConfirmBody: 'Los campos fueron validados. Esta maqueta no envía datos a ningún servidor.',
      demoView: 'Ver cómo llegaría la consulta',
      demoAgain: 'Hacer otra consulta',
      demoSubject: 'Asunto',
      demoExtra: 'Datos adicionales',
      demoIntro: 'Se recibió una nueva solicitud desde el sitio web.',
      sending: 'Enviando…',
      required: 'Completá este campo.',
      email: 'Ingresá un correo electrónico válido.',
      phone: 'Ingresá un teléfono válido (7 a 25 caracteres).',
      cuit: 'Ingresá un CUIT válido de 11 dígitos.',
      message: 'El mensaje es demasiado corto.',
      fileRequired: 'Adjuntá un archivo PDF.',
      fileType: 'Solo se aceptan archivos PDF.',
      fileSize: 'El archivo supera el tamaño máximo permitido (5 MB).',
      privacy: 'Aceptá la política de privacidad para continuar.',
      formError: 'Revisá los campos marcados.',
      network: 'No se pudo enviar la solicitud. Revisá tu conexión e intentá nuevamente.',
      server: 'No se pudo procesar la solicitud. Intentá nuevamente más tarde.',
      successTitle: 'Solicitud recibida',
      successAgain: 'Enviar otra solicitud',
      copy: 'Copiar número',
      copied: 'Copiado',
      trackingLabel: 'Número de seguimiento',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú'
    },
    en: {
      loading: 'Loading…',
      loadError: 'The information could not be loaded. Please try again later.',
      emptyProjects: 'No projects are published.',
      emptyNews: 'No releases are published.',
      emptyDocs: 'No documents are published.',
      emptyJobs: 'No open roles are published. You can send a spontaneous application.',
      noDocs: 'No public documents are available. You can request information from the contact page.',
      viewProfile: 'View profile',
      readRelease: 'Read release',
      apply: 'Apply',
      source: 'Source',
      date: 'Date',
      download: 'Download',
      demoData: 'Sample data',
      demoDoc: 'Sample document',
      demoDocBody: 'This link is a placeholder in the mockup. The real document is not included.',
      demoModalTitle: 'This is how the enquiry would reach the company',
      demoEmailBar: 'New message · Preview',
      demoTo: 'To',
      demoArea: 'Destination area',
      demoType: 'Enquiry type',
      demoName: 'Name',
      demoEmail: 'Email',
      demoTracking: 'Tracking number',
      demoDate: 'Date and time',
      demoMessage: 'Message',
      demoAttachments: 'Attachments',
      demoNoAttachments: 'No attachments',
      demoClose: 'Close',
      demoNote: 'Illustrative preview: no data was sent and no file was uploaded.',
      demoSuccess: 'Simulated request. No information was sent.',
      demoRetention: 'Attachments are shown by name only and are not uploaded.',
      demoFileSelected: 'Selected file:',
      demoNoFile: 'No file',
      demoSelectFile: 'No file selected.',
      demoAreaGeneral: 'General',
      demoAreaSuppliers: 'Suppliers',
      demoAreaJobs: 'Careers',
      demoAreaCommunity: 'Community',
      demoAreaPress: 'Press',
      demoTypeSupplier: 'Supplier registration',
      demoTypeJob: 'Application',
      demoTypeCommunity: 'Community enquiry',
      demoNoMessage: 'No message.',
      demoToastTitle: 'Sample document',
      demoToastBody: 'Downloadable documents are placeholders in this mockup.',
      demoFormNote: 'Demonstration form. No information is sent and no files are uploaded.',
      demoConfirmTitle: 'Simulated request',
      demoConfirmBody: 'The fields were validated. This mockup does not send data to any server.',
      demoView: 'See how the enquiry would arrive',
      demoAgain: 'Send another enquiry',
      demoSubject: 'Subject',
      demoExtra: 'Additional details',
      demoIntro: 'A new request was received from the website.',
      sending: 'Sending…',
      required: 'Please complete this field.',
      email: 'Enter a valid email address.',
      phone: 'Enter a valid phone number (7 to 25 characters).',
      cuit: 'Enter a valid 11-digit CUIT.',
      message: 'The message is too short.',
      fileRequired: 'Attach a PDF file.',
      fileType: 'Only PDF files are accepted.',
      fileSize: 'The file exceeds the maximum size (5 MB).',
      privacy: 'Please accept the privacy policy to continue.',
      formError: 'Please review the marked fields.',
      network: 'The request could not be sent. Check your connection and try again.',
      server: 'The request could not be processed. Please try again later.',
      successTitle: 'Request received',
      successAgain: 'Send another request',
      copy: 'Copy number',
      copied: 'Copied',
      trackingLabel: 'Tracking number',
      openMenu: 'Open menu',
      closeMenu: 'Close menu'
    }
  };

  var t = ui[lang];

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function safeHref(value) {
    var href = String(value || '');
    if (href.charAt(0) === '/' || /^https:\/\//i.test(href)) return escapeHtml(href);
    return '#';
  }

  function formatDate(iso) {
    if (!iso) return '';
    var value = String(iso);
    var date = new Date(value.length === 10 ? value + 'T12:00:00' : value);
    if (isNaN(date.getTime())) return escapeHtml(value);
    try {
      return new Intl.DateTimeFormat(lang === 'es' ? 'es-AR' : 'en-GB', {
        day: 'numeric', month: 'long', year: 'numeric'
      }).format(date);
    } catch (err) {
      return escapeHtml(value);
    }
  }

  function formatMonth(iso) {
    if (!iso) return '';
    var value = String(iso);
    var date = new Date(value.length === 7 ? value + '-01T12:00:00' : value.length === 10 ? value + 'T12:00:00' : value);
    if (isNaN(date.getTime())) return escapeHtml(value);
    try {
      return new Intl.DateTimeFormat(lang === 'es' ? 'es-AR' : 'en-GB', {
        month: 'short', year: 'numeric'
      }).format(date);
    } catch (err) {
      return escapeHtml(value);
    }
  }

  function getJson(url) {
    var match = String(url).match(/\/(projects|news|documents|indicators|jobs)\.(es|en)\.json/);
    if (match && DEMO_DATA[match[2]] && DEMO_DATA[match[2]][match[1]]) {
      return Promise.resolve(DEMO_DATA[match[2]][match[1]]);
    }
    return Promise.reject(new Error('Demo data not found'));
  }

  function observeReveals(container) {
    var items = (container || doc).querySelectorAll('.reveal');
    if (!items.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { observer.observe(el); });
  }

  function renderEmpty(target, message) {
    target.innerHTML = '<div class="empty-state"><p>' + escapeHtml(message) + '</p></div>';
  }

  /* ------------------------------------------------------------------------
     Navegación móvil
     ------------------------------------------------------------------------ */

  function initNav() {
    var header = doc.querySelector('[data-header]');
    var toggle = doc.querySelector('[data-nav-toggle]');
    var nav = doc.querySelector('[data-nav]');
    if (!header || !toggle || !nav) return;

    var label = toggle.querySelector('[data-nav-label]');

    function setOpen(open, returnFocus) {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      doc.body.classList.toggle('nav-open', open);
      if (label) label.textContent = open ? t.closeMenu : t.openMenu;
      if (open) {
        window.setTimeout(function () { nav.focus({ preventScroll: true }); }, 60);
      } else if (returnFocus) {
        toggle.focus();
      }
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true', false);
    });

    nav.addEventListener('click', function (event) {
      var link = event.target.closest('a');
      if (link && window.matchMedia('(max-width: 1080px)').matches) setOpen(false, false);
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false, true);
        return;
      }
      if (event.key !== 'Tab' || !nav.classList.contains('is-open')) return;
      var focusables = [toggle].concat(Array.prototype.slice.call(nav.querySelectorAll('a, button, input, select, textarea')));
      focusables = focusables.filter(function (el) { return !el.disabled && el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080 && nav.classList.contains('is-open')) setOpen(false, false);
    });

    window.addEventListener('scroll', function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Cookies / almacenamiento técnico
     ------------------------------------------------------------------------ */

  function initCookies() {
    var banner = doc.querySelector('[data-cookie-banner]');
    if (!banner) return;
    var key = 'apeleg_cookie_consent';
    var accepted = false;
    try {
      accepted = !!window.localStorage.getItem(key);
    } catch (err) {
      accepted = false;
    }
    if (!accepted) banner.hidden = false;
    var button = banner.querySelector('[data-cookie-accept]');
    if (!button) return;
    button.addEventListener('click', function () {
      try {
        window.localStorage.setItem(key, JSON.stringify({ value: 'accepted', date: new Date().toISOString() }));
      } catch (err) {
        /* El sitio funciona igual sin almacenamiento. */
      }
      banner.hidden = true;
    });
  }

  /* ------------------------------------------------------------------------
     Proyectos
     ------------------------------------------------------------------------ */

  function projectCard(project, index, full) {
    var id = escapeHtml(project.id || '');
    var name = escapeHtml(project.name || '');
    var location = escapeHtml(project.location || '');
    var stage = escapeHtml(project.stage || '');
    var minerals = escapeHtml(project.minerals || '');
    var summary = escapeHtml(project.summary || '');
    var docs = Array.isArray(project.documents) ? project.documents : [];
    var timeline = Array.isArray(project.timeline) ? project.timeline : [];
    var num = String(index + 1).padStart(2, '0');
    var demo = '<span class="demo-data">' + escapeHtml(t.demoData) + '</span>';
    var docDemo = '<span class="demo-data">' + escapeHtml(t.demoDoc) + '</span>';

    if (!full) {
      return '<article class="project-card reveal">' +
        '<div class="project-card__head"><p class="project-card__index">' + num + '</p><div>' +
        '<h3 class="project-card__title">' + name + '</h3>' +
        '<p class="project-card__location">' + location + demo + '</p></div></div>' +
        '<div class="project-card__body"><p class="project-card__summary">' + summary + '</p>' +
        '<ul class="tag-list"><li class="tag">' + stage + '</li><li class="tag">' + minerals + '</li></ul>' +
        '<p><a class="link-arrow" href="' + (lang === 'es' ? 'proyectos.html' : 'projects.html') + '#' + id + '">' + t.viewProfile + ' &rarr;</a></p></div>' +
        '</article>';
    }

    var docsHtml = docs.length
      ? '<div class="doc-list">' + docs.map(function (item) {
          var title = escapeHtml(item.title || '');
          var meta = escapeHtml([item.type || 'PDF', item.size || '', item.date ? formatMonth(item.date) : ''].filter(Boolean).join(' · '));
          return '<a class="doc-item" href="#" data-demo-document>' +
            '<span class="doc-item__icon" aria-hidden="true">' + fileIcon() + '</span>' +
            '<span class="doc-item__body"><strong>' + title + '</strong>' +
            '<span class="doc-item__meta">' + meta + ' ' + docDemo + '</span></span>' +
            '<span class="doc-item__action" aria-hidden="true">' + downloadIcon() + '</span></a>';
        }).join('') + '</div>'
      : '<p class="empty-state empty-state--sm">' + escapeHtml(t.noDocs) + '</p>';

    var timelineHtml = timeline.length
      ? '<ul class="timeline">' + timeline.map(function (item) {
          return '<li><strong>' + escapeHtml(item.phase || '') + '</strong><span>' + escapeHtml(item.detail || '') + '</span></li>';
        }).join('') + '</ul>'
      : '<p class="small muted">' + escapeHtml(t.date) + ': ' + escapeHtml(lang === 'es' ? 'a confirmar' : 'to be confirmed') + '.</p>';

    return '<article class="project-card project-card--full reveal" id="' + id + '">' +
      '<div class="project-card__head"><p class="project-card__index">' + num + '</p><div>' +
      '<h2 class="project-card__title">' + name + '</h2>' +
      '<p class="project-card__location">' + location + demo + '</p></div></div>' +
      '<div class="project-card__body">' +
      '<div class="project-card__main"><p class="project-card__summary">' + summary + '</p>' +
      '<dl class="project-meta">' +
      '<div><dt>' + escapeHtml(lang === 'es' ? 'Minerales' : 'Minerals') + '</dt><dd>' + minerals + '</dd></div>' +
      '<div><dt>' + escapeHtml(lang === 'es' ? 'Etapa' : 'Stage') + '</dt><dd>' + stage + '</dd></div>' +
      '<div><dt>' + escapeHtml(lang === 'es' ? 'Ubicación' : 'Location') + '</dt><dd>' + location + '</dd></div>' +
      '</dl></div>' +
      '<div class="project-card__side"><h3>' + escapeHtml(lang === 'es' ? 'Cronograma' : 'Schedule') + '</h3>' + timelineHtml + '</div>' +
      '</div>' +
      '<div class="project-card__docs"><h3>' + escapeHtml(lang === 'es' ? 'Documentación' : 'Documentation') + '</h3>' + docsHtml + '</div>' +
      '</article>';
  }

  async function initProjects() {
    var targets = doc.querySelectorAll('[data-projects]');
    if (!targets.length) return;
    var data;
    try {
      data = await getJson('/data/projects.' + lang + '.json');
    } catch (err) {
      targets.forEach(function (target) { renderEmpty(target, t.loadError); });
      return;
    }
    var items = Array.isArray(data.items) ? data.items : [];
    targets.forEach(function (target) {
      if (!items.length) { renderEmpty(target, t.emptyProjects); return; }
      var context = target.getAttribute('data-context');
      var limit = parseInt(target.getAttribute('data-limit') || '0', 10);
      var list = context === 'home' && limit ? items.slice(0, limit) : items;
      target.innerHTML = list.map(function (project, index) {
        return projectCard(project, index, context === 'full');
      }).join('');
      observeReveals(target);
    });
  }

  /* ------------------------------------------------------------------------
     Noticias / comunicados
     ------------------------------------------------------------------------ */

  function newsCard(item, context) {
    var title = escapeHtml(item.title || '');
    var summary = escapeHtml(item.summary || '');
    var date = formatDate(item.date);
    var category = escapeHtml(item.category || '');
    var demo = '<span class="demo-data">' + escapeHtml(t.demoData) + '</span>';
    var body = Array.isArray(item.body) ? item.body : [];
    var bodyHtml = body.length
      ? '<details><summary>' + escapeHtml(t.readRelease) + '</summary><div class="news-card__body">' +
        body.map(function (paragraph) { return '<p>' + escapeHtml(paragraph) + '</p>'; }).join('') + '</div></details>'
      : '';
    var link = context === 'home'
      ? '<p><a class="link-arrow" href="' + (lang === 'es' ? 'prensa.html' : 'press.html') + '">' + escapeHtml(t.readRelease) + ' &rarr;</a></p>'
      : '';
    return '<article class="news-card reveal">' +
      '<p class="news-card__meta"><time datetime="' + escapeHtml(item.date || '') + '">' + date + '</time>' +
      (category ? ' · <span>' + category + '</span>' : '') + ' ' + demo + '</p>' +
      '<h3>' + title + '</h3><p>' + summary + '</p>' + bodyHtml + link + '</article>';
  }

  async function initNews() {
    var targets = doc.querySelectorAll('[data-news]');
    if (!targets.length) return;
    var data;
    try {
      data = await getJson('/data/news.' + lang + '.json');
    } catch (err) {
      targets.forEach(function (target) { renderEmpty(target, t.loadError); });
      return;
    }
    var items = Array.isArray(data.items) ? data.items : [];
    targets.forEach(function (target) {
      if (!items.length) { renderEmpty(target, t.emptyNews); return; }
      var limit = parseInt(target.getAttribute('data-limit') || '0', 10);
      var list = limit ? items.slice(0, limit) : items;
      var context = target.getAttribute('data-context') || 'press';
      target.innerHTML = list.map(function (item) { return newsCard(item, context); }).join('');
      observeReveals(target);
    });
  }

  /* ------------------------------------------------------------------------
     Documentos e indicadores
     ------------------------------------------------------------------------ */

  function initDocuments() {
    var targets = doc.querySelectorAll('[data-documents]');
    if (!targets.length) return;
    getJson('/data/documents.' + lang + '.json').then(function (data) {
      var items = Array.isArray(data.items) ? data.items : [];
      targets.forEach(function (target) {
        if (!items.length) { renderEmpty(target, t.emptyDocs); return; }
        target.innerHTML = items.map(function (item) {
          var isFile = /\.(pdf|zip)$/i.test(String(item.file || ''));
          var meta = escapeHtml([item.type || (isFile ? 'PDF' : 'HTML'), item.size || '', item.date ? formatMonth(item.date) : ''].filter(Boolean).join(' · '));
          var demoDoc = '<span class="demo-data">' + escapeHtml(t.demoDoc) + '</span>';
          return '<a class="doc-item" href="#" data-demo-document>' +
            '<span class="doc-item__icon" aria-hidden="true">' + (isFile ? fileIcon() : linkIcon()) + '</span>' +
            '<span class="doc-item__body"><strong>' + escapeHtml(item.title || '') + '</strong>' +
            '<span>' + escapeHtml(item.description || '') + '</span>' +
            '<span class="doc-item__meta">' + meta + ' ' + demoDoc + '</span></span>' +
            '<span class="doc-item__action" aria-hidden="true">' + (isFile ? downloadIcon() : arrowIcon()) + '</span></a>';
        }).join('');
        observeReveals(target);
      });
    }).catch(function () {
      targets.forEach(function (target) { renderEmpty(target, t.loadError); });
    });
  }

  function initIndicators() {
    var targets = doc.querySelectorAll('[data-indicators]');
    if (!targets.length) return;
    getJson('/data/indicators.' + lang + '.json').then(function (data) {
      var items = Array.isArray(data.items) ? data.items : [];
      targets.forEach(function (target) {
        if (!items.length) {
          target.innerHTML = '<div class="empty-state"><p><strong>' + escapeHtml(lang === 'es' ? 'Indicadores en preparación.' : 'Indicators in preparation.') + '</strong></p><p>' + escapeHtml(data.note || (lang === 'es' ? 'No se publican indicadores hasta contar con datos verificables.' : 'No indicators are published until verifiable data is available.')) + '</p></div>';
          return;
        }
        target.innerHTML = items.map(function (item) {
          var demo = '<span class="demo-data">' + escapeHtml(t.demoData) + '</span>';
          return '<article class="indicator reveal">' +
            '<p class="indicator__category">' + escapeHtml(item.category || '') + '</p>' +
            '<p class="indicator__value">' + escapeHtml(item.value || '') + (item.unit ? ' <span class="small">' + escapeHtml(item.unit) + '</span>' : '') + '</p>' +
            '<p class="indicator__label">' + escapeHtml(item.name || '') + '</p>' +
            '<p class="indicator__source">' + escapeHtml(t.source) + ': ' + escapeHtml(item.source || '') + ' · ' + escapeHtml(t.date) + ': ' + escapeHtml(item.date || '') + ' ' + demo + '</p></article>';
        }).join('');
        observeReveals(target);
      });
    }).catch(function () {
      targets.forEach(function (target) { renderEmpty(target, t.loadError); });
    });
  }

  /* ------------------------------------------------------------------------
     Empleo
     ------------------------------------------------------------------------ */

  function initJobs() {
    var targets = doc.querySelectorAll('[data-jobs]');
    var select = doc.querySelector('[data-jobs-select]');
    if (!targets.length && !select) return;
    getJson('/data/jobs.' + lang + '.json').then(function (data) {
      var items = Array.isArray(data.items) ? data.items : [];
      targets.forEach(function (target) {
        if (!items.length) {
          target.innerHTML = '<div class="empty-state"><p><strong>' + escapeHtml(lang === 'es' ? 'No hay búsquedas abiertas publicadas.' : 'No open roles are currently published.') + '</strong></p><p>' + escapeHtml(lang === 'es' ? 'Podés enviar una postulación espontánea con tu CV en PDF.' : 'You can send a spontaneous application with your CV in PDF.') + '</p></div>';
          return;
        }
        target.innerHTML = items.map(function (job) {
          var meta = [job.location, job.type, job.closing ? (lang === 'es' ? 'Cierre: ' : 'Closing: ') + formatDate(job.closing) : ''].filter(Boolean).map(escapeHtml).join(' · ');
          var demo = '<span class="demo-data">' + escapeHtml(t.demoData) + '</span>';
          return '<article class="job-card reveal"><div><h3>' + escapeHtml(job.title || '') + '</h3>' +
            '<p class="job-card__meta">' + meta + ' ' + demo + '</p>' +
            '<p>' + escapeHtml(job.description || '') + '</p></div>' +
            '<button class="btn btn--outline btn--sm" type="button" data-job-select="' + escapeHtml(job.title || '') + '">' + escapeHtml(t.apply) + '</button></article>';
        }).join('');
        observeReveals(target);
      });
      if (select && items.length) {
        items.forEach(function (job) {
          var option = doc.createElement('option');
          option.value = job.title || '';
          option.textContent = job.title || '';
          select.appendChild(option);
        });
      }
    }).catch(function () {
      targets.forEach(function (target) { renderEmpty(target, t.loadError); });
    });
  }

  function initJobSelect() {
    doc.addEventListener('click', function (event) {
      var button = event.target.closest('[data-job-select]');
      if (!button) return;
      var select = doc.querySelector('[data-jobs-select]');
      var value = button.getAttribute('data-job-select');
      if (select && value) select.value = value;
      var anchor = doc.getElementById(lang === 'es' ? 'postulacion' : 'apply');
      if (anchor) anchor.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (select) window.setTimeout(function () { select.focus(); }, reduceMotion ? 0 : 350);
    });
  }

  /* ------------------------------------------------------------------------
     Formularios
     ------------------------------------------------------------------------ */

  function validCuit(value) {
    var digits = String(value || '').replace(/\D/g, '');
    if (digits.length !== 11) return false;
    var mult = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
    var sum = 0;
    for (var i = 0; i < 10; i++) sum += parseInt(digits.charAt(i), 10) * mult[i];
    var mod = 11 - (sum % 11);
    var check = mod === 11 ? 0 : mod === 10 ? 9 : mod;
    return check === parseInt(digits.charAt(10), 10);
  }

  function errorElement(form, name) {
    return form.querySelector('[data-error-for="' + name + '"]');
  }

  function clearFieldError(form, name) {
    var input = form.querySelector('[name="' + name + '"]');
    var error = errorElement(form, name);
    if (input) {
      input.removeAttribute('aria-invalid');
      var described = (input.getAttribute('aria-describedby') || '').split(/\s+/).filter(function (id) {
        return id && (!error || id !== error.id);
      });
      if (described.length) input.setAttribute('aria-describedby', described.join(' '));
      else input.removeAttribute('aria-describedby');
    }
    if (error) {
      error.textContent = '';
      error.removeAttribute('id');
    }
  }

  function showFieldError(form, name, message) {
    var input = form.querySelector('[name="' + name + '"]');
    var error = errorElement(form, name);
    if (!error && input) {
      error = doc.createElement('p');
      error.className = 'field__error';
      error.setAttribute('data-error-for', name);
      var anchor = input.type === 'checkbox' ? input.closest('label') : input;
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(error, anchor.nextSibling);
    }
    if (error) {
      if (!error.id) error.id = 'error-' + (form.getAttribute('data-form') || 'form') + '-' + name;
      error.textContent = message;
    }
    if (input) {
      input.setAttribute('aria-invalid', 'true');
      if (error) {
        var ids = (input.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
        if (ids.indexOf(error.id) === -1) ids.push(error.id);
        input.setAttribute('aria-describedby', ids.join(' '));
      }
    }
  }

  function validateForm(form) {
    var firstInvalid = null;
    var fields = form.querySelectorAll('input, select, textarea');
    fields.forEach(function (field) {
      if (!field.name || field.type === 'hidden') return;
      clearFieldError(form, field.name);
      var value = field.type === 'checkbox' ? field.checked : field.value.trim();
      var message = '';

      if (field.type === 'file') {
        if (field.required && !field.files.length) {
          message = t.fileRequired;
        } else if (field.files.length) {
          var file = field.files[0];
          var max = parseInt(field.getAttribute('data-max-size') || '5242880', 10);
          if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') message = t.fileType;
          else if (file.size > max) message = t.fileSize;
        }
      } else if (field.required && !value) {
        message = field.type === 'checkbox' ? t.privacy : t.required;
      } else if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        message = t.email;
      } else if (field.type === 'tel' && value && !/^[0-9+()\s.\-]{7,25}$/.test(value)) {
        message = t.phone;
      } else if (field.name === 'cuit' && value && !validCuit(value)) {
        message = t.cuit;
      } else if (field.tagName === 'TEXTAREA' && value && field.minLength > 0 && value.length < field.minLength) {
        message = t.message;
      }

      if (message) {
        showFieldError(form, field.name, message);
        if (!firstInvalid) firstInvalid = field;
      }
    });
    return firstInvalid;
  }

  function setStatus(form, message, type) {
    var status = form.querySelector('[data-form-status]');
    if (!status) return;
    status.textContent = message || '';
    status.classList.remove('is-error', 'is-success');
    if (type) status.classList.add('is-' + type);
  }

  /* ------------------------------------------------------------------------
     Simulación de formularios y vista previa del correo
     ------------------------------------------------------------------------ */

  var DEMO_TRACKING_KEY = 'apeleg-demo-tracking-seq';

  function nextDemoTracking() {
    var seq = 0;
    try {
      seq = parseInt(window.sessionStorage.getItem(DEMO_TRACKING_KEY) || '0', 10) || 0;
    } catch (err) { /* sessionStorage puede no estar disponible en file:// */ }
    seq += 1;
    try {
      window.sessionStorage.setItem(DEMO_TRACKING_KEY, String(seq));
    } catch (err) { /* sin persistencia: la numeración sigue en memoria */ }
    return 'CM-' + String(seq).padStart(4, '0');
  }

  function fieldValue(form, name) {
    var field = form.querySelector('[name="' + name + '"]');
    if (!field) return '';
    if (field.type === 'checkbox') return field.checked ? field.value : '';
    return String(field.value || '').trim();
  }

  function selectedText(form, name) {
    var select = form.querySelector('select[name="' + name + '"]');
    if (!select || !select.value || select.selectedIndex < 0) return '';
    return String(select.options[select.selectedIndex].text || '').trim();
  }

  function demoAreaLabel(form) {
    var kind = form.getAttribute('data-form');
    if (kind === 'suppliers') return t.demoAreaSuppliers;
    if (kind === 'jobs') return t.demoAreaJobs;
    if (kind === 'community') return t.demoAreaCommunity;
    var areas = {
      general: t.demoAreaGeneral,
      proveedores: t.demoAreaSuppliers,
      empleo: t.demoAreaJobs,
      comunidad: t.demoAreaCommunity,
      prensa: t.demoAreaPress
    };
    var value = fieldValue(form, 'area');
    return areas[value] || selectedText(form, 'area') || t.demoAreaGeneral;
  }

  function demoTypeLabel(form) {
    var kind = form.getAttribute('data-form');
    if (kind === 'suppliers') return t.demoTypeSupplier;
    if (kind === 'jobs') {
      var position = selectedText(form, 'position');
      return t.demoTypeJob + (position ? ' · ' + position : '');
    }
    if (kind === 'community') {
      var request = selectedText(form, 'type');
      return t.demoTypeCommunity + (request ? ' · ' + request : '');
    }
    return lang === 'es' ? 'Consulta general' : 'General enquiry';
  }

  function demoSubject(form) {
    var kind = form.getAttribute('data-form');
    if (kind === 'suppliers') {
      var company = fieldValue(form, 'company');
      return (lang === 'es' ? 'Alta de proveedor' : 'Supplier registration') + (company ? ' — ' + company : '');
    }
    if (kind === 'jobs') {
      var position = selectedText(form, 'position');
      return (lang === 'es' ? 'Postulación' : 'Application') + (position ? ' — ' + position : '');
    }
    if (kind === 'community') {
      var request = selectedText(form, 'type');
      return (lang === 'es' ? 'Canal comunitario' : 'Community channel') + (request ? ' — ' + request : '');
    }
    return (lang === 'es' ? 'Consulta' : 'Enquiry') + ' — ' + demoAreaLabel(form);
  }

  function demoPayload(form) {
    var labels = lang === 'es'
      ? { phone: 'Teléfono', company: 'Empresa', cuit: 'CUIT', locality: 'Localidad', category: 'Rubro', position: 'Puesto' }
      : { phone: 'Phone', company: 'Company', cuit: 'CUIT', locality: 'Locality', category: 'Category', position: 'Position' };
    var extras = [];
    ['phone', 'company', 'cuit', 'locality', 'category', 'position'].forEach(function (name) {
      var value = name === 'position' ? selectedText(form, name) : fieldValue(form, name);
      if (value) extras.push({ label: labels[name], value: value });
    });

    var files = [];
    form.querySelectorAll('input[type="file"]').forEach(function (input) {
      Array.prototype.forEach.call(input.files || [], function (file) {
        files.push(file.name);
      });
    });

    return {
      area: demoAreaLabel(form),
      type: demoTypeLabel(form),
      subject: demoSubject(form),
      name: fieldValue(form, 'name'),
      email: fieldValue(form, 'email'),
      tracking: nextDemoTracking(),
      date: new Date().toLocaleString(lang === 'es' ? 'es-AR' : 'en-GB', {
        dateStyle: 'short',
        timeStyle: 'short'
      }),
      message: fieldValue(form, 'message'),
      extras: extras,
      files: files
    };
  }

  function closeDemoModal(modal, returnFocus) {
    if (!modal || !modal.parentNode) return;
    var previous = modal.__previousOverflow;
    modal.parentNode.removeChild(modal);
    doc.body.style.overflow = previous || '';
    if (returnFocus && returnFocus.focus) returnFocus.focus();
  }

  function openDemoModal(payload, trigger) {
    var existing = doc.querySelector('[data-demo-modal]');
    if (existing) closeDemoModal(existing, null);

    var modal = doc.createElement('div');
    modal.className = 'demo-modal';
    modal.setAttribute('data-demo-modal', '');

    var meta = [
      [t.demoTo, 'apelegmineria@gmail.com'],
      [t.demoArea, payload.area],
      [t.demoType, payload.type],
      [t.demoName, payload.name],
      [t.demoEmail, payload.email],
      [t.demoSubject, payload.subject],
      [t.demoTracking, payload.tracking],
      [t.demoDate, payload.date]
    ].map(function (row) {
      return '<div><dt>' + escapeHtml(row[0]) + '</dt><dd>' + escapeHtml(row[1]) + '</dd></div>';
    }).join('');

    var extras = payload.extras.length
      ? '<p><strong>' + escapeHtml(t.demoExtra) + ':</strong> ' + escapeHtml(payload.extras.map(function (item) {
          return item.label + ': ' + item.value;
        }).join(' · ')) + '</p>'
      : '';
    var body = '<p>' + escapeHtml(t.demoIntro) + '</p>' +
      (payload.message
        ? '<p><strong>' + escapeHtml(t.demoMessage) + ':</strong><br>' + escapeHtml(payload.message) + '</p>'
        : '<p><em>' + escapeHtml(t.demoNoMessage) + '</em></p>') +
      extras;

    var attachments = payload.files.length ? payload.files.join(', ') : t.demoNoAttachments;

    modal.innerHTML =
      '<div class="demo-modal__backdrop" data-modal-close></div>' +
      '<div class="demo-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="demo-modal-title" tabindex="-1">' +
        '<div class="demo-modal__head">' +
          '<div><p class="demo-modal__eyebrow">' + escapeHtml(t.demoEmailBar) + '</p>' +
          '<h2 id="demo-modal-title">' + escapeHtml(t.demoModalTitle) + '</h2></div>' +
          '<button class="demo-modal__close" type="button" data-modal-close aria-label="' + escapeHtml(t.demoClose) + '">&times;</button>' +
        '</div>' +
        '<div class="demo-email">' +
          '<div class="demo-email__bar">' + escapeHtml(t.demoEmailBar) + '</div>' +
          '<dl class="demo-email__meta">' + meta + '</dl>' +
          '<div class="demo-email__body">' + body + '</div>' +
          '<p class="demo-email__attachments"><strong>' + escapeHtml(t.demoAttachments) + ':</strong> ' + escapeHtml(attachments) + '</p>' +
        '</div>' +
        '<p class="demo-modal__note">' + escapeHtml(t.demoNote + ' ' + t.demoRetention) + '</p>' +
        '<div class="demo-modal__actions">' +
          '<button class="btn btn--primary btn--sm" type="button" data-modal-close>' + escapeHtml(t.demoClose) + '</button>' +
        '</div>' +
      '</div>';

    modal.__previousOverflow = doc.body.style.overflow;
    doc.body.appendChild(modal);
    doc.body.style.overflow = 'hidden';

    var dialog = modal.querySelector('.demo-modal__dialog');
    var closeButton = modal.querySelector('.demo-modal__close');

    modal.addEventListener('click', function (event) {
      if (event.target.closest('[data-modal-close]')) closeDemoModal(modal, trigger);
    });

    modal.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDemoModal(modal, trigger);
        return;
      }
      if (event.key !== 'Tab') return;
      var focusables = dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    if (closeButton) closeButton.focus();
    else dialog.focus();
  }

  function resetFileNotes(form) {
    form.querySelectorAll('[data-file-name]').forEach(function (note) {
      note.textContent = t.demoSelectFile;
    });
  }

  function showFormSuccess(form, payload) {
    var panel = doc.createElement('div');
    panel.className = 'form-success';
    panel.setAttribute('role', 'status');
    panel.setAttribute('tabindex', '-1');
    panel.innerHTML = '<h3>' + escapeHtml(t.demoConfirmTitle) + '</h3>' +
      '<p>' + escapeHtml(t.demoConfirmBody) + '</p>' +
      '<p class="small muted">' + escapeHtml(t.trackingLabel) + '</p>' +
      '<p class="form-success__tracking">' + escapeHtml(payload.tracking) + '</p>' +
      '<p class="small muted">' + escapeHtml(t.demoNote) + '</p>' +
      '<div class="form-success__actions">' +
      '<button class="btn btn--outline btn--sm" type="button" data-demo-view>' + escapeHtml(t.demoView) + '</button>' +
      '<button class="btn btn--primary btn--sm" type="button" data-form-again>' + escapeHtml(t.demoAgain) + '</button>' +
      '</div>';
    form.parentNode.insertBefore(panel, form);
    form.hidden = true;
    panel.focus();
    panel.addEventListener('click', function (event) {
      if (event.target.closest('[data-demo-view]')) {
        openDemoModal(payload, panel.querySelector('[data-demo-view]'));
        return;
      }
      var again = event.target.closest('[data-form-again]');
      if (again) {
        panel.remove();
        form.hidden = false;
        form.reset();
        form.querySelectorAll('[data-error-for]').forEach(function (el) { el.textContent = ''; });
        form.querySelectorAll('[aria-invalid]').forEach(function (el) { el.removeAttribute('aria-invalid'); });
        resetFileNotes(form);
        var first = form.querySelector('input:not([type="hidden"]), select, textarea');
        if (first) first.focus();
      }
    });
    openDemoModal(payload, panel.querySelector('[data-demo-view]'));
  }

  function initForms() {
    var forms = doc.querySelectorAll('form[data-form]');
    if (!forms.length) return;

    forms.forEach(function (form) {
      var demoNote = doc.createElement('p');
      demoNote.className = 'demo-form-note';
      demoNote.textContent = t.demoFormNote;
      form.insertBefore(demoNote, form.firstChild);

      form.querySelectorAll('input[type="file"]').forEach(function (input) {
        var note = doc.createElement('p');
        note.className = 'file-name';
        note.setAttribute('data-file-name', '');
        note.textContent = t.demoSelectFile;
        input.insertAdjacentElement('afterend', note);
        input.addEventListener('change', function () {
          note.textContent = input.files && input.files.length
            ? t.demoFileSelected + ' ' + input.files[0].name
            : t.demoSelectFile;
        });
      });

      form.querySelectorAll('input, select, textarea').forEach(function (field) {
        if (!field.name) return;
        field.addEventListener('input', function () { clearFieldError(form, field.name); });
        field.addEventListener('change', function () { clearFieldError(form, field.name); });
      });

      form.addEventListener('submit', function (event) {
        event.preventDefault();
        setStatus(form, '', '');
        var firstInvalid = validateForm(form);
        if (firstInvalid) {
          setStatus(form, t.formError, 'error');
          firstInvalid.focus();
          return;
        }
        showFormSuccess(form, demoPayload(form));
      });
    });
  }

  function initContactPrefill() {
    var params = new URLSearchParams(window.location.search);
    var area = params.get('area');
    if (!area) return;
    var select = doc.querySelector('form[data-form="contact"] select[name="area"]');
    if (!select) return;
    var exists = Array.prototype.some.call(select.options, function (option) { return option.value === area; });
    if (exists) select.value = area;
  }

  /* ------------------------------------------------------------------------
     Iconos inline para contenido dinámico
     ------------------------------------------------------------------------ */

  function svg(paths) {
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + paths + '</svg>';
  }

  function fileIcon() { return svg('<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v5h5"/>'); }
  function downloadIcon() { return svg('<path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14"/>'); }
  function arrowIcon() { return svg('<path d="M5 12h14M13 6l6 6-6 6"/>'); }
  function linkIcon() { return svg('<path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/>'); }
  function alertIcon() { return svg('<path d="M12 3 2 21h20L12 3Z"/><path d="M12 9v5"/><circle cx="12" cy="17.5" r=".9" fill="currentColor"/>'); }

  /* ------------------------------------------------------------------------
     Documentos de ejemplo
     ------------------------------------------------------------------------ */

  var demoToastTimer = null;

  function showDemoToast(title, message) {
    var existing = doc.querySelector('[data-demo-toast]');
    if (existing) existing.remove();
    if (demoToastTimer) window.clearTimeout(demoToastTimer);
    var toast = doc.createElement('div');
    toast.className = 'demo-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('data-demo-toast', '');
    toast.innerHTML = '<strong>' + escapeHtml(title) + '</strong>' + escapeHtml(message);
    doc.body.appendChild(toast);
    demoToastTimer = window.setTimeout(function () {
      if (toast.parentNode) toast.remove();
    }, 4200);
  }

  function initDemoDocuments() {
    doc.addEventListener('click', function (event) {
      var link = event.target.closest('[data-demo-document]');
      if (!link) return;
      event.preventDefault();
      showDemoToast(t.demoToastTitle, t.demoToastBody);
    });
  }

  /* ------------------------------------------------------------------------
     Arranque
     ------------------------------------------------------------------------ */

  function boot() {
    initNav();
    initCookies();
    initProjects();
    initNews();
    initDocuments();
    initIndicators();
    initJobs();
    initJobSelect();
    initForms();
    initContactPrefill();
    initDemoDocuments();
    observeReveals(doc);
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
