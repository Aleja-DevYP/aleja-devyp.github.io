/* ============================================================
   Carlos Zorrilla — Portafolio
   JavaScript sin dependencias: idioma, scroll y animaciones.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Diccionario ES / EN ---------- */

  var copy = {
    es: {
      "meta.title": "Carlos Zorrilla — Desarrollador Frontend",
      "meta.description":
        "Portafolio de Carlos Zorrilla, desarrollador frontend junior en Venezuela. Interfaces con React, Next.js y TypeScript: accesibles, rápidas y cuidadas al detalle.",
      "brand.role": "Desarrollador Frontend",
      "nav.work": "Trabajo",
      "nav.about": "Sobre mí",
      "nav.stack": "Stack",
      "nav.contact": "Contacto",
      "hero.status": "Disponible para trabajar · Venezuela",
      "hero.line1": "Interfaces que se sienten",
      "hero.line2": "simples.",
      "hero.line3": "Sistemas complejos, resueltos con criterio.",
      "hero.lede":
        "Soy Carlos Zorrilla, desarrollador frontend junior. Construyo productos con React, Next.js y TypeScript cuidando lo que casi nadie nota: jerarquía, estados, accesibilidad y velocidad.",
      "hero.cta1": "Ver proyectos",
      "hero.cta2": "Hablemos",
      "hero.fact1": "proyectos destacados",
      "hero.fact2": "sistema full-stack",
      "hero.fact3": "UI y documentación",
      "work.label": "Trabajo",
      "work.title": "Trabajo seleccionado",
      "work.intro":
        "Cinco proyectos donde el diseño y el código tienen que sostener lo mismo: claridad. Cada uno con su contexto, su stack y lo que resolví.",
      "common.demo": "Ver demo",
      "common.code": "Código",
      "common.run": "Cómo correrlo",
      "common.private": "Repositorio privado del equipo",
      "p1.role": "Full-stack · Next.js + FastAPI",
      "p1.desc":
        "Sistema de control de inventario para operaciones mineras: catálogo, entradas, salidas, vales de almacén, kardex y costeo por Precio Medio Ponderado. Una interfaz oscura, densa en datos y pensada para usarse rápido en faena.",
      "p1.p1": "Dashboard con KPIs, gráficos de consumo y acciones rápidas.",
      "p1.p2": "Modales de entrada y salida con validación y cálculo de costos en vivo.",
      "p1.p3": "Vistas de inventario, personal, proveedores y centros de costo.",
      "p1.p4": "Reportes imprimibles y optimización de consultas N+1 en el backend.",
      "p1.caption": "Dashboard · datos de demostración",
      "farma.role": "Líder de desarrollo frontend · Next.js + TypeScript",
      "farma.desc":
        "E-commerce de farmacia con cuatro áreas: cliente, administración, despacho y analítica. Lideré el frontend: integré las vistas de carrito, favoritos y perfil sobre una sola capa de API, unifiqué historial de pedidos y direcciones, y marqué los criterios de calidad del equipo.",
      "farma.p1": "Cliente HTTP tipado de 290 líneas que unifica catálogo, carrito, pedidos y perfil.",
      "farma.p2": "Historial de pedidos y direcciones con tarjeta y detalle reutilizables.",
      "farma.p3": "Liderazgo frontend: revisión de PRs, ramas por funcionalidad y convenciones de commits.",
      "farma.p4": "Calidad automatizada con ESLint, Prettier, Husky, SonarCloud y Storybook.",
      "farma.caption": "Historial de pedidos · estados, filtros y detalle reutilizable",
      "p2.role": "Frontend en equipo · activos, mantenimiento e i18n",
      "p2.desc":
        "Panel administrativo para gestionar activos y órdenes de mantenimiento. Mi trabajo se centró en las vistas de activos y mantenimiento, la configuración regional y los componentes reutilizables que sostienen el resto del panel.",
      "p2.p1": "Vistas de activos y mantenimiento con tablas, filtros y estados.",
      "p2.p2": "Configuración de idioma, formato de fecha, zona horaria y hora 12/24 h.",
      "p2.p3": "Sidebar responsive con colapso, overlay móvil y navegación por teclado.",
      "p2.p4": "Componentes reutilizables: menús, modales, badges y layouts.",
      "p2.caption": "Configuración regional · idioma, fecha, zona horaria y formato de hora",
      "p3.role": "Componentes y estilos · equipo",
      "p3.desc":
        "Interfaz de estudio que responde preguntas sobre tus apuntes y cita la fuente. Sidebar de materias, conversación con referencias numeradas, bloques de código y un input tipo command bar.",
      "p3.p1": "Sistema visual completo: tipografía, color, espaciado y estados.",
      "p3.p2": "Burbujas de chat, citas y bloques de código con resaltado.",
      "p3.p3": "Layout de tres zonas: navegación, conversación y composer.",
      "p3.p4": "Componentes responsive y accesibles construidos con Tailwind.",
      "p3.caption": "Interfaz de estudio · conversación con referencias numeradas",
      "p4.role": "Dashboard y documentación · equipo",
      "p4.desc":
        "Migración de un catálogo de e-commerce a MongoDB Atlas. Modelo por referencias, validación con JSON Schema, aggregations para ventas por categoría y un dashboard en MongoDB Charts.",
      "p4.p1": "Pipeline de ventas por categoría y mes con $lookup, $group y $sort.",
      "p4.p2": "Segmentación por rangos de precio con $bucket.",
      "p4.p3": "Búsqueda difusa con Atlas Search y maxEdits: 2.",
      "p4.p4": "Índices compuestos y dashboard de tres visualizaciones.",
      "p4.caption": "Aggregation pipeline · ventas por categoría y mes",
      "about.label": "Sobre mí",
      "about.title": "Pienso la pantalla,<br>pero también lo que hay detrás.",
      "about.p1":
        "Soy estudiante de Ingeniería en Informática en la UNEG y desarrollador frontend. Me gusta el momento en que un requisito difuso se convierte en una pantalla que la gente entiende sin explicaciones.",
      "about.p2":
        "Trabajo con React y Next.js, pero también he tocado el backend lo suficiente para saber qué cuesta cada decisión de interfaz: consultas, estados de carga, errores y datos que no llegan. Eso me hace mejor frontend.",
      "about.now":
        "Ahora busco mi primera oportunidad formal como desarrollador frontend, en Venezuela o en remoto.",
      "about.link": "Ver mi GitHub",
      "about.k1": "Entender antes de escribir",
      "about.k1d":
        "Quién usa esto, en qué contexto y qué tiene que lograr en los primeros diez segundos.",
      "about.k2": "Diseñar con el contenido",
      "about.k2d":
        "La jerarquía sale de los datos, no de un mockup bonito. Si el estado vacío no se entiende, la pantalla no está terminada.",
      "about.k3": "Cuidar los detalles",
      "about.k3d":
        "Foco visible, contraste, estados de carga, textos que caben y teclado. Lo aburrido es lo que hace que se sienta bien.",
      "about.k4": "Medir y aprender",
      "about.k4d": "Comparo, mido y corrijo. Un portafolio también es eso: iterar en público.",
      "stack.label": "Stack",
      "stack.title": "Con qué trabajo",
      "stack.intro":
        "Herramientas que uso para llevar una idea desde el wireframe hasta producción.",
      "stack.frontend": "Frontend",
      "stack.backend": "Backend",
      "stack.data": "Datos",
      "stack.tools": "Herramientas",
      "stack.note":
        "Este portafolio está hecho a mano con HTML, CSS y JavaScript. Sin frameworks, sin build y sin dependencias: carga rápido y se puede leer completo.",
      "stack.link": "Ver el código de este sitio",
      "contact.label": "Contacto",
      "contact.title": "¿Construimos algo?",
      "contact.desc":
        "Estoy buscando mi primera oportunidad como desarrollador frontend. Si tienes una vacante junior, un proyecto o simplemente quieres ver código, escríbeme por GitHub.",
      "contact.cta": "Escríbeme por GitHub",
      "contact.note": "Respondo en español e inglés · Venezuela (GMT−4)",
      "footer.role": "Desarrollador frontend · Venezuela",
      "footer.note": "Diseñado y construido a mano. HTML, CSS y JavaScript."
    },

    en: {
      "meta.title": "Carlos Zorrilla — Frontend Developer",
      "meta.description":
        "Portfolio of Carlos Zorrilla, junior frontend developer in Venezuela. Interfaces built with React, Next.js and TypeScript: accessible, fast and carefully crafted.",
      "brand.role": "Frontend Developer",
      "nav.work": "Work",
      "nav.about": "About",
      "nav.stack": "Stack",
      "nav.contact": "Contact",
      "hero.status": "Open to work · Venezuela",
      "hero.line1": "Interfaces that feel",
      "hero.line2": "simple.",
      "hero.line3": "Complex systems, solved with judgment.",
      "hero.lede":
        "I'm Carlos Zorrilla, a junior frontend developer. I build products with React, Next.js and TypeScript, caring about what most people never notice: hierarchy, states, accessibility and speed.",
      "hero.cta1": "See projects",
      "hero.cta2": "Let's talk",
      "hero.fact1": "featured projects",
      "hero.fact2": "full-stack system",
      "hero.fact3": "UI and documentation",
      "work.label": "Work",
      "work.title": "Selected work",
      "work.intro":
        "Five projects where design and code have to hold the same thing: clarity. Each with its context, its stack and what I solved.",
      "common.demo": "View demo",
      "common.code": "Code",
      "common.run": "How to run it",
      "common.private": "Private team repository",
      "p1.role": "Full-stack · Next.js + FastAPI",
      "p1.desc":
        "Inventory control system for mining operations: catalog, inbound and outbound stock, warehouse vouchers, kardex and weighted-average costing. A dark, data-dense interface built to be used fast on site.",
      "p1.p1": "Dashboard with KPIs, consumption charts and quick actions.",
      "p1.p2": "Inbound/outbound modals with validation and live cost calculation.",
      "p1.p3": "Inventory, personnel, supplier and cost-center views.",
      "p1.p4": "Printable reports and N+1 query optimization on the backend.",
      "p1.caption": "Dashboard · demo data",
      "farma.role": "Frontend development lead · Next.js + TypeScript",
      "farma.desc":
        "Pharmacy e-commerce with four areas: customer, admin, dispatch and analytics. I led the frontend: I integrated the cart, favourites and profile views on a single API layer, unified order history and addresses, and set the team's quality bar.",
      "farma.p1": "A 290-line typed HTTP client unifying catalog, cart, orders and profile.",
      "farma.p2": "Order history and addresses with reusable card and detail components.",
      "farma.p3": "Frontend leadership: PR review, feature branches and commit conventions.",
      "farma.p4": "Automated quality with ESLint, Prettier, Husky, SonarCloud and Storybook.",
      "farma.caption": "Order history · statuses, filters and reusable detail panel",
      "p2.role": "Frontend, team · assets, maintenance and i18n",
      "p2.desc":
        "Admin panel to manage assets and maintenance orders. My work focused on the asset and maintenance views, regional settings and the reusable components that hold the rest of the panel together.",
      "p2.p1": "Asset and maintenance views with tables, filters and states.",
      "p2.p2": "Language, date format, time zone and 12/24-hour settings.",
      "p2.p3": "Responsive sidebar with collapse, mobile overlay and keyboard navigation.",
      "p2.p4": "Reusable components: menus, modals, badges and layouts.",
      "p2.caption": "Regional settings · language, date, time zone and time format",
      "p3.role": "Components and styling · team",
      "p3.desc":
        "Study interface that answers questions about your notes and cites the source. Subject sidebar, conversation with numbered references, code blocks and a command-bar style input.",
      "p3.p1": "Full visual system: type, color, spacing and states.",
      "p3.p2": "Chat bubbles, citations and highlighted code blocks.",
      "p3.p3": "Three-zone layout: navigation, conversation and composer.",
      "p3.p4": "Responsive, accessible components built with Tailwind.",
      "p3.caption": "Study interface · conversation with numbered references",
      "p4.role": "Dashboard and documentation · team",
      "p4.desc":
        "Migration of an e-commerce catalog to MongoDB Atlas. Reference-based model, JSON Schema validation, aggregations for sales by category and a dashboard in MongoDB Charts.",
      "p4.p1": "Sales-by-category-and-month pipeline with $lookup, $group and $sort.",
      "p4.p2": "Price-range segmentation with $bucket.",
      "p4.p3": "Fuzzy search with Atlas Search and maxEdits: 2.",
      "p4.p4": "Compound indexes and a three-visualization dashboard.",
      "p4.caption": "Aggregation pipeline · sales by category and month",
      "about.label": "About",
      "about.title": "I think about the screen,<br>but also what's behind it.",
      "about.p1":
        "I'm a Computer Engineering student at UNEG and a frontend developer. I like the moment when a fuzzy requirement becomes a screen people understand without an explanation.",
      "about.p2":
        "I work with React and Next.js, but I've also touched the backend enough to know what every interface decision costs: queries, loading states, errors and data that never arrives. That makes me a better frontend developer.",
      "about.now":
        "I'm now looking for my first formal opportunity as a frontend developer, in Venezuela or remote.",
      "about.link": "See my GitHub",
      "about.k1": "Understand before writing",
      "about.k1d":
        "Who uses this, in what context, and what they need to achieve in the first ten seconds.",
      "about.k2": "Design with the content",
      "about.k2d":
        "Hierarchy comes from the data, not from a pretty mockup. If the empty state doesn't make sense, the screen isn't done.",
      "about.k3": "Care about the details",
      "about.k3d":
        "Visible focus, contrast, loading states, text that fits and keyboard support. The boring stuff is what makes it feel right.",
      "about.k4": "Measure and learn",
      "about.k4d": "I compare, measure and correct. A portfolio is that too: iterating in public.",
      "stack.label": "Stack",
      "stack.title": "What I work with",
      "stack.intro": "Tools I use to take an idea from wireframe to production.",
      "stack.frontend": "Frontend",
      "stack.backend": "Backend",
      "stack.data": "Data",
      "stack.tools": "Tools",
      "stack.note":
        "This portfolio is hand-built with HTML, CSS and JavaScript. No frameworks, no build step and no dependencies: it loads fast and can be read end to end.",
      "stack.link": "See the code for this site",
      "contact.label": "Contact",
      "contact.title": "Shall we build something?",
      "contact.desc":
        "I'm looking for my first opportunity as a frontend developer. If you have a junior role, a project or just want to see code, reach out on GitHub.",
      "contact.cta": "Message me on GitHub",
      "contact.note": "I reply in Spanish and English · Venezuela (GMT−4)",
      "footer.role": "Frontend developer · Venezuela",
      "footer.note": "Designed and hand-built. HTML, CSS and JavaScript."
    }
  };

  var STORAGE_KEY = "cz-lang";
  var current = "es";

  function detectLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "es" || saved === "en") return saved;
    } catch (error) {
      /* localStorage puede fallar en modo privado */
    }
    var browser = (navigator.language || "es").toLowerCase();
    return browser.indexOf("en") === 0 ? "en" : "es";
  }

  function applyLang(lang) {
    current = lang;
    var dict = copy[lang] || copy.es;

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      if (dict[key] !== undefined) node.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (node) {
      var key = node.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) node.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-lang]").forEach(function (button) {
      var active = button.getAttribute("data-lang") === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    if (dict["meta.title"]) document.title = dict["meta.title"];

    var meta = document.querySelector('meta[name="description"]');
    if (meta && dict["meta.description"]) meta.setAttribute("content", dict["meta.description"]);

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* sin persistencia: no es crítico */
    }
  }

  document.querySelectorAll("[data-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      applyLang(button.getAttribute("data-lang"));
    });
  });

  /* ---------- Año del footer ---------- */

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Header y barra de progreso ---------- */

  var header = document.getElementById("siteHeader");
  var bar = document.getElementById("scrollBar");

  function onScroll() {
    var top = window.scrollY || document.documentElement.scrollTop;
    var height = document.documentElement.scrollHeight - window.innerHeight;

    if (header) header.classList.toggle("is-scrolled", top > 12);
    if (bar) bar.style.width = (height > 0 ? Math.min(top / height, 1) * 100 : 0) + "%";
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Animación al entrar en pantalla ---------- */

  var revealNodes = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    revealNodes.forEach(function (node) {
      revealObserver.observe(node);
    });
  } else {
    revealNodes.forEach(function (node) {
      node.classList.add("is-visible");
    });
  }

  /* ---------- Navegación activa ---------- */

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === "#" + entry.target.id
            );
          });
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ---------- Arranque ---------- */

  applyLang(detectLang());
})();
