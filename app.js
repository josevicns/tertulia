/* Tertulia — app web. Reproduce la app de Xcode sin depender del modo desarrollador. */
'use strict';

// =====================================================================
// Iconos
// =====================================================================
const ICONO = {
  lupa: '<svg viewBox="0 0 24 24"><path d="M10 3a7 7 0 015.6 11.2l5 5-1.4 1.4-5-5A7 7 0 1110 3zm0 2a5 5 0 100 10 5 5 0 000-10z"/></svg>',
  mas: '<svg viewBox="0 0 24 24"><path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z"/></svg>',
  ordenar: '<svg viewBox="0 0 24 24"><path d="M7 3l4 4-1.4 1.4L8 6.8V20H6V6.8L4.4 8.4 3 7zm10 18l-4-4 1.4-1.4 1.6 1.6V4h2v13.2l1.6-1.6L21 17z"/></svg>',
  atras: '<svg viewBox="0 0 24 24"><path d="M15.5 3.5L7 12l8.5 8.5 1.4-1.4L9.8 12l7.1-7.1z"/></svg>',
  compartir: '<svg viewBox="0 0 24 24"><path d="M12 2l4.5 4.5-1.4 1.4L13 5.8V15h-2V5.8L8.9 7.9 7.5 6.5zM5 10h3v2H6v8h12v-8h-2v-2h3a1 1 0 011 1v10a1 1 0 01-1 1H5a1 1 0 01-1-1V11a1 1 0 011-1z"/></svg>',
  calendario: '<svg viewBox="0 0 24 24"><path d="M7 2h2v2h6V2h2v2h3a1 1 0 011 1v15a1 1 0 01-1 1H4a1 1 0 01-1-1V5a1 1 0 011-1h3zm-2 7v10h14V9z"/></svg>',
  personas: '<svg viewBox="0 0 24 24"><path d="M12 5a3 3 0 110 6 3 3 0 010-6zM5 7a2.5 2.5 0 110 5 2.5 2.5 0 010-5zm14 0a2.5 2.5 0 110 5 2.5 2.5 0 010-5zM12 13c3.3 0 6 1.6 6 4v2H6v-2c0-2.4 2.7-4 6-4zm-7.6.6C3.5 14.3 3 15.2 3 16.2V19H1v-2.6c0-1.6 1.4-2.6 3.4-2.8zm15.2 0c2 .2 3.4 1.2 3.4 2.8V19h-2v-2.8c0-1-.5-1.9-1.4-2.6z"/></svg>',
  libroCerrado: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18H6a2 2 0 01-2-2V5a2 2 0 012-2zM4 17a2 2 0 012-2h12M9 7h6"/></svg>',
  reloj: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  libro: '<svg viewBox="0 0 24 24"><path d="M12 6C10 4.5 7 4 3 4.5V19c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V4.5C17 4 14 4.5 12 6zm0 0v14.5"/></svg>',
  sello: '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.2 1.7 2.8-.2.9 2.6 2.4 1.5-.8 2.7.8 2.7-2.4 1.5-.9 2.6-2.8-.2L12 19.5l-2.2-1.7-2.8.2-.9-2.6-2.4-1.5.8-2.7-.8-2.7 2.4-1.5.9-2.6 2.8.2z"/><path d="M8.5 11l2.5 2.5 4.5-5"/></svg>',
  foto: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 9"/></svg>',
  camara: '<svg viewBox="0 0 24 24"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 011 1v11a1 1 0 01-1 1H4a1 1 0 01-1-1V8a1 1 0 011-1z"/><circle cx="12" cy="13" r="4"/></svg>',
  papelera: '<svg viewBox="0 0 24 24"><path d="M4 6h16M9 6V4h6v2M6 6l1 14h10l1-14M10 10v7M14 10v7"/></svg>',
  codigo: '<svg viewBox="0 0 24 24"><path d="M3 7V4h3M18 4h3v3M21 17v3h-3M6 20H3v-3"/><path d="M7 8v8M10 8v8M12.5 8v8M15 8v8M17 8v8" /></svg>',
  buscar: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>',
  bajar: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v9M8 12.5l4 4 4-4"/></svg>',
  edificio: '<svg viewBox="0 0 24 24"><path d="M3 9l9-5 9 5M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 20h18"/></svg>',
  ojo: '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  libroTexto: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18H6a2 2 0 01-2-2V5a2 2 0 012-2zM8.5 8h7M8.5 11.5h7M8.5 15h4"/></svg>',
  libros: '<svg viewBox="0 0 24 24"><path d="M4 4h3v16H4zM9 4h3v16H9zM14.5 4.7l2.9-.8 4.1 15.4-2.9.8z"/></svg>',
  globo: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/></svg>',
  safari: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',
  descargar: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v9M8 12.5l4 4 4-4"/></svg>',
  documento: '<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/></svg>',
  estrella: '<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  subir: '<svg viewBox="0 0 24 24"><path d="M12 3v12M7.5 7.5L12 3l4.5 4.5M5 12v8h14v-8"/></svg>',
  recuperar: '<svg viewBox="0 0 24 24"><path d="M12 3v12M7.5 10.5L12 15l4.5-4.5M5 12v8h14v-8"/></svg>',
  flecha: '<svg class="flecha" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6"/></svg>',
  selloLleno: '<svg viewBox="0 0 24 24" style="fill:currentColor;width:18px;height:18px"><path d="M12 2.5l2.2 1.7 2.8-.2.9 2.6 2.4 1.5-.8 2.7.8 2.7-2.4 1.5-.9 2.6-2.8-.2L12 19.5l-2.2-1.7-2.8.2-.9-2.6-2.4-1.5.8-2.7-.8-2.7 2.4-1.5.9-2.6 2.8.2zm-1 12.4l5.3-5.3-1.4-1.4-3.9 3.9-1.6-1.6-1.4 1.4z"/></svg>'
};

// =====================================================================
// Utilidades
// =====================================================================
const $ = (sel, raiz = document) => raiz.querySelector(sel);
const limpio = (t) => String(t ?? '').trim();
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plegar = (t) => String(t ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const contiene = (texto, buscado) => plegar(texto).includes(plegar(buscado));
const comparar = (a, b) => String(a).localeCompare(String(b), 'es', { numeric: true, sensitivity: 'base' });
const soloIsbn = (t) => String(t ?? '').replace(/[^0-9Xx]/g, '').toUpperCase();
const nuevoId = () => (crypto.randomUUID ? crypto.randomUUID() :
  'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16);
  })).toUpperCase();

function aFecha(v) {
  if (!v) return null;
  const d = new Date(v);
  return isNaN(d) ? null : d;
}
const dos = (n) => String(n).padStart(2, '0');
const valorFecha = (d) => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
const valorFechaHora = (d) => `${valorFecha(d)}T${dos(d.getHours())}:${dos(d.getMinutes())}`;
function deValorFecha(v, base) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v || '');
  if (!m) return base || new Date();
  const d = base ? new Date(base) : new Date();
  d.setFullYear(+m[1], +m[2] - 1, +m[3]);
  return d;
}
function deValorFechaHora(v, base) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(v || '');
  if (!m) return base || new Date();
  return new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
}
const fmtLarga = (d, conHora) => d ? d.toLocaleString('es-ES', conHora
  ? { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }
  : { day: 'numeric', month: 'long', year: 'numeric' }) : '';
const fmtCorta = (d) => d ? d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
const fmtReunion = (d) => d.toLocaleString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
const fmtHora = (d) => d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
const minutosATexto = (m) => `${dos(Math.floor(m / 60))}:${dos(m % 60)}`;
const textoAMinutos = (t) => { const [h, m] = String(t).split(':').map(Number); return (h || 0) * 60 + (m || 0); };

let temporizadorAviso;
function avisar(texto, ms = 2600) {
  const a = $('#aviso');
  a.textContent = texto;
  a.style.display = 'block';
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => { a.style.display = 'none'; }, ms);
}
function cargando(si, texto = 'Buscando el libro…') {
  $('#cargando-texto').textContent = texto;
  $('#cargando').classList.toggle('visible', si);
}
function abrirEnlace(url) {
  window.open(url, '_blank', 'noopener');
}

// =====================================================================
// Ajustes (mismas claves y valores por defecto que la app original)
// =====================================================================
const Ajustes = {
  porDefecto: {
    nombreClub: '', diasHastaReunion: 7, minutosReunion: 18 * 60,
    avisoDiaAntes: true, minutosAvisoDiaAntes: 10 * 60, avisoMismoDia: true, avisoDevolucion: true,
    ordenLista: 'reunion'
  },
  leer(clave) {
    try {
      const v = localStorage.getItem('aj.' + clave);
      return v === null ? this.porDefecto[clave] : JSON.parse(v);
    } catch (e) { return this.porDefecto[clave]; }
  },
  poner(clave, valor) {
    try { localStorage.setItem('aj.' + clave, JSON.stringify(valor)); } catch (e) {}
  },
  /** La reunión suele ser una semana después de recoger el libro, a la hora habitual. */
  fechaReunionPropuesta(recogida) {
    const d = new Date(recogida);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + this.leer('diasHastaReunion'));
    const m = this.leer('minutosReunion');
    d.setHours(Math.floor(m / 60), m % 60, 0, 0);
    return d;
  }
};

// =====================================================================
// Base de datos (IndexedDB: cabe mucho más que localStorage, portadas incluidas)
// =====================================================================
const BD = {
  db: null,
  abrir() {
    return new Promise((ok, mal) => {
      const r = indexedDB.open('tertulia', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('libros', { keyPath: 'id' });
      r.onsuccess = () => { this.db = r.result; ok(); };
      r.onerror = () => mal(r.error);
    });
  },
  todos() {
    return new Promise((ok, mal) => {
      const r = this.db.transaction('libros', 'readonly').objectStore('libros').getAll();
      r.onsuccess = () => ok(r.result || []);
      r.onerror = () => mal(r.error);
    });
  },
  escribir(fn) {
    return new Promise((ok, mal) => {
      const t = this.db.transaction('libros', 'readwrite');
      fn(t.objectStore('libros'));
      t.oncomplete = () => ok();
      t.onerror = () => mal(t.error);
      t.onabort = () => mal(t.error);
    });
  },
  guardar(libro) { return this.escribir((s) => s.put(libro)); },
  guardarVarios(lista) { return this.escribir((s) => lista.forEach((l) => s.put(l))); },
  borrar(id) { return this.escribir((s) => s.delete(id)); }
};

// =====================================================================
// Modelo
// =====================================================================
const ESTADOS = {
  pendiente: { titulo: 'Pendiente', icono: ICONO.reloj },
  leyendo: { titulo: 'Leyendo', icono: ICONO.libro },
  leido: { titulo: 'Leído', icono: ICONO.sello }
};
const LISTA_ESTADOS = ['pendiente', 'leyendo', 'leido'];

function libroVacio() {
  return {
    id: nuevoId(), titulo: '', autor: '', tema: '', editorial: '', anio: null, paginas: null, isbn: '',
    sinopsis: '', portada: '', estado: 'leyendo', propuestoPor: '', fechaRecogida: null, fechaReunion: null,
    fechaDevolucion: null, fechaTerminado: null, devuelto: false, valoracion: 0, comentario: '', citas: '',
    notasReunion: '', fechaAlta: new Date().toISOString()
  };
}
const estadoDe = (l) => (ESTADOS[l.estado] ? l.estado : 'pendiente');
/** Fecha que cuenta para las estadísticas. */
const fechaLectura = (l) => aFecha(l.fechaTerminado) || aFecha(l.fechaReunion) || aFecha(l.fechaAlta) || new Date(0);

let libros = [];

async function guardarLibro(libro) {
  const i = libros.findIndex((l) => l.id === libro.id);
  if (i >= 0) libros[i] = libro; else libros.push(libro);
  try {
    await BD.guardar(libro);
  } catch (e) {
    avisar('No se pudo guardar. El iPhone puede estar sin espacio.');
  }
}

async function borrarLibro(id) {
  libros = libros.filter((l) => l.id !== id);
  try { await BD.borrar(id); } catch (e) {}
}

// =====================================================================
// Componentes
// =====================================================================
function portadaHTML(src, ancho) {
  const alto = Math.round(ancho * 1.5);
  const radio = Math.max(3, Math.round(ancho * 0.06));
  return `<div class="portada" style="width:${ancho}px;height:${alto}px;border-radius:${radio}px">${ICONO.libroCerrado.replace('<svg', '<svg style="width:40%;fill:none;stroke:rgba(255,255,255,.9);stroke-width:1.6"')}${
    src ? `<img src="${esc(src)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</div>`;
}

function estadoHTML(estado) {
  const e = ESTADOS[estado] || ESTADOS.pendiente;
  return `<span class="estado ${estado}">${e.icono}${e.titulo}</span>`;
}

function estrellasHTML(valor, tamano, accion) {
  let html = `<span class="estrellas ${accion ? 'editable' : ''}" style="font-size:${tamano}px" role="img" aria-label="Valoración: ${valor} de 5">`;
  for (let i = 1; i <= 5; i++) {
    html += `<span class="${i <= valor ? 'on' : ''}" ${accion ? `data-accion="${accion}" data-n="${i}"` : ''}>★</span>`;
  }
  return html + '</span>';
}

function interruptorHTML(atributos, activo) {
  return `<label class="interruptor"><input type="checkbox" ${atributos} ${activo ? 'checked' : ''}><span></span></label>`;
}

function segmentadoHTML(opciones, actual, accion) {
  return `<div class="segmentado">${opciones.map(([v, t]) =>
    `<button data-accion="${accion}" data-valor="${v}" class="${v === actual ? 'activo' : ''}">${t}</button>`).join('')}</div>`;
}

const filaDato = (titulo, valor) => (valor || valor === 0) && String(valor) !== ''
  ? `<div class="celda"><span class="etiqueta">${esc(titulo)}</span><span class="valor">${esc(valor)}</span></div>` : '';

// =====================================================================
// Pestañas
// =====================================================================
let pestanaActual = 'libros';
function irAPestana(nombre) {
  if (nombre === pestanaActual) {
    if (nombre === 'libros' && detalleId) volverALista();
    window.scrollTo(0, 0);
    return;
  }
  pestanaActual = nombre;
  document.querySelectorAll('.pestana').forEach((p) => p.classList.toggle('activa', p.id === 'pestana-' + nombre));
  document.querySelectorAll('.barra-pestanas button').forEach((b) => b.classList.toggle('activa', b.dataset.pestana === nombre));
  if (nombre === 'estadisticas') pintarEstadisticas();
  if (nombre === 'ajustes') pintarAjustes();
  if (nombre === 'libros') { detalleId ? pintarDetalle() : pintarListaCuerpo(); }
  window.scrollTo(0, 0);
}

// =====================================================================
// Lista de libros
// =====================================================================
const FILTROS = [['todos', 'Todos'], ['pendiente', 'Pendientes'], ['leyendo', 'Leyendo'], ['leido', 'Leídos']];
const ORDENES = [['reciente', 'Añadidos recientemente'], ['reunion', 'Fecha de reunión'], ['titulo', 'Título'],
  ['autor', 'Autor'], ['valoracion', 'Valoración']];
let filtro = 'todos';
let busqueda = '';

function montarLista() {
  $('#pantalla-lista').innerHTML = `
    <div class="nav">
      <div class="nav-botones">
        <button class="boton-nav" data-accion="menu-orden" aria-label="Ordenar">${ICONO.ordenar}</button>
        <button class="boton-nav" data-accion="nuevo" aria-label="Añadir">${ICONO.mas}</button>
      </div>
      <div class="titulo-grande" id="titulo-lista"></div>
      <div class="buscador">${ICONO.lupa}<input id="busqueda" type="search" placeholder="Título, autor, tema…" autocomplete="off"></div>
    </div>
    <div id="lista-cuerpo"></div>`;
  $('#busqueda').addEventListener('input', (e) => { busqueda = e.target.value; pintarListaCuerpo(); });
}

function librosFiltrados() {
  const texto = limpio(busqueda);
  const resultado = libros
    .filter((l) => (filtro === 'todos' || estadoDe(l) === filtro) &&
      (!texto || [l.titulo, l.autor, l.tema, l.editorial, l.propuestoPor, l.comentario].some((c) => contiene(c, texto))))
    .sort((a, b) => (aFecha(b.fechaAlta) || 0) - (aFecha(a.fechaAlta) || 0));
  const orden = Ajustes.leer('ordenLista');
  if (orden === 'reunion') {
    resultado.sort((a, b) => (aFecha(b.fechaReunion) || aFecha(b.fechaAlta)) - (aFecha(a.fechaReunion) || aFecha(a.fechaAlta)));
  } else if (orden === 'titulo') {
    resultado.sort((a, b) => comparar(a.titulo, b.titulo));
  } else if (orden === 'autor') {
    resultado.sort((a, b) => comparar(a.autor, b.autor));
  } else if (orden === 'valoracion') {
    resultado.sort((a, b) => (b.valoracion || 0) - (a.valoracion || 0));
  }
  return resultado;
}

function proximaReunion() {
  const ahora = new Date();
  return libros
    .filter((l) => (aFecha(l.fechaReunion) || 0) > ahora)
    .sort((a, b) => aFecha(a.fechaReunion) - aFecha(b.fechaReunion))[0] || null;
}

function filaLibroHTML(l) {
  const reunion = aFecha(l.fechaReunion);
  return `
    <div class="fila-libro">
      ${portadaHTML(l.portada, 44)}
      <div class="textos">
        <div class="t">${esc(l.titulo)}</div>
        ${l.autor ? `<div class="a">${esc(l.autor)}</div>` : ''}
        <div class="linea">${estadoHTML(estadoDe(l))}${l.valoracion > 0 ? estrellasHTML(l.valoracion, 11) : ''}</div>
        ${reunion ? `<div class="reunion">${ICONO.personas}${esc(fmtCorta(reunion))}</div>` : ''}
      </div>
      ${ICONO.flecha}
    </div>`;
}

function tarjetaReunionHTML(l) {
  const fecha = aFecha(l.fechaReunion);
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const dia = new Date(fecha); dia.setHours(0, 0, 0, 0);
  const dias = Math.round((dia - hoy) / 86400000);
  const cuando = dias === 0 ? 'Hoy' : dias === 1 ? 'Mañana' : `Dentro de ${dias} días`;
  return `
    <div class="seccion"><div class="grupo">
      <div class="celda pulsable tarjeta-reunion" data-accion="abrir-libro" data-id="${esc(l.id)}">
        <div class="fila-libro">
          ${portadaHTML(l.portada, 50)}
          <div class="textos">
            <div class="aviso-reunion">${ICONO.calendario}Próxima reunión · ${cuando}</div>
            <div class="t">${esc(l.titulo)}</div>
            <div class="a">${esc(fmtReunion(fecha))}</div>
          </div>
          ${ICONO.flecha}
        </div>
      </div>
    </div></div>`;
}

function pintarListaCuerpo() {
  const nombre = limpio(Ajustes.leer('nombreClub'));
  $('#titulo-lista').textContent = nombre || 'Mis lecturas';
  const cuerpo = $('#lista-cuerpo');

  if (!libros.length) {
    cuerpo.innerHTML = `
      <div class="vacio">${ICONO.libros.replace('<svg', '<svg style="fill:currentColor"')}
        <h3>Aún no hay libros</h3>
        <div>Pulsa + para añadir el primer libro del club.</div>
        <button class="boton-relleno" data-accion="nuevo">Añadir libro</button>
      </div>`;
    return;
  }

  const lista = librosFiltrados();
  const proxima = !limpio(busqueda) && filtro === 'todos' ? proximaReunion() : null;
  let html = '<div class="contenido">';
  if (proxima) html += tarjetaReunionHTML(proxima);
  html += `<div class="seccion">${segmentadoHTML(FILTROS, filtro, 'filtro')}</div>`;
  if (!lista.length) {
    html += `<div class="vacio">${ICONO.lupa}<h3>${limpio(busqueda) ? `Sin resultados para «${esc(busqueda)}»` : 'Sin resultados'}</h3>
      <div>Comprueba la ortografía o prueba otra búsqueda.</div></div>`;
  } else {
    html += '<div class="seccion"><div class="grupo">';
    for (const l of lista) {
      html += `
        <div class="deslizable">
          <button class="fondo-borrar" data-accion="borrar-fila" data-id="${esc(l.id)}">Borrar</button>
          <div class="frente celda pulsable" data-accion="abrir-libro" data-id="${esc(l.id)}">${filaLibroHTML(l)}</div>
        </div>`;
    }
    html += '</div></div>';
  }
  cuerpo.innerHTML = html + '</div>';
}

// --- Deslizar a la izquierda para borrar ---
let frenteAbierto = null;
let arrastre = null;
function cerrarDeslizado() {
  if (frenteAbierto) { frenteAbierto.style.transform = ''; frenteAbierto = null; }
}
document.addEventListener('touchstart', (e) => {
  const frente = e.target.closest('.deslizable .frente');
  if (frenteAbierto && frente !== frenteAbierto && !e.target.closest('.fondo-borrar')) cerrarDeslizado();
  if (!frente) return;
  const t = e.touches[0];
  arrastre = { frente, x: t.clientX, y: t.clientY, base: frente === frenteAbierto ? -90 : 0, dx: 0, horizontal: null };
}, { passive: true });
document.addEventListener('touchmove', (e) => {
  if (!arrastre) return;
  const t = e.touches[0];
  const dx = t.clientX - arrastre.x;
  const dy = t.clientY - arrastre.y;
  if (arrastre.horizontal === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) arrastre.horizontal = Math.abs(dx) > Math.abs(dy);
  if (!arrastre.horizontal) return;
  arrastre.dx = dx;
  const pos = Math.max(-110, Math.min(0, arrastre.base + dx));
  arrastre.frente.classList.add('arrastrando');
  arrastre.frente.style.transform = `translateX(${pos}px)`;
}, { passive: true });
document.addEventListener('touchend', () => {
  if (!arrastre) return;
  const { frente, base, dx, horizontal } = arrastre;
  arrastre = null;
  frente.classList.remove('arrastrando');
  if (!horizontal) return;
  if (base + dx < -45) {
    frente.style.transform = 'translateX(-90px)';
    frenteAbierto = frente;
  } else {
    frente.style.transform = '';
    if (frenteAbierto === frente) frenteAbierto = null;
  }
  frente.dataset.recienArrastrado = '1';
  setTimeout(() => { delete frente.dataset.recienArrastrado; }, 350);
});

// --- Menú de orden ---
function abrirMenuOrden() {
  const actual = Ajustes.leer('ordenLista');
  const menu = $('#menu-orden');
  menu.innerHTML = '<div class="cab">Ordenar por</div>' + ORDENES.map(([v, t]) =>
    `<button data-accion="orden" data-valor="${v}"><span class="marca">${v === actual ? '✓' : ''}</span>${t}</button>`).join('');
  menu.classList.add('visible');
}
function cerrarMenuOrden() { $('#menu-orden').classList.remove('visible'); }

// =====================================================================
// Detalle del libro
// =====================================================================
let detalleId = null;
let scrollLista = 0;
let sinopsisDesplegada = false;
const sinopsisEstado = {};      // id -> 'buscando' | 'sin-resultado'
const dominioCache = {};        // titulo|autor -> { comprobado, resultado }
let tituloCopiado = false;

function libroActual() { return libros.find((l) => l.id === detalleId) || null; }

function mostrarDetalle(id) {
  scrollLista = window.scrollY;
  detalleId = id;
  sinopsisDesplegada = false;
  tituloCopiado = false;
  $('#pantalla-lista').classList.add('oculta');
  $('#pantalla-detalle').classList.remove('oculta');
  pintarDetalle();
  window.scrollTo(0, 0);
}

function volverALista() {
  detalleId = null;
  $('#pantalla-detalle').classList.add('oculta');
  $('#pantalla-lista').classList.remove('oculta');
  pintarListaCuerpo();
  window.scrollTo(0, scrollLista);
}

function resumenParaCompartir(l) {
  let texto = `📖 ${l.titulo}`;
  if (l.autor) texto += `\n✍️ ${l.autor}`;
  if (l.valoracion > 0) texto += '\n' + '⭐️'.repeat(l.valoracion);
  if (l.comentario) texto += `\n\n${l.comentario}`;
  return texto;
}

function pintarDetalle() {
  const l = libroActual();
  if (!l) { volverALista(); return; }
  const estado = estadoDe(l);
  const recogida = aFecha(l.fechaRecogida);
  const reunion = aFecha(l.fechaReunion);
  const devolucion = aFecha(l.fechaDevolucion);
  const terminado = aFecha(l.fechaTerminado);
  const citas = String(l.citas || '').split(/\r?\n/).map(limpio).filter(Boolean);

  // Sinopsis
  let sinopsis;
  if (!l.sinopsis) {
    const st = sinopsisEstado[l.id];
    sinopsis = `
      <div class="celda-libre">
        <button class="enlace" style="padding:0;font-weight:400;display:flex;gap:8px;align-items:center" data-accion="sinopsis-buscar" ${st === 'buscando' ? 'disabled' : ''}>
          ${st === 'buscando' ? '<span class="ruedita peq"></span> Buscando sinopsis…' : 'Buscar sinopsis en internet'}
        </button>
        ${st === 'sin-resultado' ? '<div class="nota">No he encontrado sinopsis para este libro. Puedes escribirla en Editar.</div>' : ''}
      </div>`;
  } else {
    sinopsis = `
      <div class="celda-libre">
        <div class="sinopsis ${sinopsisDesplegada ? '' : 'plegada'}">${esc(l.sinopsis)}</div>
        <button class="enlace" data-accion="sinopsis-plegar">${sinopsisDesplegada ? 'Leer menos' : 'Leer más'}</button>
      </div>`;
  }

  // Leer gratis
  const claveDominio = `${l.titulo}|${l.autor}`;
  const dom = dominioCache[claveDominio];
  if (!dom) comprobarDominioPublico(l.titulo, l.autor);
  let dominio = '';
  if (dom && dom.resultado) {
    const r = dom.resultado;
    dominio = `
      <div class="dominio-publico" style="margin-bottom:12px">
        <b>${ICONO.selloLleno}Disponible gratis</b>
        <div class="nota">Es de dominio público: «${esc(r.titulo)}»${r.idioma ? ` · ${esc(r.idioma)}` : ''}</div>
        <div class="botones">
          ${r.descarga ? `<button class="boton-relleno" style="margin:0" data-accion="abrir-url" data-url="${esc(r.descarga)}">Descargar</button>` : ''}
          <button class="boton-borde" data-accion="abrir-url" data-url="${esc(r.pagina)}">Ver en Gutenberg</button>
        </div>
      </div>`;
  } else if (!dom || !dom.comprobado) {
    dominio = '<div class="comprobando" style="margin-bottom:12px"><span class="ruedita peq"></span>Comprobando si es de dominio público…</div>';
  }
  const fuente = (accion, titulo, detalle, icono, url = '') =>
    `<button class="fuente" data-accion="${accion}" ${url ? `data-url="${esc(url)}"` : ''}>${icono}<b>${titulo}</b><small>${detalle}</small></button>`;

  // Club
  let club = filaDato('Propuesto por', l.propuestoPor) +
    filaDato('Recogido', fmtLarga(recogida)) +
    filaDato('Reunión', fmtLarga(reunion, true)) +
    filaDato('Terminado', fmtLarga(terminado));
  if (devolucion) {
    club += filaDato('Devolver', fmtLarga(devolucion)) +
      `<div class="celda"><span class="etiqueta">Ya devuelto</span>${interruptorHTML('data-detalle="devuelto"', l.devuelto)}</div>`;
  }
  if (!recogida && !reunion && !terminado && !l.propuestoPor && !devolucion) {
    club += '<div class="celda" style="color:var(--secundario)">Sin fechas. Pulsa Editar para añadirlas.</div>';
  }
  if (reunion || (devolucion && !l.devuelto)) {
    club += `<div class="celda accion" data-accion="calendario">${ICONO.calendario.replace('<svg', '<svg style="fill:currentColor;stroke:none"')}Añadir avisos al Calendario</div>`;
  }

  $('#pantalla-detalle').innerHTML = `
    <div class="nav">
      <div class="nav-botones">
        <button class="boton-nav" data-accion="volver">${ICONO.atras}${esc(limpio(Ajustes.leer('nombreClub')) || 'Mis lecturas')}</button>
        <div class="grupo">
          <button class="boton-nav" data-accion="compartir" aria-label="Compartir">${ICONO.compartir}</button>
          <button class="boton-nav" data-accion="editar">Editar</button>
        </div>
      </div>
    </div>
    <div class="contenido">
      <div class="cabecera-libro">
        ${portadaHTML(l.portada, 110)}
        <div class="textos">
          <h2>${esc(l.titulo)}</h2>
          ${l.autor ? `<div class="a">${esc(l.autor)}</div>` : ''}
          ${estadoHTML(estado)}
          ${estrellasHTML(l.valoracion || 0, 20, 'estrella-detalle')}
        </div>
      </div>

      <div class="seccion"><div class="seccion-titulo">Sinopsis</div><div class="grupo">${sinopsis}</div></div>

      <div class="seccion">
        <div class="seccion-titulo">Leer gratis (vías legales)</div>
        <div class="grupo"><div class="celda-libre">
          ${dominio}
          <div class="fuentes">
            ${fuente('ebiblio', 'eBiblio', 'Préstamo', ICONO.edificio)}
            ${fuente('abrir-url', 'Vista previa', 'Google Books', ICONO.ojo, urlVistaPrevia(l))}
            ${fuente('abrir-url', 'Cervantes', 'Clásicos', ICONO.libroTexto, urlCervantes(l))}
            ${fuente('abrir-url', 'Gutenberg', 'Dominio público', ICONO.libros.replace('<svg', '<svg style="fill:none;stroke:currentColor"'), urlGutenberg(l))}
            ${fuente('abrir-url', 'Open Library', 'Préstamo', ICONO.globo, urlOpenLibrary(l))}
          </div>
          ${tituloCopiado ? '<div class="nota">He copiado el título: en eBiblio elige tu comunidad, entra con el carné de la biblioteca y pégalo en el buscador.</div>' : ''}
        </div></div>
        <div class="seccion-pie">eBiblio presta libros electrónicos y audiolibros con el carné de la biblioteca. Los clásicos de dominio público se pueden descargar libremente.</div>
      </div>

      <div class="seccion"><div class="seccion-titulo">Estado</div>
        <div class="grupo"><div class="celda">${segmentadoHTML(LISTA_ESTADOS.map((e) => [e, ESTADOS[e].titulo]), estado, 'estado-detalle')}</div></div>
      </div>

      ${[l.tema, l.editorial, l.anio, l.paginas, l.isbn].some((v) => v || v === 0) ? `
      <div class="seccion"><div class="seccion-titulo">Ficha</div><div class="grupo">
        ${filaDato('Tema', l.tema)}${filaDato('Editorial', l.editorial)}${filaDato('Año', l.anio)}
        ${filaDato('Páginas', l.paginas)}${filaDato('ISBN', l.isbn)}
      </div></div>` : ''}

      <div class="seccion"><div class="seccion-titulo">Club de lectura</div><div class="grupo">${club}</div></div>

      <div class="seccion"><div class="seccion-titulo">Mi comentario</div><div class="grupo">
        ${l.comentario
          ? `<div class="celda texto-libre">${esc(l.comentario)}</div>`
          : '<div class="celda" style="color:var(--secundario)">Todavía sin comentario. Pulsa Editar para escribirlo.</div>'}
      </div></div>

      ${citas.length ? `<div class="seccion"><div class="seccion-titulo">Citas favoritas</div><div class="grupo">
        ${citas.map((c) => `<div class="celda cita">“${esc(c)}”</div>`).join('')}</div></div>` : ''}

      ${l.notasReunion ? `<div class="seccion"><div class="seccion-titulo">Notas de la reunión</div><div class="grupo">
        <div class="celda texto-libre">${esc(l.notasReunion)}</div></div></div>` : ''}

      <div class="seccion"><div class="grupo"><div class="celda peligro" data-accion="borrar-libro">Borrar libro</div></div></div>
    </div>`;
}

async function cambiarLibroActual(cambios) {
  const l = libroActual();
  if (!l) return;
  const nuevo = { ...l, ...cambios };
  if (cambios.estado === 'leido' && !l.fechaTerminado) nuevo.fechaTerminado = new Date().toISOString();
  await guardarLibro(nuevo);
  pintarDetalle();
}

async function buscarSinopsisDetalle() {
  const l = libroActual();
  if (!l) return;
  sinopsisEstado[l.id] = 'buscando';
  pintarDetalle();
  const s = await Buscador.buscarSinopsis(l.titulo, l.autor, l.isbn);
  if (s) {
    delete sinopsisEstado[l.id];
    const actual = libros.find((x) => x.id === l.id);
    if (actual) await guardarLibro({ ...actual, sinopsis: s });
  } else {
    sinopsisEstado[l.id] = 'sin-resultado';
  }
  if (detalleId === l.id) pintarDetalle();
}

async function comprobarDominioPublico(titulo, autor) {
  const clave = `${titulo}|${autor}`;
  dominioCache[clave] = { comprobado: false, resultado: null };
  let resultado = null;
  try { resultado = await LecturaGratis.buscarDominioPublico(titulo, autor); } catch (e) {}
  dominioCache[clave] = { comprobado: true, resultado };
  const l = libroActual();
  if (l && `${l.titulo}|${l.autor}` === clave) pintarDetalle();
}

async function confirmarBorrado(id, desdeDetalle) {
  const l = libros.find((x) => x.id === id);
  if (!l) return;
  const pregunta = desdeDetalle
    ? `¿Borrar «${l.titulo}»?\n\nNo se puede deshacer.`
    : `¿Borrar este libro?\n\nSe borrarán también su comentario y sus notas. No se puede deshacer.`;
  if (!confirm(pregunta)) { cerrarDeslizado(); return; }
  frenteAbierto = null;
  await borrarLibro(id);
  if (desdeDetalle) volverALista(); else pintarListaCuerpo();
}

// =====================================================================
// Leer gratis (fuentes legales)
// =====================================================================
const consultaLibro = (l) => [l.titulo, l.autor].map(limpio).filter(Boolean).join(' ');
const urlEBiblio = 'https://ebiblio.es/';
const urlGutenberg = (l) => `https://www.gutenberg.org/ebooks/search/?query=${encodeURIComponent(consultaLibro(l))}`;
const urlCervantes = (l) => `https://www.google.com/search?q=site:cervantesvirtual.com+${encodeURIComponent(consultaLibro(l))}`;
const urlOpenLibrary = (l) => `https://openlibrary.org/search?q=${encodeURIComponent(consultaLibro(l))}&mode=everything`;
function urlVistaPrevia(l) {
  const isbn = soloIsbn(l.isbn);
  return isbn ? `https://books.google.es/books?vid=ISBN${isbn}`
    : `https://www.google.es/search?tbm=bks&q=${encodeURIComponent(consultaLibro(l))}`;
}

const LecturaGratis = {
  normalizar(t) {
    return plegar(t).split(/[^a-z0-9ñ]+/i).filter(Boolean).join(' ');
  },
  nombreIdioma(codigo) {
    try {
      const n = new Intl.DisplayNames(['es'], { type: 'language' }).of(codigo);
      return n ? n.charAt(0).toUpperCase() + n.slice(1) : codigo;
    } catch (e) { return codigo; }
  },
  /** Comprueba en Project Gutenberg (vía Gutendex) si el libro es de dominio público. */
  async buscarDominioPublico(titulo, autor) {
    const apellido = (limpio(autor).split(',')[0] || '').split(' ').filter(Boolean).pop() || '';
    if (!limpio(titulo)) return null;
    const terminos = [limpio(titulo), apellido].filter(Boolean).join(' ');
    const j = await pedirJson(`https://gutendex.com/books?search=${encodeURIComponent(terminos)}`);
    // El título tiene que coincidir de verdad, no basta con parecerse.
    const buscado = this.normalizar(titulo);
    const apellidoNormal = this.normalizar(apellido);
    const candidatos = (j.results || []).filter((r) => {
      const t = this.normalizar(r.title);
      const tituloCoincide = t === buscado || t.startsWith(buscado + ' ') || buscado.startsWith(t + ' ');
      const autorCoincide = !apellidoNormal || (r.authors || []).some((a) => this.normalizar(a.name).includes(apellidoNormal));
      return tituloCoincide && autorCoincide;
    });
    const elegido = candidatos.find((r) => (r.languages || []).includes('es')) || candidatos[0];
    if (!elegido) return null;
    const f = elegido.formats || {};
    return {
      titulo: elegido.title,
      autor: (elegido.authors && elegido.authors[0] && elegido.authors[0].name) || '',
      idioma: this.nombreIdioma((elegido.languages || [])[0] || ''),
      pagina: `https://www.gutenberg.org/ebooks/${elegido.id}`,
      descarga: f['application/epub+zip'] || f['text/html'] || ''
    };
  }
};

// =====================================================================
// Buscador de libros (Google Books y Open Library, sin claves)
// =====================================================================
async function pedirJson(url, ms = 12000) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { signal: ctl.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally {
    clearTimeout(t);
  }
}

const Buscador = {
  extraerAnio(t) { const m = /\d{4}/.exec(t || ''); return m ? Number(m[0]) : null; },
  quitarEtiquetas(t) { return limpio(String(t || '').replace(/<[^>]+>/g, '')); },

  async google(consulta, maximo, idioma) {
    let url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(consulta)}&maxResults=${maximo}&printType=books`;
    if (idioma) url += `&langRestrict=${idioma}`;
    let j;
    try { j = await pedirJson(url); } catch (e) { return []; }
    return (j.items || []).map((item) => {
      const v = item.volumeInfo || {};
      const ids = v.industryIdentifiers || [];
      const mini = v.imageLinks && (v.imageLinks.thumbnail || v.imageLinks.smallThumbnail);
      return {
        titulo: [v.title, v.subtitle].filter(Boolean).join('. '),
        autor: (v.authors || []).join(', '),
        editorial: v.publisher || '',
        tema: (v.categories || [])[0] || '',
        sinopsis: this.quitarEtiquetas(v.description),
        anio: this.extraerAnio(v.publishedDate),
        paginas: v.pageCount > 0 ? v.pageCount : null,
        isbn: (ids.find((i) => i.type === 'ISBN_13') || ids.find((i) => i.type === 'ISBN_10') || {}).identifier || '',
        portadaURL: mini ? mini.replace('http://', 'https://') : ''
      };
    });
  },

  async openLibrary(isbn) {
    let j;
    try { j = await pedirJson(`https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`); } catch (e) { return null; }
    const l = Object.values(j || {})[0];
    if (!l) return null;
    const portada = l.cover && (l.cover.large || l.cover.medium);
    return {
      titulo: [l.title, l.subtitle].filter(Boolean).join('. '),
      autor: (l.authors || []).map((a) => a.name).join(', '),
      editorial: ((l.publishers || [])[0] || {}).name || '',
      tema: ((l.subjects || [])[0] || {}).name || '',
      sinopsis: '',
      anio: this.extraerAnio(l.publish_date),
      paginas: l.number_of_pages || null,
      isbn: '',
      portadaURL: portada ? portada.replace('http://', 'https://') : ''
    };
  },

  async buscarIsbn(isbn) {
    const limpioIsbn = soloIsbn(isbn);
    if (!limpioIsbn) return null;
    const g = (await this.google(`isbn:${limpioIsbn}`, 1))[0];
    if (g) { if (!g.isbn) g.isbn = limpioIsbn; return g; }
    const o = await this.openLibrary(limpioIsbn);
    if (o) { o.isbn = limpioIsbn; return o; }
    return null;
  },

  async buscarTexto(texto) {
    const q = limpio(texto);
    return q ? this.google(q, 20) : [];
  },

  /** Busca una sinopsis, primero en castellano. Prueba por ISBN y luego por título y autor. */
  async buscarSinopsis(titulo, autor, isbn) {
    const i = soloIsbn(isbn);
    const consultas = [];
    if (i) consultas.push(`isbn:${i}`);
    if (limpio(titulo)) {
      let q = `intitle:${limpio(titulo)}`;
      if (limpio(autor)) q += ` inauthor:${limpio(autor)}`;
      consultas.push(q);
    }
    for (const idioma of ['es', null]) {
      for (const consulta of consultas) {
        const res = await this.google(consulta, 5, idioma);
        const s = res.map((r) => r.sinopsis).find((x) => x.length > 40);
        if (s) return s;
      }
    }
    return null;
  },

  /** Descarga la portada: primero la grande de Open Library (por ISBN), si no la de Google. */
  async descargarPortada(d) {
    const candidatas = [];
    if (d.isbn) candidatas.push(`https://covers.openlibrary.org/b/isbn/${soloIsbn(d.isbn)}-L.jpg?default=false`);
    if (d.portadaURL) candidatas.push(d.portadaURL);
    for (const url of candidatas) {
      try {
        const r = await fetch(url);
        if (!r.ok) continue;
        const blob = await r.blob();
        if (!blob.type.startsWith('image/')) continue;
        const datos = await prepararImagen(blob);
        if (datos) return datos;
      } catch (e) { /* sin permiso para copiarla: se prueba la siguiente */ }
    }
    // Último recurso: se guarda el enlace a la imagen en vez de la imagen.
    return d.portadaURL || '';
  }
};

/** Reduce la foto para que no ocupe demasiado (máx. 900 px, JPEG al 80 %). */
function prepararImagen(blob, maximo = 900) {
  return new Promise((ok) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      if (img.naturalWidth <= 20) { ok(null); return; }
      const lado = Math.max(img.naturalWidth, img.naturalHeight);
      const escala = lado > maximo ? maximo / lado : 1;
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * escala);
      c.height = Math.round(img.naturalHeight * escala);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      try { ok(c.toDataURL('image/jpeg', 0.8)); } catch (e) { ok(null); }
    };
    img.onerror = () => { URL.revokeObjectURL(url); ok(null); };
    img.src = url;
  });
}

// =====================================================================
// Editor (nuevo / editar). Trabaja sobre un borrador: "Cancelar" no deja cambios a medias.
// =====================================================================
let b = null;          // borrador
let editandoId = null; // null = libro nuevo

function borradorDe(l) {
  const hoy = new Date();
  if (!l) {
    const reunion = Ajustes.fechaReunionPropuesta(hoy);
    return {
      titulo: '', autor: '', tema: '', editorial: '', anio: '', paginas: '', isbn: '', sinopsis: '', portada: '',
      estado: 'leyendo', propuestoPor: '',
      tieneRecogida: true, fechaRecogida: hoy, tieneReunion: true, fechaReunion: reunion,
      tieneDevolucion: false, fechaDevolucion: new Date(reunion), tieneTerminado: false, fechaTerminado: hoy,
      devuelto: false, valoracion: 0, comentario: '', citas: '', notasReunion: ''
    };
  }
  const recogida = aFecha(l.fechaRecogida);
  const reunion = aFecha(l.fechaReunion);
  const devolucion = aFecha(l.fechaDevolucion);
  const terminado = aFecha(l.fechaTerminado);
  const reunionBase = reunion || Ajustes.fechaReunionPropuesta(recogida || hoy);
  return {
    titulo: l.titulo || '', autor: l.autor || '', tema: l.tema || '', editorial: l.editorial || '',
    anio: l.anio == null ? '' : String(l.anio), paginas: l.paginas == null ? '' : String(l.paginas),
    isbn: l.isbn || '', sinopsis: l.sinopsis || '', portada: l.portada || '',
    estado: estadoDe(l), propuestoPor: l.propuestoPor || '',
    tieneRecogida: !!recogida, fechaRecogida: recogida || hoy,
    tieneReunion: !!reunion, fechaReunion: reunionBase,
    tieneDevolucion: !!devolucion, fechaDevolucion: devolucion || new Date(reunionBase),
    tieneTerminado: !!terminado, fechaTerminado: terminado || hoy,
    devuelto: !!l.devuelto, valoracion: l.valoracion || 0,
    comentario: l.comentario || '', citas: l.citas || '', notasReunion: l.notasReunion || ''
  };
}

function abrirEditor(id) {
  editandoId = id;
  b = borradorDe(id ? libros.find((l) => l.id === id) : null);
  pintarEditor();
  abrirHoja('hoja-editar');
  $('#hoja-editar .cuerpo').scrollTop = 0;
}

function campoTexto(campo, placeholder, extra = '') {
  return `<div class="celda"><input data-campo="${campo}" value="${esc(b[campo])}" placeholder="${placeholder}" ${extra}></div>`;
}
function campoArea(campo, placeholder, filas) {
  return `<div class="celda"><textarea data-campo="${campo}" placeholder="${placeholder}" rows="${filas}">${esc(b[campo])}</textarea></div>`;
}
function fechaOpcional(titulo, clave, conHora) {
  const activa = b['tiene' + clave];
  const fecha = b['fecha' + clave];
  return `
    <div class="celda"><span class="etiqueta">${titulo}</span>${interruptorHTML(`data-toggle="tiene${clave}"`, activa)}</div>
    ${activa ? `<div class="celda"><span class="etiqueta">${conHora ? 'Día y hora' : 'Día'}</span>
      <input type="${conHora ? 'datetime-local' : 'date'}" data-fecha="fecha${clave}" data-hora="${conHora ? 1 : 0}"
        value="${conHora ? valorFechaHora(fecha) : valorFecha(fecha)}"></div>` : ''}`;
}

function pintarEditor() {
  const hoja = $('#hoja-editar');
  const scroll = hoja.querySelector('.cuerpo') ? hoja.querySelector('.cuerpo').scrollTop : 0;
  const isbnBuscable = soloIsbn(b.isbn).replace(/X/g, '').length >= 10 || soloIsbn(b.isbn).length >= 10;
  hoja.innerHTML = `
    <div class="nav"><div class="nav-botones">
      <button class="boton-nav" data-accion="ed-cancelar">Cancelar</button>
      <div class="titulo-linea">${editandoId ? 'Editar libro' : 'Nuevo libro'}</div>
      <button class="boton-nav fuerte" data-accion="ed-guardar" id="ed-guardar" ${limpio(b.titulo) ? '' : 'disabled'}>Guardar</button>
    </div></div>
    <div class="cuerpo"><div class="contenido">

      <div class="seccion"><div class="seccion-titulo">Portada</div><div class="grupo"><div class="celda">
        <div class="editor-portada">
          ${portadaHTML(b.portada, 80)}
          <div class="botones">
            <button data-accion="ed-foto">${ICONO.foto}Elegir foto</button>
            <button data-accion="ed-camara">${ICONO.camara}Hacer foto</button>
            ${b.portada ? `<button class="rojo" data-accion="ed-quitar-portada">${ICONO.papelera}Quitar portada</button>` : ''}
          </div>
        </div>
      </div></div></div>

      <div class="seccion"><div class="seccion-titulo">Rellenar automáticamente</div><div class="grupo">
        <div class="celda accion" data-accion="ed-escanear">${ICONO.codigo}Escanear código de barras</div>
        <div class="celda accion" data-accion="ed-buscar-titulo">${ICONO.buscar}Buscar por título o autor</div>
      </div>
      <div class="seccion-pie">Busca la ficha y la portada en internet. Luego puedes corregir lo que quieras.</div></div>

      <div class="seccion"><div class="seccion-titulo">Ficha del libro</div><div class="grupo">
        <div class="celda"><input class="titulo-campo" data-campo="titulo" value="${esc(b.titulo)}" placeholder="Título" autocapitalize="sentences"></div>
        ${campoTexto('autor', 'Autor', 'autocapitalize="words"')}
        ${campoTexto('tema', 'Tema o género', 'autocapitalize="sentences"')}
        ${campoTexto('editorial', 'Editorial', 'autocapitalize="words"')}
        <div class="celda dos-columnas">
          <input data-campo="anio" value="${esc(b.anio)}" placeholder="Año" inputmode="numeric">
          <span class="divisor"></span>
          <input data-campo="paginas" value="${esc(b.paginas)}" placeholder="Páginas" inputmode="numeric">
        </div>
        <div class="celda">
          <input data-campo="isbn" value="${esc(b.isbn)}" placeholder="ISBN" inputmode="text" autocapitalize="characters">
          <button class="boton-redondo ${isbnBuscable ? '' : 'oculta'}" id="ed-isbn-buscar" data-accion="ed-buscar-isbn" aria-label="Buscar este ISBN">${ICONO.bajar}</button>
        </div>
      </div></div>

      <div class="seccion"><div class="seccion-titulo">Club de lectura</div><div class="grupo">
        <div class="celda">${segmentadoHTML(LISTA_ESTADOS.map((e) => [e, ESTADOS[e].titulo]), b.estado, 'ed-estado')}</div>
        ${campoTexto('propuestoPor', 'Propuesto por', 'autocapitalize="words"')}
        ${fechaOpcional('Fecha de recogida', 'Recogida', false)}
        ${fechaOpcional('Reunión del club', 'Reunion', true)}
        ${fechaOpcional('Devolver a la biblioteca', 'Devolucion', false)}
        ${b.tieneDevolucion ? `<div class="celda"><span class="etiqueta">Ya devuelto</span>${interruptorHTML('data-toggle="devuelto"', b.devuelto)}</div>` : ''}
        ${fechaOpcional('Terminado de leer', 'Terminado', false)}
      </div></div>

      <div class="seccion"><div class="seccion-titulo">Mi opinión</div><div class="grupo">
        <div class="celda"><span class="etiqueta">Valoración</span>${estrellasHTML(b.valoracion, 24, 'ed-estrella')}</div>
        ${campoArea('comentario', 'Mi comentario sobre el libro', 3)}
      </div></div>

      <div class="seccion"><div class="seccion-titulo">Citas y frases favoritas</div><div class="grupo">${campoArea('citas', 'Una cita por línea', 2)}</div></div>
      <div class="seccion"><div class="seccion-titulo">Notas de la reunión</div><div class="grupo">${campoArea('notasReunion', 'Qué se comentó en la reunión', 3)}</div></div>
      <div class="seccion"><div class="seccion-titulo">Sinopsis</div><div class="grupo">${campoArea('sinopsis', 'De qué trata', 3)}</div></div>
    </div></div>`;
  hoja.querySelector('.cuerpo').scrollTop = scroll;
  hoja.querySelectorAll('textarea').forEach(autoAltura);
}

function autoAltura(t) {
  t.style.height = 'auto';
  t.style.height = Math.min(t.scrollHeight, 320) + 'px';
}

function editorEntrada(e) {
  const t = e.target;
  if (t.dataset.campo) {
    b[t.dataset.campo] = t.value;
    if (t.dataset.campo === 'titulo') $('#ed-guardar').disabled = !limpio(t.value);
    if (t.dataset.campo === 'isbn') $('#ed-isbn-buscar').classList.toggle('oculta', soloIsbn(t.value).length < 10);
    if (t.tagName === 'TEXTAREA') autoAltura(t);
  }
}

function editorCambio(e) {
  const t = e.target;
  if (t.dataset.toggle) {
    b[t.dataset.toggle] = t.checked;
    pintarEditor();
  } else if (t.dataset.fecha) {
    const clave = t.dataset.fecha;
    b[clave] = t.dataset.hora === '1' ? deValorFechaHora(t.value, b[clave]) : deValorFecha(t.value, b[clave]);
    // En libros nuevos, la reunión se propone sola a partir de la recogida.
    if (clave === 'fechaRecogida' && !editandoId) {
      b.fechaReunion = Ajustes.fechaReunionPropuesta(b.fechaRecogida);
      b.fechaDevolucion = new Date(b.fechaReunion);
      pintarEditor();
    }
  }
}

async function guardarEditor() {
  if (!limpio(b.titulo)) return;
  const base = editandoId ? libros.find((l) => l.id === editandoId) : libroVacio();
  const entero = (v) => { const n = parseInt(limpio(v), 10); return isNaN(n) ? null : n; };
  const libro = {
    ...base,
    titulo: limpio(b.titulo), autor: limpio(b.autor), tema: limpio(b.tema), editorial: limpio(b.editorial),
    anio: entero(b.anio), paginas: entero(b.paginas), isbn: limpio(b.isbn), sinopsis: limpio(b.sinopsis),
    portada: b.portada || '', estado: b.estado, propuestoPor: limpio(b.propuestoPor),
    fechaRecogida: b.tieneRecogida ? b.fechaRecogida.toISOString() : null,
    fechaReunion: b.tieneReunion ? b.fechaReunion.toISOString() : null,
    fechaDevolucion: b.tieneDevolucion ? b.fechaDevolucion.toISOString() : null,
    fechaTerminado: b.tieneTerminado ? b.fechaTerminado.toISOString() : null,
    devuelto: b.devuelto, valoracion: b.valoracion,
    comentario: limpio(b.comentario), citas: limpio(b.citas), notasReunion: limpio(b.notasReunion)
  };
  await guardarLibro(libro);
  const eraNuevo = !editandoId;
  cerrarHoja('hoja-editar');
  if (detalleId) pintarDetalle(); else pintarListaCuerpo();
  if (eraNuevo && libro.fechaReunion) {
    avisar('Guardado. Desde la ficha puedes añadir los avisos al Calendario.', 3500);
  }
}

async function rellenarCon(d) {
  cargando(true);
  if (d.titulo) b.titulo = d.titulo;
  if (d.autor) b.autor = d.autor;
  if (d.tema) b.tema = d.tema;
  if (d.editorial) b.editorial = d.editorial;
  if (d.sinopsis) b.sinopsis = d.sinopsis;
  if (d.isbn) b.isbn = d.isbn;
  if (d.anio) b.anio = String(d.anio);
  if (d.paginas) b.paginas = String(d.paginas);
  if (!b.portada) {
    const p = await Buscador.descargarPortada(d);
    if (p) b.portada = p;
  }
  cargando(false);
  pintarEditor();
}

async function buscarIsbnEditor(isbn) {
  b.isbn = isbn;
  cargando(true);
  const d = await Buscador.buscarIsbn(isbn);
  if (d) {
    await rellenarCon(d);
  } else {
    cargando(false);
    pintarEditor();
    alert('No he encontrado ese ISBN en internet. Puedes buscarlo por título o rellenar los datos a mano.');
  }
}

async function fotoElegida(e) {
  const f = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!f) return;
  const datos = await prepararImagen(f);
  if (datos) { b.portada = datos; pintarEditor(); } else { avisar('No se pudo leer esa foto'); }
}

// =====================================================================
// Hojas modales
// =====================================================================
function abrirHoja(id) {
  $('#velo').classList.add('visible');
  $('#' + id).classList.add('visible');
  document.body.style.overflow = 'hidden';
}
function cerrarHoja(id) {
  $('#' + id).classList.remove('visible');
  if (!document.querySelector('.hoja.visible')) {
    $('#velo').classList.remove('visible');
    document.body.style.overflow = '';
  }
}

// =====================================================================
// Escáner del código de barras (ISBN), con opción de escribirlo a mano
// =====================================================================
const URL_LECTOR = 'https://cdn.jsdelivr.net/npm/html5-qrcode@2.3.8/html5-qrcode.min.js';
let lector = null;
let promesaLibreria = null;
let isbnEncontrado = false;

function cargarLibreriaLector() {
  if (window.Html5Qrcode) return Promise.resolve();
  if (promesaLibreria) return promesaLibreria;
  promesaLibreria = new Promise((ok, mal) => {
    const s = document.createElement('script');
    s.src = URL_LECTOR;
    s.onload = () => (window.Html5Qrcode ? ok() : mal(new Error('librería')));
    s.onerror = () => { promesaLibreria = null; s.remove(); mal(new Error('descarga')); };
    document.head.appendChild(s);
  });
  return promesaLibreria;
}

function abrirEscaner() {
  isbnEncontrado = false;
  $('#hoja-escaner').innerHTML = `
    <div class="nav"><div class="nav-botones">
      <button class="boton-nav" data-accion="esc-cancelar">Cancelar</button>
      <div class="titulo-linea">Escanear ISBN</div>
      <span style="width:70px"></span>
    </div></div>
    <div class="cuerpo">
      <div class="camara">
        <div id="lector"></div>
        <div class="sin-camara" id="sin-camara"><span class="ruedita"></span></div>
        <div class="pista oculta" id="pista-camara">Apunta al código de barras de la contraportada</div>
      </div>
      <div class="isbn-manual">
        <input id="isbn-manual" placeholder="O escribe el ISBN" inputmode="text" autocapitalize="characters">
        <button class="boton-relleno" style="margin:0" id="esc-buscar" data-accion="esc-buscar" disabled>Buscar</button>
      </div>
    </div>`;
  $('#isbn-manual').addEventListener('input', (e) => { $('#esc-buscar').disabled = soloIsbn(e.target.value).length < 10; });
  $('#isbn-manual').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && soloIsbn(e.target.value).length >= 10) { e.preventDefault(); isbnElegido(soloIsbn(e.target.value)); }
  });
  abrirHoja('hoja-escaner');
  arrancarCamara();
}

function sinCamara() {
  const s = $('#sin-camara');
  if (!s) return;
  s.innerHTML = `<svg viewBox="0 0 24 24" style="width:44px;height:44px;fill:none;stroke:#bbb;stroke-width:1.6"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 011 1v11a1 1 0 01-1 1H4a1 1 0 01-1-1V8a1 1 0 011-1zM3 3l18 18"/></svg>
    <b style="color:#fff">Cámara no disponible</b><span>Revisa el permiso de cámara en Ajustes o escribe el ISBN aquí debajo.</span>`;
  s.classList.remove('oculta');
}

async function arrancarCamara() {
  try {
    await cargarLibreriaLector();
  } catch (e) {
    sinCamara();
    return;
  }
  if (!$('#hoja-escaner').classList.contains('visible')) return;
  try {
    lector = new window.Html5Qrcode('lector', { formatsToSupport: [window.Html5QrcodeSupportedFormats.EAN_13], verbose: false });
    await lector.start(
      { facingMode: 'environment' },
      { fps: 10, qrbox: (w, h) => ({ width: Math.floor(w * 0.85), height: Math.floor(Math.min(h * 0.45, w * 0.45)) }) },
      (texto) => {
        const cifras = String(texto).replace(/\D/g, '');
        // Los ISBN en código de barras son EAN-13 que empiezan por 978 o 979.
        if (isbnEncontrado || cifras.length !== 13 || !/^97[89]/.test(cifras)) return;
        isbnEncontrado = true;
        if (navigator.vibrate) navigator.vibrate(60);
        isbnElegido(cifras);
      },
      () => {}
    );
    $('#sin-camara').classList.add('oculta');
    $('#pista-camara').classList.remove('oculta');
  } catch (e) {
    lector = null;
    sinCamara();
  }
}

async function pararCamara() {
  const l = lector;
  lector = null;
  if (!l) return;
  try { if (l.isScanning) await l.stop(); } catch (e) {}
  try { l.clear(); } catch (e) {}
}

async function cerrarEscaner() {
  cerrarHoja('hoja-escaner');
  await pararCamara();
}

async function isbnElegido(isbn) {
  await cerrarEscaner();
  buscarIsbnEditor(isbn);
}

// =====================================================================
// Buscar por título o autor
// =====================================================================
let resultadosBusqueda = [];

function abrirBuscarTitulo() {
  resultadosBusqueda = [];
  const inicial = [b.titulo, b.autor].map(limpio).filter(Boolean).join(' ');
  $('#hoja-buscar').innerHTML = `
    <div class="nav"><div class="nav-botones">
      <button class="boton-nav" data-accion="bt-cancelar">Cancelar</button>
      <div class="titulo-linea">Buscar libro</div>
      <span style="width:70px"></span>
    </div>
    <div class="buscador" style="margin:8px 0 0">${ICONO.lupa}
      <input id="bt-texto" type="search" enterkeyhint="search" placeholder="Título y autor" value="${esc(inicial)}" autocomplete="off">
    </div></div>
    <div class="cuerpo"><div class="contenido" id="bt-resultados"></div></div>`;
  $('#bt-texto').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); buscarTitulo(e.target.value); }
  });
  abrirHoja('hoja-buscar');
  if (inicial) buscarTitulo(inicial);
  else pintarResultados('inicio');
}

async function buscarTitulo(texto) {
  pintarResultados('buscando');
  resultadosBusqueda = await Buscador.buscarTexto(texto);
  pintarResultados(resultadosBusqueda.length ? 'lista' : 'vacio', texto);
}

function pintarResultados(estado, texto = '') {
  const c = $('#bt-resultados');
  if (!c) return;
  if (estado === 'inicio') {
    c.innerHTML = `<div class="vacio">${ICONO.lupa}<h3>Busca el libro</h3><div>Escribe el título y, si quieres, el autor.</div></div>`;
  } else if (estado === 'buscando') {
    c.innerHTML = '<div class="vacio"><span class="ruedita"></span><div style="margin-top:10px">Buscando…</div></div>';
  } else if (estado === 'vacio') {
    c.innerHTML = `<div class="vacio">${ICONO.lupa}<h3>Sin resultados para «${esc(texto)}»</h3><div>Comprueba la ortografía o prueba otra búsqueda.</div></div>`;
  } else {
    c.innerHTML = '<div class="seccion"><div class="grupo">' + resultadosBusqueda.map((d, i) => {
      const extra = [d.editorial, d.anio || ''].filter(Boolean).join(' · ');
      return `<div class="celda pulsable" data-accion="bt-elegir" data-i="${i}"><div class="resultado">
        <div class="miniatura">${d.portadaURL ? `<img src="${esc(d.portadaURL)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</div>
        <div><b>${esc(d.titulo)}</b>${d.autor ? `<small>${esc(d.autor)}</small>` : ''}${extra ? `<small style="font-size:12px">${esc(extra)}</small>` : ''}</div>
      </div></div>`;
    }).join('') + '</div></div>';
  }
}

// =====================================================================
// Avisos en el Calendario del iPhone
// (una app web no puede programar avisos locales; el Calendario sí los da)
// =====================================================================
function utcIcs(d) {
  return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}
function textoIcs(t) {
  return String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}
function momentoDiaAntes(fecha) {
  const m = Ajustes.leer('minutosAvisoDiaAntes');
  const d = new Date(fecha);
  d.setDate(d.getDate() - 1);
  d.setHours(Math.floor(m / 60), m % 60, 0, 0);
  return d;
}

function crearIcs(l) {
  const titulo = l.titulo ? `«${l.titulo}»` : 'el libro';
  const ahora = utcIcs(new Date());
  const lineas = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Tertulia//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  const alarma = (cuando, texto) => {
    if (cuando <= new Date()) return;
    lineas.push('BEGIN:VALARM', `TRIGGER;VALUE=DATE-TIME:${utcIcs(cuando)}`, 'ACTION:DISPLAY', `DESCRIPTION:${textoIcs(texto)}`, 'END:VALARM');
  };

  const reunion = aFecha(l.fechaReunion);
  if (reunion) {
    const fin = new Date(reunion.getTime() + 2 * 3600000);
    lineas.push('BEGIN:VEVENT', `UID:${l.id}-reunion@tertulia`, `DTSTAMP:${ahora}`,
      `DTSTART:${utcIcs(reunion)}`, `DTEND:${utcIcs(fin)}`,
      `SUMMARY:${textoIcs('Club de lectura: ' + titulo)}`,
      `DESCRIPTION:${textoIcs(`Reunión para comentar ${titulo}${l.autor ? ', de ' + l.autor : ''}.`)}`);
    if (Ajustes.leer('avisoDiaAntes')) alarma(momentoDiaAntes(reunion), `Mañana hay club de lectura 📚 Reunión para comentar ${titulo} a las ${fmtHora(reunion)}.`);
    if (Ajustes.leer('avisoMismoDia')) alarma(new Date(reunion.getTime() - 2 * 3600000), `Hoy hay club de lectura ☕️ A las ${fmtHora(reunion)} se comenta ${titulo}.`);
    lineas.push('END:VEVENT');
  }

  const devolucion = aFecha(l.fechaDevolucion);
  if (devolucion && !l.devuelto && Ajustes.leer('avisoDevolucion')) {
    const dia = new Date(devolucion); dia.setHours(0, 0, 0, 0);
    const siguiente = new Date(dia); siguiente.setDate(siguiente.getDate() + 1);
    lineas.push('BEGIN:VEVENT', `UID:${l.id}-devolucion@tertulia`, `DTSTAMP:${ahora}`,
      `DTSTART;VALUE=DATE:${valorFecha(dia).replace(/-/g, '')}`, `DTEND;VALUE=DATE:${valorFecha(siguiente).replace(/-/g, '')}`,
      `SUMMARY:${textoIcs('Devolver ' + titulo + ' a la biblioteca')}`, 'TRANSP:TRANSPARENT');
    alarma(momentoDiaAntes(devolucion), `Devolver libro a la biblioteca. Mañana hay que devolver ${titulo}.`);
    lineas.push('END:VEVENT');
  }
  lineas.push('END:VCALENDAR');
  return lineas.join('\r\n');
}

function anadirAlCalendario(l) {
  const ics = crearIcs(l);
  if (!/BEGIN:VEVENT/.test(ics)) {
    avisar('No hay nada que añadir: revisa las fechas y los avisos en Ajustes');
    return;
  }
  // iPhone abre el archivo .ics con la ventana de «Añadir al calendario».
  const a = document.createElement('a');
  a.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
  a.download = `Tertulia-${(l.titulo || 'reunion').replace(/[^\p{L}\p{N} _-]/gu, '').slice(0, 40)}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

// =====================================================================
// Estadísticas
// =====================================================================
function pintarEstadisticas() {
  const p = $('#pantalla-estadisticas');
  const leidos = libros.filter((l) => estadoDe(l) === 'leido');
  const cab = '<div class="nav"><div class="nav-botones"></div><div class="titulo-grande">Estadísticas</div></div>';
  if (!leidos.length) {
    p.innerHTML = cab + `<div class="vacio">${ICONO.estrella.replace('<svg', '<svg style="fill:none;stroke:currentColor;stroke-width:1.5"')}
      <h3>Sin lecturas terminadas</h3><div>Cuando marques libros como leídos verás aquí sus estadísticas.</div></div>`;
    return;
  }
  const anioActual = new Date().getFullYear();
  const esteAnio = leidos.filter((l) => fechaLectura(l).getFullYear() === anioActual);
  const paginas = leidos.reduce((s, l) => s + (Number(l.paginas) || 0), 0);
  const valorados = leidos.filter((l) => l.valoracion > 0);
  const media = valorados.length
    ? (valorados.reduce((s, l) => s + l.valoracion, 0) / valorados.length).toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' ★'
    : '—';

  const meses = Array.from({ length: 12 }, (_, i) => ({
    etiqueta: new Date(2000, i, 1).toLocaleDateString('es-ES', { month: 'short' }).replace('.', ''),
    total: esteAnio.filter((l) => fechaLectura(l).getMonth() === i).length
  }));
  const porAnioMapa = {};
  leidos.forEach((l) => { const a = fechaLectura(l).getFullYear(); porAnioMapa[a] = (porAnioMapa[a] || 0) + 1; });
  const porAnio = Object.keys(porAnioMapa).sort().map((a) => ({ etiqueta: a, total: porAnioMapa[a] }));

  const ranking = (clave) => {
    const m = {};
    leidos.map((l) => limpio(l[clave])).filter(Boolean).forEach((v) => { m[v] = (m[v] || 0) + 1; });
    return Object.entries(m).sort((a, b) => b[1] - a[1] || comparar(a[0], b[0])).slice(0, 5);
  };
  const autores = ranking('autor');
  const temas = ranking('tema');
  const favoritos = leidos.filter((l) => l.valoracion >= 4)
    .sort((a, b) => b.valoracion - a.valoracion || fechaLectura(b) - fechaLectura(a)).slice(0, 5);

  const grafica = (datos, conNumero) => {
    const max = Math.max(1, ...datos.map((d) => d.total));
    return `<div class="grafica">${datos.map((d) => `
      <div class="col">${conNumero ? `<span class="num">${d.total}</span>` : ''}
        <div class="barra" style="height:${(d.total / max) * 100}%"></div>
        <span class="eje">${esc(d.etiqueta)}</span></div>`).join('')}</div>`;
  };
  const listaRanking = (datos) => `<div class="ranking">${datos.map(([n, t]) =>
    `<div><span>${esc(n)}</span><span>${t === 1 ? '1 libro' : t + ' libros'}</span></div>`).join('')}</div>`;
  const tarjeta = (titulo, valor, icono) => `<div class="tarjeta">${icono}<span class="num">${esc(valor)}</span><small>${titulo}</small></div>`;

  p.innerHTML = cab + `<div class="contenido">
    <div class="tarjetas">
      ${tarjeta('Libros leídos', leidos.length, ICONO.libros.replace('<svg', '<svg style="fill:none;stroke:var(--acento)"'))}
      ${tarjeta('Este año', esteAnio.length, ICONO.calendario.replace('<svg', '<svg style="fill:var(--acento);stroke:none"'))}
      ${tarjeta('Páginas leídas', paginas.toLocaleString('es-ES'), ICONO.documento)}
      ${tarjeta('Valoración media', media, ICONO.estrella)}
    </div>
    <div class="bloque"><h3>Libros leídos en ${anioActual}</h3>${grafica(meses, false)}</div>
    ${porAnio.length > 1 ? `<div class="bloque"><h3>Libros por año</h3>${grafica(porAnio, true)}</div>` : ''}
    ${autores.length ? `<div class="bloque"><h3>Autores más leídos</h3>${listaRanking(autores)}</div>` : ''}
    ${temas.length ? `<div class="bloque"><h3>Temas más leídos</h3>${listaRanking(temas)}</div>` : ''}
    ${favoritos.length ? `<div class="bloque"><h3>Sus favoritos</h3><div class="ranking">${favoritos.map((l) => `
      <div class="favorito"><div><b>${esc(l.titulo)}</b>${l.autor ? `<small>${esc(l.autor)}</small>` : ''}</div>
      ${estrellasHTML(l.valoracion, 11)}</div>`).join('')}</div></div>` : ''}
  </div>`;
}

// =====================================================================
// Ajustes
// =====================================================================
const VERSION = '2.0 (web)';

function pintarAjustes() {
  const instalada = window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
  $('#pantalla-ajustes').innerHTML = `
    <div class="nav"><div class="nav-botones"></div><div class="titulo-grande">Ajustes</div></div>
    <div class="contenido">
      ${instalada ? '' : `<div class="seccion"><div class="grupo"><div class="celda-libre" style="font-size:15px">
        Para tenerla como una app: pulsa <b>Compartir</b> (el cuadrado con la flecha) y luego <b>Añadir a pantalla de inicio</b>.
        Ábrela siempre desde ese icono.</div></div></div>`}

      <div class="seccion"><div class="seccion-titulo">Club de lectura</div><div class="grupo">
        <div class="celda"><input data-ajuste="nombreClub" value="${esc(Ajustes.leer('nombreClub'))}" placeholder="Nombre del club (opcional)" autocapitalize="sentences"></div>
        <div class="celda"><span class="etiqueta" id="aj-dias">Reunión a los ${Ajustes.leer('diasHastaReunion')} días de recogerlo</span>
          <div class="stepper"><button data-accion="aj-menos">−</button><button data-accion="aj-mas">+</button></div></div>
        <div class="celda"><span class="etiqueta">Hora habitual de la reunión</span>
          <input type="time" data-ajuste-hora="minutosReunion" value="${minutosATexto(Ajustes.leer('minutosReunion'))}"></div>
      </div>
      <div class="seccion-pie">Al añadir un libro, la fecha de la reunión se propone sola con estos datos.</div></div>

      <div class="seccion"><div class="seccion-titulo">Avisos de la reunión</div><div class="grupo">
        <div class="celda"><span class="etiqueta">El día antes</span>${interruptorHTML('data-ajuste-si="avisoDiaAntes"', Ajustes.leer('avisoDiaAntes'))}</div>
        ${Ajustes.leer('avisoDiaAntes') ? `<div class="celda"><span class="etiqueta">Hora del aviso</span>
          <input type="time" data-ajuste-hora="minutosAvisoDiaAntes" value="${minutosATexto(Ajustes.leer('minutosAvisoDiaAntes'))}"></div>` : ''}
        <div class="celda"><span class="etiqueta">El mismo día, 2 horas antes</span>${interruptorHTML('data-ajuste-si="avisoMismoDia"', Ajustes.leer('avisoMismoDia'))}</div>
        <div class="celda"><span class="etiqueta">Recordar la devolución</span>${interruptorHTML('data-ajuste-si="avisoDevolucion"', Ajustes.leer('avisoDevolucion'))}</div>
      </div>
      <div class="seccion-pie">Los avisos los da el Calendario del iPhone: en la ficha de cada libro, pulsa «Añadir avisos al Calendario».</div></div>

      <div class="seccion"><div class="seccion-titulo">Copia de seguridad</div><div class="grupo">
        <div class="celda accion" data-accion="aj-exportar" ${libros.length ? '' : 'style="opacity:.4;pointer-events:none"'}>${ICONO.subir.replace('<svg', '<svg style="fill:none;stroke:currentColor;stroke-width:1.8"')}Guardar copia de seguridad</div>
        <div class="celda accion" data-accion="aj-importar">${ICONO.recuperar.replace('<svg', '<svg style="fill:none;stroke:currentColor;stroke-width:1.8"')}Recuperar copia de seguridad</div>
      </div>
      <div class="seccion-pie">Los libros se guardan solo en este iPhone. Haz una copia de vez en cuando y guárdala en iCloud Drive. Al recuperarla, solo se añaden los libros que falten. Sirve también la copia hecha con la Tertulia anterior.</div></div>

      <div class="seccion"><div class="seccion-titulo">Acerca de</div><div class="grupo">
        ${filaDato('Libros guardados', String(libros.length))}
        ${filaDato('Versión', VERSION)}
      </div></div>
    </div>`;
}

function ajustesEntrada(e) {
  const t = e.target;
  if (t.dataset.ajuste === 'nombreClub') Ajustes.poner('nombreClub', t.value);
}
function ajustesCambio(e) {
  const t = e.target;
  if (t.dataset.ajusteSi) {
    Ajustes.poner(t.dataset.ajusteSi, t.checked);
    pintarAjustes();
  } else if (t.dataset.ajusteHora && t.value) {
    Ajustes.poner(t.dataset.ajusteHora, textoAMinutos(t.value));
  }
}
function cambiarDias(delta) {
  const d = Math.max(1, Math.min(60, Ajustes.leer('diasHastaReunion') + delta));
  Ajustes.poner('diasHastaReunion', d);
  $('#aj-dias').textContent = `Reunión a los ${d} días de recogerlo`;
}

// =====================================================================
// Copia de seguridad — mismo formato JSON que la app de Xcode
// =====================================================================
const isoSinMilisegundos = (v) => { const d = aFecha(v); return d ? d.toISOString().replace(/\.\d{3}Z$/, 'Z') : undefined; };

function libroACopia(l) {
  const c = {
    autor: l.autor || '', citas: l.citas || '', comentario: l.comentario || '', devuelto: !!l.devuelto,
    editorial: l.editorial || '', estado: estadoDe(l), fechaAlta: isoSinMilisegundos(l.fechaAlta) || isoSinMilisegundos(new Date()),
    id: l.id, isbn: l.isbn || '', notasReunion: l.notasReunion || '', propuestoPor: l.propuestoPor || '',
    sinopsis: l.sinopsis || '', titulo: l.titulo || '', valoracion: l.valoracion || 0
  };
  if (l.anio != null) c.anio = l.anio;
  if (l.paginas != null) c.paginas = l.paginas;
  for (const k of ['fechaRecogida', 'fechaReunion', 'fechaDevolucion', 'fechaTerminado']) {
    const v = isoSinMilisegundos(l[k]);
    if (v) c[k] = v;
  }
  if (l.portada && l.portada.startsWith('data:')) c.portada = l.portada.split(',')[1];
  else if (l.portada) c.portadaURL = l.portada;
  return Object.fromEntries(Object.keys(c).sort().map((k) => [k, c[k]]));
}

function copiaALibro(c) {
  const l = libroVacio();
  l.id = String(c.id || nuevoId()).toUpperCase();
  for (const k of ['titulo', 'autor', 'tema', 'editorial', 'isbn', 'sinopsis', 'propuestoPor', 'comentario', 'citas', 'notasReunion']) {
    l[k] = typeof c[k] === 'string' ? c[k] : '';
  }
  l.anio = Number.isInteger(c.anio) ? c.anio : null;
  l.paginas = Number.isInteger(c.paginas) ? c.paginas : null;
  l.estado = ESTADOS[c.estado] ? c.estado : 'pendiente';
  l.devuelto = !!c.devuelto;
  l.valoracion = Math.max(0, Math.min(5, parseInt(c.valoracion, 10) || 0));
  for (const k of ['fechaRecogida', 'fechaReunion', 'fechaDevolucion', 'fechaTerminado']) {
    const d = aFecha(c[k]);
    l[k] = d ? d.toISOString() : null;
  }
  l.fechaAlta = (aFecha(c.fechaAlta) || new Date()).toISOString();
  if (typeof c.portada === 'string' && c.portada) {
    l.portada = c.portada.startsWith('data:') ? c.portada
      : `data:image/${c.portada.startsWith('iVBOR') ? 'png' : 'jpeg'};base64,${c.portada}`;
  } else if (typeof c.portadaURL === 'string' && /^https:\/\//.test(c.portadaURL)) {
    l.portada = c.portadaURL;
  }
  return l;
}

async function exportarCopia() {
  if (!libros.length) return;
  const copia = { fecha: isoSinMilisegundos(new Date()), libros: libros.map(libroACopia), version: 1 };
  const nombre = `Tertulia-copia-${valorFecha(new Date())}.json`;
  const fichero = new File([JSON.stringify(copia, null, 2)], nombre, { type: 'application/json' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [fichero] })) {
      await navigator.share({ files: [fichero] });
      return;
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
  }
  const url = URL.createObjectURL(fichero);
  const a = document.createElement('a');
  a.href = url;
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}

async function importarCopia(e) {
  const f = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!f) return;
  try {
    const datos = JSON.parse(await f.text());
    const lista = Array.isArray(datos) ? datos : datos.libros;
    if (!Array.isArray(lista)) throw new Error('formato');
    const existentes = new Set(libros.map((l) => l.id.toUpperCase()));
    const nuevos = lista.filter((c) => c && limpio(c.titulo) && !existentes.has(String(c.id || '').toUpperCase())).map(copiaALibro);
    if (nuevos.length) {
      await BD.guardarVarios(nuevos);
      libros.push(...nuevos);
    }
    alert(nuevos.length === 0 ? 'No había libros nuevos en la copia.' : `Recuperados ${nuevos.length} libros.`);
    pintarAjustes();
  } catch (err) {
    alert('No se pudo leer la copia: el archivo no es una copia de Tertulia.');
  }
}

// =====================================================================
// Acciones (un único gestor de pulsaciones)
// =====================================================================
async function compartirLibro(l) {
  const texto = resumenParaCompartir(l);
  try {
    if (navigator.share) { await navigator.share({ text: texto }); return; }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
  }
  try { await navigator.clipboard.writeText(texto); avisar('Copiado para pegarlo donde quieras'); } catch (e) {}
}

document.addEventListener('click', async (e) => {
  const pestana = e.target.closest('[data-pestana]');
  if (pestana) { irAPestana(pestana.dataset.pestana); return; }

  const menu = $('#menu-orden');
  if (menu.classList.contains('visible') && !e.target.closest('#menu-orden')) {
    cerrarMenuOrden();
    if (!e.target.closest('[data-accion="menu-orden"]')) return;
  }

  const el = e.target.closest('[data-accion]');
  if (!el) return;
  const accion = el.dataset.accion;

  switch (accion) {
    // --- Lista ---
    case 'nuevo': abrirEditor(null); break;
    case 'abrir-libro': {
      const frente = el.closest('.frente');
      if (frente && (frente.dataset.recienArrastrado || frenteAbierto === frente)) { cerrarDeslizado(); break; }
      cerrarDeslizado();
      mostrarDetalle(el.dataset.id);
      break;
    }
    case 'borrar-fila': confirmarBorrado(el.dataset.id, false); break;
    case 'filtro': filtro = el.dataset.valor; pintarListaCuerpo(); break;
    case 'menu-orden': if (!menu.classList.contains('visible')) abrirMenuOrden(); break;
    case 'orden': Ajustes.poner('ordenLista', el.dataset.valor); cerrarMenuOrden(); pintarListaCuerpo(); break;

    // --- Detalle ---
    case 'volver': volverALista(); break;
    case 'editar': abrirEditor(detalleId); break;
    case 'compartir': { const l = libroActual(); if (l) compartirLibro(l); break; }
    case 'borrar-libro': confirmarBorrado(detalleId, true); break;
    case 'estrella-detalle': {
      const l = libroActual(); const n = Number(el.dataset.n);
      if (l) cambiarLibroActual({ valoracion: l.valoracion === n ? 0 : n });
      break;
    }
    case 'estado-detalle': cambiarLibroActual({ estado: el.dataset.valor }); break;
    case 'sinopsis-buscar': buscarSinopsisDetalle(); break;
    case 'sinopsis-plegar': sinopsisDesplegada = !sinopsisDesplegada; pintarDetalle(); break;
    case 'abrir-url': abrirEnlace(el.dataset.url); break;
    case 'ebiblio': {
      const l = libroActual();
      try { await navigator.clipboard.writeText(l ? l.titulo : ''); } catch (err) {}
      tituloCopiado = true;
      pintarDetalle();
      abrirEnlace(urlEBiblio);
      break;
    }
    case 'calendario': { const l = libroActual(); if (l) anadirAlCalendario(l); break; }

    // --- Editor ---
    case 'ed-cancelar': cerrarHoja('hoja-editar'); break;
    case 'ed-guardar': guardarEditor(); break;
    case 'ed-foto': $('#elegir-foto').click(); break;
    case 'ed-camara': $('#hacer-foto').click(); break;
    case 'ed-quitar-portada': b.portada = ''; pintarEditor(); break;
    case 'ed-escanear': abrirEscaner(); break;
    case 'ed-buscar-titulo': abrirBuscarTitulo(); break;
    case 'ed-buscar-isbn': buscarIsbnEditor(soloIsbn(b.isbn)); break;
    case 'ed-estado': {
      b.estado = el.dataset.valor;
      if (b.estado === 'leido' && !b.tieneTerminado) { b.tieneTerminado = true; b.fechaTerminado = new Date(); }
      pintarEditor();
      break;
    }
    case 'ed-estrella': { const n = Number(el.dataset.n); b.valoracion = b.valoracion === n ? 0 : n; pintarEditor(); break; }

    // --- Escáner y búsqueda ---
    case 'esc-cancelar': cerrarEscaner(); break;
    case 'esc-buscar': { const v = soloIsbn($('#isbn-manual').value); if (v.length >= 10) isbnElegido(v); break; }
    case 'bt-cancelar': cerrarHoja('hoja-buscar'); break;
    case 'bt-elegir': {
      const d = resultadosBusqueda[Number(el.dataset.i)];
      cerrarHoja('hoja-buscar');
      if (d) rellenarCon(d);
      break;
    }

    // --- Ajustes ---
    case 'aj-menos': cambiarDias(-1); break;
    case 'aj-mas': cambiarDias(1); break;
    case 'aj-exportar': exportarCopia(); break;
    case 'aj-importar': $('#elegir-copia').click(); break;
  }
});

document.addEventListener('input', (e) => {
  if (e.target.closest('#hoja-editar')) editorEntrada(e);
  else if (e.target.closest('#pantalla-ajustes')) ajustesEntrada(e);
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.closest('#hoja-editar')) editorCambio(e);
  else if (t.closest('#pantalla-ajustes')) ajustesCambio(e);
  else if (t.dataset.detalle === 'devuelto') cambiarLibroActual({ devuelto: t.checked });
});
$('#elegir-foto').addEventListener('change', fotoElegida);
$('#hacer-foto').addEventListener('change', fotoElegida);
$('#elegir-copia').addEventListener('change', importarCopia);

// =====================================================================
// Arranque
// =====================================================================
(async function arrancar() {
  montarLista();
  try {
    await BD.abrir();
    libros = await BD.todos();
  } catch (e) {
    avisar('No se pudo abrir la base de datos de este iPhone', 6000);
  }
  // Pide a iOS que no borre los datos por falta de espacio.
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  pintarListaCuerpo();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
