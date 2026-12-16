/*
 * Portafolio de Mantenimiento Predictivo e Integración EAM
 * Mejoras progresivas: el contenido completo es visible sin JavaScript.
 *  1. Menú móvil
 *  2. Indicador de sección activa
 *  3. Botón "volver al inicio"
 *  4. Aparición discreta de bloques (respeta movimiento reducido)
 *  5. Filtro de la matriz FMEA por bloque
 */
(function () {
  'use strict';

  var raiz = document.documentElement;
  raiz.classList.add('js');

  var movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Menú móvil ------------------------------------------------------- */
  var nav = document.querySelector('.nav');
  var boton = document.querySelector('.nav__boton');
  var lista = document.getElementById('nav-lista');

  function cerrarMenu() {
    if (!nav) return;
    nav.classList.remove('nav--abierta');
    if (boton) {
      boton.setAttribute('aria-expanded', 'false');
      boton.querySelector('.nav__boton-texto').textContent = 'Menú';
    }
  }

  if (nav && boton && lista) {
    boton.addEventListener('click', function () {
      var abierto = nav.classList.toggle('nav--abierta');
      boton.setAttribute('aria-expanded', String(abierto));
      boton.querySelector('.nav__boton-texto').textContent = abierto ? 'Cerrar' : 'Menú';
    });

    lista.addEventListener('click', function (evento) {
      if (evento.target.closest('a')) cerrarMenu();
    });

    document.addEventListener('keydown', function (evento) {
      if (evento.key === 'Escape' && nav.classList.contains('nav--abierta')) {
        cerrarMenu();
        boton.focus();
      }
    });
  }

  /* 2. Sección activa --------------------------------------------------- */
  var enlaces = Array.prototype.slice.call(document.querySelectorAll('.nav__enlace'));
  var secciones = enlaces
    .map(function (enlace) { return document.querySelector(enlace.getAttribute('href')); })
    .filter(Boolean);

  function marcarActiva(id) {
    enlaces.forEach(function (enlace) {
      if (enlace.getAttribute('href') === '#' + id) {
        enlace.setAttribute('aria-current', 'true');
      } else {
        enlace.removeAttribute('aria-current');
      }
    });
  }

  /* La sección activa es la última cuyo borde superior ya cruzó una línea
     situada al 35 % de la altura visible (por debajo de la barra fija). */
  var pendienteDeCalculo = false;

  function actualizarActiva() {
    pendienteDeCalculo = false;
    var linea = window.innerHeight * 0.35;
    var activa = secciones.length ? secciones[0].id : null;
    secciones.forEach(function (seccion) {
      if (seccion.getBoundingClientRect().top <= linea) activa = seccion.id;
    });
    // Al llegar al final de la página se activa la última sección.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      activa = secciones[secciones.length - 1].id;
    }
    if (activa) marcarActiva(activa);
  }

  if (secciones.length) {
    window.addEventListener('scroll', function () {
      if (!pendienteDeCalculo) {
        pendienteDeCalculo = true;
        window.requestAnimationFrame(actualizarActiva);
      }
    }, { passive: true });
    window.addEventListener('resize', actualizarActiva);
    actualizarActiva();
  }

  /* 3. Volver al inicio ------------------------------------------------- */
  var arriba = document.querySelector('.arriba');
  var portada = document.getElementById('inicio');

  if (arriba && portada && 'IntersectionObserver' in window) {
    arriba.setAttribute('data-oculto', 'true');
    new IntersectionObserver(function (entradas) {
      var enPortada = entradas[0].isIntersecting;
      arriba.setAttribute('data-oculto', String(enPortada));
      arriba.tabIndex = enPortada ? -1 : 0;
    }, { threshold: 0.15 }).observe(portada);
  }

  /* 4. Aparición discreta ----------------------------------------------- */
  var bloques = document.querySelectorAll('.revelar');

  if (movimientoReducido || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(bloques, function (bloque) { bloque.classList.add('visible'); });
  } else {
    var observadorBloques = new IntersectionObserver(function (entradas, observador) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible');
          observador.unobserve(entrada.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    Array.prototype.forEach.call(bloques, function (bloque) { observadorBloques.observe(bloque); });
  }

  /* 5. Filtro de la matriz FMEA por bloque ----------------------------- */
  var filtro = document.querySelector('[data-filtro-fmea]');
  var grupos = document.querySelectorAll('.tabla--fmea tbody[data-bloque]');

  function aplicarFiltro(bloque) {
    Array.prototype.forEach.call(grupos, function (grupo) {
      grupo.hidden = bloque !== 'todos' && grupo.getAttribute('data-bloque') !== bloque;
    });
    Array.prototype.forEach.call(filtro.querySelectorAll('.filtro__boton'), function (opcion) {
      opcion.setAttribute('aria-pressed', String(opcion.getAttribute('data-bloque') === bloque));
    });
  }

  if (filtro && grupos.length) {
    filtro.hidden = false;
    filtro.addEventListener('click', function (evento) {
      var opcion = evento.target.closest('.filtro__boton');
      if (opcion) aplicarFiltro(opcion.getAttribute('data-bloque'));
    });
    // Un enlace a un modo (p. ej., desde las tarjetas de técnicas) no debe
    // llevar a una fila oculta por el filtro.
    window.addEventListener('hashchange', function () {
      if (!/^#modo-m\d+$/.test(window.location.hash)) return;
      var fila = document.querySelector(window.location.hash);
      if (fila && fila.parentElement.hidden) {
        aplicarFiltro('todos');
        fila.scrollIntoView();
      }
    });
  }

  // Al imprimir, todo el contenido debe estar visible.
  window.addEventListener('beforeprint', function () {
    Array.prototype.forEach.call(bloques, function (bloque) { bloque.classList.add('visible'); });
    if (filtro && grupos.length) aplicarFiltro('todos');
    Array.prototype.forEach.call(document.querySelectorAll('details'), function (d) { d.open = true; });
  });
})();
