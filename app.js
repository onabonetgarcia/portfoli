(function () {
  "use strict";
  var D = window.PORTFOLIO;
  var $ = function (id) { return document.getElementById(id); };

  /* ============ TEXTOS DE LA INTERFÍCIE ============ */
  var UI = {
    ca: {
      skip: "Anar als projectes", toAbout: "Baixar", close: "Tancar",
      tabs: { inici: "Inici", experiencia: "Experiència", projectes: "Projectes", formacio: "Formació", competencies: "Competències" },
      tabDesc: { experiencia: "Relats · 2 rols", projectes: "%n projectes", formacio: "Màster, grau i NUAA", competencies: "Eines i idiomes" },
      heroTag: "Portfoli d'enginyeria", about: "Sobre mi", featured: "Projectes destacats", explore: "Explora",
      experience: "Experiència", projects: "Projectes", skills: "Competències", education: "Formació", complementary: "Formació complementària",
      languages: "Idiomes", avail: "Mobilitat", others: "Altres experiències", interests: "Interessos", slides: "Diapositives", slide: "Diapositiva", playAnim: "▶ Veure l'animació", fullVid: "Veure la presentació completa", backSlides: "← Tornar a les diapositives", prevSl: "Diapositiva anterior", nextSl: "Diapositiva següent", fsBtn: "Pantalla completa", animTag: "Animació", dbl: "clic en un projecte per obrir-lo",
      viewFor: "Veure el portfoli per a:", fLevel: "Nivell", fYear: "Any", fType: "Tipus", fToggle: "Filtres",
      all: "Tots", master: "Màster", grau: "Grau", course: "Curs d'estiu", solo: "Individual", group: "Equip", groupOf: "Equip de ",
      clear: "✕ Esborrar filtres", nProjects: " projectes", showing: function (a, b) { return a + " de " + b + " projectes"; },
      empty: "Cap projecte amb aquests filtres.", ongoing: "Treball en curs", did: "Què vaig fer", didNow: "Què estic fent", didTeam: "Què vam fer", cars: "Semàfor de cotxes", peds: "Semàfor de vianants", featTip: "Clica per mostrar només els projectes destacats (★)", featFilter: "Projectes destacats", rotHint: "Gira el mòbil per veure l’esquema i els gràfics junts.", zoomCta: "Prova el GRAFCET interactiu", zoomHint: "Clica la figura per veure la seqüència", sequence: "Seqüència", aux: "GRAFCET auxiliar (intermitència)", showFull: "Veure el sistema complet", showGeneric: "Veure el genèric", plate: "PREM EL BOTÓ", fullHint: "C1 mou el creuament 1; C2, els creuaments 1 i 2 alhora; C3, els tres alhora. Un creuament no arrenca si algun dels anteriors està en seqüència (E101/E102, E201/E202).", pressShort: "Prem", pressHint: "Prem el semàfor dels vianants (Cx)", fast: "Animació 5 vegades més ràpida que el temps real", lg_g: "Verd", lg_a: "Àmbar", lg_r: "Vermell", lg_f: "Verd intermitent", tools: "Eines", role: "Rol: ", result: "Resultat",
      shelf: "Prestatgeria", list: "Llista", open: "Obrir el llibre", hint: "Clica per obrir-lo",
      lgLevel: "Color", lgType: "Dibuix del llom", lgFeat: "Destacat", featTxt: "Projecte destacat", featTxtPl: "Projectes destacats", lgThick: "Gruix", thin: "individual", thick: "equip",
      prevBook: "Projecte anterior", nextBook: "Projecte següent",
      greeting: "Selecció pensada per a ", portfolio: "Portfoli", native: "Nadiu",
      mapShow: "Veure on és al mapa", mapOpen: "Obrir a Google Maps ↗", mapTitle: "Mapa de ",
      mailSubject: "Contacte des del teu portfoli", mailTo: "Enviar-me un correu", mailApp: "Programa de correu", cvBtn: "Descarregar CV", contact: "Contacte", copy: "Copiar l'adreça de correu", copied: "Correu copiat al porta-retalls",
      ainote: "Aquest portfoli l'he dissenyat i dirigit jo (contingut, decisions i revisió), amb Claude com a assistent de programació.",
      footer: "Projectes acadèmics i de pràctiques (ESEIAAT-UPC). Les dades d'empreses s'han omès o generalitzat per confidencialitat."
    },
    es: {
      skip: "Ir a los proyectos", toAbout: "Bajar", close: "Cerrar",
      tabs: { inici: "Inicio", experiencia: "Experiencia", projectes: "Proyectos", formacio: "Formación", competencies: "Competencias" },
      tabDesc: { experiencia: "Relats · 2 roles", projectes: "%n proyectos", formacio: "Máster, grado y NUAA", competencies: "Herramientas e idiomas" },
      heroTag: "Portafolio de ingeniería", about: "Sobre mí", featured: "Proyectos destacados", explore: "Explora",
      experience: "Experiencia", projects: "Proyectos", skills: "Competencias", education: "Formación", complementary: "Formación complementaria",
      languages: "Idiomas", avail: "Movilidad", others: "Otras experiencias", interests: "Intereses", slides: "Diapositivas", slide: "Diapositiva", playAnim: "▶ Ver la animación", fullVid: "Ver la presentación completa", backSlides: "← Volver a las diapositivas", prevSl: "Diapositiva anterior", nextSl: "Diapositiva siguiente", fsBtn: "Pantalla completa", animTag: "Animación", dbl: "pulsa un proyecto para abrirlo",
      viewFor: "Ver el portafolio para:", fLevel: "Nivel", fYear: "Año", fType: "Tipo", fToggle: "Filtros",
      all: "Todos", master: "Máster", grau: "Grado", course: "Curso de verano", solo: "Individual", group: "Equipo", groupOf: "Equipo de ",
      clear: "✕ Borrar filtros", nProjects: " proyectos", showing: function (a, b) { return a + " de " + b + " proyectos"; },
      empty: "Ningún proyecto con estos filtros.", ongoing: "Trabajo en curso", did: "Qué hice", didNow: "Qué estoy haciendo", didTeam: "Qué hicimos", cars: "Semáforo de coches", peds: "Semáforo de peatones", featTip: "Pulsa para mostrar solo los proyectos destacados (★)", featFilter: "Proyectos destacados", rotHint: "Gira el móvil para ver el esquema y los gráficos juntos.", zoomCta: "Prueba el GRAFCET interactivo", zoomHint: "Pulsa la figura para ver la secuencia", sequence: "Secuencia", aux: "GRAFCET auxiliar (intermitencia)", showFull: "Ver el sistema completo", showGeneric: "Ver el genérico", plate: "PULSE EL BOTÓN", fullHint: "C1 activa el cruce 1; C2, los cruces 1 y 2 a la vez; C3, los tres a la vez. Un cruce no arranca si alguno de los anteriores está en secuencia (E101/E102, E201/E202).", pressShort: "Pulsa", pressHint: "Pulsa el semáforo de peatones (Cx)", fast: "Animación 5 veces más rápida que el tiempo real", lg_g: "Verde", lg_a: "Ámbar", lg_r: "Rojo", lg_f: "Verde intermitente", tools: "Herramientas", role: "Rol: ", result: "Resultado",
      shelf: "Estantería", list: "Lista", open: "Abrir el libro", hint: "Pulsa para abrirlo",
      lgLevel: "Color", lgType: "Dibujo del lomo", lgFeat: "Destacado", featTxt: "Proyecto destacado", featTxtPl: "Proyectos destacados", lgThick: "Grosor", thin: "individual", thick: "equipo",
      prevBook: "Proyecto anterior", nextBook: "Proyecto siguiente",
      greeting: "Selección pensada para ", portfolio: "Portafolio", native: "Nativo",
      mapShow: "Ver dónde está en el mapa", mapOpen: "Abrir en Google Maps ↗", mapTitle: "Mapa de ",
      mailSubject: "Contacto desde tu portafolio", mailTo: "Enviarme un correo", mailApp: "Programa de correo", cvBtn: "Descargar CV", contact: "Contacto", copy: "Copiar la dirección de correo", copied: "Correo copiado al portapapeles",
      ainote: "Este portafolio lo he diseñado y dirigido yo (contenido, decisiones y revisión), con Claude como asistente de programación.",
      footer: "Proyectos académicos y de prácticas (ESEIAAT-UPC). Los datos de empresas se han omitido o generalizado por confidencialidad."
    },
    en: {
      skip: "Skip to projects", toAbout: "Scroll down", close: "Close",
      tabs: { inici: "Home", experiencia: "Experience", projectes: "Projects", formacio: "Education", competencies: "Skills" },
      tabDesc: { experiencia: "Relats · 2 roles", projectes: "%n projects", formacio: "Master's, Bachelor's, NUAA", competencies: "Tools and languages" },
      heroTag: "Engineering portfolio", about: "About", featured: "Featured projects", explore: "Explore",
      experience: "Experience", projects: "Projects", skills: "Skills", education: "Education", complementary: "Additional training",
      languages: "Languages", avail: "Mobility", others: "Other experience", interests: "Interests", slides: "Slides", slide: "Slide", playAnim: "▶ Play animation", fullVid: "Watch the full presentation", backSlides: "← Back to slides", prevSl: "Previous slide", nextSl: "Next slide", fsBtn: "Full screen", animTag: "Animation", dbl: "click a project to open it",
      viewFor: "View the portfolio for:", fLevel: "Level", fYear: "Year", fType: "Type", fToggle: "Filters",
      all: "All", master: "Master's", grau: "Bachelor's", course: "Summer school", solo: "Individual", group: "Team", groupOf: "Team of ",
      clear: "✕ Clear filters", nProjects: " projects", showing: function (a, b) { return a + " of " + b + " projects"; },
      empty: "No projects match these filters.", ongoing: "Work in progress", did: "What I did", didNow: "What I am doing", didTeam: "What we did", cars: "Car light", peds: "Pedestrian light", featTip: "Click to show only the featured projects (★)", featFilter: "Featured projects", rotHint: "Rotate your phone to see the diagram and charts together.", zoomCta: "Try the interactive GRAFCET", zoomHint: "Click the figure to see the sequence", sequence: "Sequence", aux: "Auxiliary GRAFCET (flashing)", showFull: "Show full system", showGeneric: "Show generic", plate: "PUSH BUTTON", fullHint: "C1 runs crossing 1; C2 runs crossings 1 and 2 together; C3 runs all three. A crossing does not start if an earlier one is mid-sequence (E101/E102, E201/E202).", pressShort: "Press", pressHint: "Press the pedestrian light (Cx)", fast: "Animation 5x faster than real time", lg_g: "Green", lg_a: "Amber", lg_r: "Red", lg_f: "Flashing green", tools: "Tools", role: "Role: ", result: "Result",
      shelf: "Bookshelf", list: "List", open: "Open the book", hint: "Click to open",
      lgLevel: "Colour", lgType: "Spine pattern", lgFeat: "Featured", featTxt: "Featured project", featTxtPl: "Featured projects", lgThick: "Thickness", thin: "individual", thick: "team",
      prevBook: "Previous project", nextBook: "Next project",
      greeting: "Curated for ", portfolio: "Portfolio", native: "Native",
      mapShow: "Show on the map", mapOpen: "Open in Google Maps ↗", mapTitle: "Map of ",
      mailSubject: "Contact from your portfolio", mailTo: "Send me an email", mailApp: "Email app", cvBtn: "Download CV", contact: "Contact", copy: "Copy email address", copied: "Email copied to clipboard",
      ainote: "I designed and directed this portfolio myself (content, decisions and review), with Claude as a coding assistant.",
      footer: "Academic and internship projects (ESEIAAT-UPC). Company data has been omitted or generalised for confidentiality."
    }
  };
  var TABS = ["inici", "experiencia", "formacio", "projectes", "competencies"];
  var CT_INTRO = {
    exp: {
      ca: "Experiència en pràctiques en qualitat i enginyeria de processos, a la indústria d'automoció i tèxtil.",
      es: "Experiencia en prácticas en calidad e ingeniería de procesos, en la industria de automoción y textil.",
      en: "Internship experience in quality and process engineering, in the automotive and textile industries."
    },
    edu: {
      ca: "Formació en enginyeria industrial, especialitzada en organització industrial.",
      es: "Formación en ingeniería industrial, especializada en organización industrial.",
      en: "Industrial engineering education, specialised in industrial organisation."
    }
  };
  var TYPES = ["scm", "ops", "qual", "iiot", "pm"];
  var CEFR = ["A1", "A2", "B1", "B2", "C1", "C2"];

  /* ============ ESTAT (URL: ?l= &p= &e= &hero=a|b  #pestanya) ============ */
  var params = new URLSearchParams(location.search);
  function stored(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var lang = params.get("l");
  if (!UI[lang]) lang = stored("portfoli-lang");
  if (!UI[lang]) lang = "ca";
  var profile = params.get("p");
  if (!D.profiles[profile]) profile = "all";
  var company = (params.get("e") || "").trim().slice(0, 60);
  var hero = params.get("hero") === "b" ? "b" : "a";
  var mobile = window.matchMedia && window.matchMedia("(max-width: 700px)").matches;
  var savedView = stored("portfoli-view");   /* sense preferència guardada: en mòbil comença amb la llista, en ordinador amb la prestatgeria */
  var viewMode = mobile ? "list" : (savedView === "list" ? "list" : "shelf");   /* mòbil: només llista (la prestatgeria no hi té lloc) */
  var F = { level: "all", year: "all", team: "all", fav: false };
  var tab = "inici";
  document.body.dataset.hero = hero;

  /* ============ HELPERS (sempre textContent: res de l'URL va a innerHTML) ============ */
  function T(v) { return v == null ? "" : (typeof v === "object" ? (v[lang] || v.ca || "") : String(v)); }
  function U(k) { return UI[lang][k]; }
  /* reserva l'alçada del text més llarg dels tres idiomes (ordinador): així res del que hi ha a sota es mou en canviar d'idioma */
  function res(node, v) {
    if (!v || typeof v !== "object") { node.textContent = T(v); return node; }
    var others = ["ca", "es", "en"].filter(function (l) { return l !== lang; }), span = document.createElement("span");
    span.textContent = T(v); node.textContent = ""; node.appendChild(span); node.classList.add("res");
    node.setAttribute("data-r1", String(v[others[0]] || v.ca || "")); node.setAttribute("data-r2", String(v[others[1]] || v.ca || ""));
    return node;
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function clear(n) { n.textContent = ""; return n; }

  /* Gràfic interactiu de la sèrie temporal (projecte «Sèries temporals»): sempre surt la resposta Y;
     els botons afegeixen la descomposició clàssica, el model amb variables categòriques (el triat) i les previsions. */
  var TSL = {
    ca: { y: "Resposta Y", dec: "Descomposició clàssica", cat: "Variables categòriques", fc: "Previsions", clr: "Neteja", best: "model triat", unit: "milers d’€", note: "R² = 0,996", hint: "Clica els textos de sota per veure’ls al gràfic", need: "Activa primer el model amb variables categòriques: les previsions surten d’aquest model" },
    es: { y: "Respuesta Y", dec: "Descomposición clásica", cat: "Variables categóricas", fc: "Previsiones", clr: "Limpiar", best: "modelo elegido", unit: "miles de €", note: "R² = 0,996", hint: "Pulsa los textos de abajo para verlos en el gráfico", need: "Activa primero el modelo con variables categóricas: las previsiones salen de este modelo" },
    en: { y: "Response Y", dec: "Classical decomposition", cat: "Categorical variables", fc: "Forecasts", clr: "Clear", best: "chosen model", unit: "€ thousands", note: "R² = 0.996", hint: "Click the texts below to show them on the chart", need: "Turn on the categorical-variables model first: the forecasts come from that model" }
  };
  var tsw = null;
  function tsLink(node, ctl, isOn, act, color, isDis, disTip) {   /* un text del llibre es converteix en botó que governa el gràfic; isDis = quan surt en gris i no es pot clicar */
    node.classList.add("ts-link"); node.setAttribute("role", "button"); node.tabIndex = 0;
    if (color) { node.classList.add("ts-btn"); node.style.setProperty("--c", color); }
    function sync(o) {
      node.classList.toggle("on", !!isOn(o)); node.setAttribute("aria-pressed", isOn(o) ? "true" : "false");
      var dis = !!(isDis && isDis(o)); node.classList.toggle("dis", dis); node.setAttribute("aria-disabled", dis ? "true" : "false");
      if (disTip) { if (dis) node.title = disTip; else node.removeAttribute("title"); }
    }
    node.addEventListener("click", function (ev) { ev.stopPropagation(); act(ctl); });
    node.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); act(ctl); } });
    ctl.listeners.push(sync); sync(ctl.on);
  }
  function buildTS() {
    var D = window.ST_DATA, L = TSL[lang] || TSL.ca, wrap = el("div", "tsfig");
    if (!D) { return wrap; }
    var W = 520, H = 330, ml = 46, mr = 14, mt = 14, mb = 34, XM = 110, YM = 900;
    function sx(t) { return ml + (W - ml - mr) * t / XM; }
    function sy(v) { return mt + (H - mt - mb) * (1 - v / YM); }
    function sv(tag, at, parent, text) { var n = document.createElementNS(NS, tag); for (var k in at) n.setAttribute(k, at[k]); if (text != null) n.textContent = text; if (parent) parent.appendChild(n); return n; }
    var svg = sv("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": T(PORTFOLIO.projects.filter(function (q) { return q.id === "stats-ts"; })[0].title) });
    var t, v;
    for (v = 0; v <= YM; v += 100) { sv("line", { x1: ml, x2: W - mr, y1: sy(v), y2: sy(v), stroke: v === 0 ? "#9a9a9a" : "#e3e3e3", "stroke-width": 1 }, svg); sv("text", { x: ml - 6, y: sy(v) + 4, "text-anchor": "end", "class": "tsax" }, svg, v); }
    for (t = 0; t <= XM; t += 20) { sv("line", { x1: sx(t), x2: sx(t), y1: sy(0), y2: sy(0) + 4, stroke: "#9a9a9a" }, svg); sv("text", { x: sx(t), y: sy(0) + 17, "text-anchor": "middle", "class": "tsax" }, svg, t); }
    sv("text", { x: (ml + W - mr) / 2, y: H - 4, "text-anchor": "middle", "class": "tsax tsti" }, svg, "t");
    sv("text", { x: 11, y: (mt + H - mb) / 2, "text-anchor": "middle", transform: "rotate(-90 11 " + (mt + H - mb) / 2 + ")", "class": "tsax tsti" }, svg, L.unit);
    function path(arr) { return arr.map(function (y, i) { return (i ? "L" : "M") + sx(i + 1).toFixed(1) + "," + sy(y).toFixed(1); }).join(""); }
    sv("path", { d: path(D.y), fill: "none", stroke: "#1f8fd6", "stroke-width": 2, "stroke-linejoin": "round" }, svg);
    D.y.forEach(function (y, i) { sv("circle", { cx: sx(i + 1), cy: sy(y), r: 2.3, fill: "#1f8fd6" }, svg); });
    var gDec = sv("g", { "class": "tsl off" }, svg), gCat = sv("g", { "class": "tsl off" }, svg);
    sv("path", { d: path(D.dec), fill: "none", stroke: "#e8761a", "stroke-width": 1.8, "stroke-dasharray": "5 3", "stroke-linejoin": "round" }, gDec);
    sv("path", { d: path(D.cat), fill: "none", stroke: "#7b3fb8", "stroke-width": 2.2, "stroke-linejoin": "round" }, gCat);
    var badge = el("div", "tsbadge", "★ " + L.best + " · " + L.note); /* etiqueta sobre el model triat */
    var gFc = sv("g", {}, svg), dots = [], segs = [];
    D.fc.forEach(function (y, i) {
      if (i > 0) segs.push(sv("path", { d: "M" + sx(99 + i).toFixed(1) + "," + sy(D.fc[i - 1]).toFixed(1) + "L" + sx(100 + i).toFixed(1) + "," + sy(y).toFixed(1), fill: "none", stroke: "#d1322f", "stroke-width": 1.4, "stroke-dasharray": "4 3", "class": "tsdot" }, gFc));
      dots.push(sv("path", { d: "M" + sx(100 + i) + "," + (sy(y) - 5) + "l4.5,5l-4.5,5l-4.5,-5z", fill: "#d1322f", "class": "tsdot" }, gFc));
    });
    var top = el("div", "tsbtns"); wrap.appendChild(top); var holder = el("div", "tssvg"); holder.appendChild(svg); holder.appendChild(badge); wrap.appendChild(holder);

    var bar = el("div", "tsbar"), on = { dec: false, cat: false, fc: false }, timers = [], ctl = { on: on, listeners: [] };
    function paint() {
      gDec.setAttribute("class", "tsl" + (on.dec ? "" : " off")); gCat.setAttribute("class", "tsl" + (on.cat ? "" : " off"));
      badge.className = "tsbadge" + (on.cat ? " in" : "");
      clr.disabled = !(on.dec || on.cat || on.fc);
      ctl.listeners.forEach(function (f) { f(on); });
    }
    function stopFc() { timers.forEach(clearTimeout); timers = []; }
    function showFc(show) {                                       /* cada punt surt amb el tros de línia que hi arriba, en ordre de t */
      stopFc();
      dots.concat(segs).forEach(function (d) { d.setAttribute("class", "tsdot"); });
      if (!show) return;
      dots.forEach(function (d, i) { timers.push(setTimeout(function () { if (i > 0) segs[i - 1].setAttribute("class", "tsdot in"); d.setAttribute("class", "tsdot in"); }, 110 * i)); });
    }
    ctl.toggle = function (k) {
      if (k === "fc" && !on.fc && !on.cat) return;                       /* les previsions surten del model amb variables categòriques: sense ell no es poden activar */
      on[k] = !on[k];
      if (k === "fc") showFc(on[k]);
      if (k === "cat" && !on.cat && on.fc) { on.fc = false; showFc(false); }   /* si s'apaga el model, s'apaguen també les previsions */
      paint();
    };
    ctl.set = function (k, v) { if (on[k] !== v) ctl.toggle(k); };
    var chips = {};
    [["dec", "#e8761a"], ["cat", "#7b3fb8"], ["fc", "#d1322f"]].forEach(function (c) {          /* botons a dalt (només es veuen en mòbil) */
      var b = el("button", "tsbtn"); b.type = "button"; b.setAttribute("aria-pressed", "false");
      var sw = el("i", "tssw"); sw.style.background = c[1]; b.appendChild(sw); b.appendChild(document.createTextNode(L[c[0]] + (c[0] === "cat" ? " ★" : "")));
      b.addEventListener("click", function (ev) { ev.stopPropagation(); ctl.toggle(c[0]); }); chips[c[0]] = b; top.appendChild(b);
    });
    ctl.listeners.push(function (o) { Object.keys(chips).forEach(function (k) { chips[k].setAttribute("aria-pressed", o[k] ? "true" : "false"); }); chips.fc.disabled = !o.cat; chips.fc.title = o.cat ? "" : L.need; });
    ctl.need = L.need;
    var clr = el("button", "tsbtn tsclr", "✕ " + L.clr); clr.type = "button"; clr.title = L.clr;
    clr.addEventListener("click", function (ev) { ev.stopPropagation(); on.dec = on.cat = on.fc = false; showFc(false); paint(); });
    bar.appendChild(el("span", "tshint", L.hint)); bar.appendChild(clr); paint();
    wrap.appendChild(bar); wrap.ctl = ctl;
    return wrap;
  }
  var NS = "http://www.w3.org/2000/svg";
  var STROKE = {
    pin: [["path", { d: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" }], ["circle", { cx: 12, cy: 10, r: 2.5 }], ["path", { d: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 6.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z", "fill-rule": "evenodd", "class": "pin-full" }]],   /* pin-full: punxa plena amb el forat de la mateixa mida que el cercle */
    tap: [["path", { d: "M10 10l10 4-4.5 1.5L14 20z" }], ["path", { d: "M10 3v2.5M3 10h2.5M5 5l1.8 1.8M15 5l-1.8 1.8M5 15l1.8-1.8" }]],   /* cursor que clica */
    mail: [["rect", { x: 3, y: 5, width: 18, height: 14, rx: 2 }], ["path", { d: "M3 7l9 6 9-6" }]],
    copy: [["rect", { x: 9, y: 9, width: 11, height: 11, rx: 2 }], ["path", { d: "M5 15V5a2 2 0 0 1 2-2h10" }]],
    download: [["path", { d: "M12 4v11M7 10l5 5 5-5M5 20h14" }]],
    linkedin: [["rect", { x: 3, y: 3, width: 18, height: 18, rx: 3 }], ["path", { d: "M8 11v6M8 7.6v.01M12 17v-6M12 13.5c0-1.4 1-2.5 2.5-2.5S17 12.1 17 13.5V17" }]],
    travel: [["circle", { cx: 12, cy: 12, r: 9 }], ["path", { d: "M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" }]],
    licence: [["rect", { x: 3, y: 5, width: 18, height: 14, rx: 2 }], ["circle", { cx: 8.5, cy: 11, r: 2 }], ["path", { d: "M5.5 16c.6-1.4 1.7-2 3-2s2.4.6 3 2M14 10h4M14 13.5h4" }]],
    car: [["path", { d: "M5 16H3v-3.2c0-.6.4-1.1 1-1.2l2.2-.5L9 7.6c.3-.4.7-.6 1.2-.6h4.3c.5 0 1 .2 1.3.6l2.7 3.4 1.6.5c.5.2.9.6.9 1.2V16h-2M9.5 16h5M6.2 11.100h12.3M12 7v4" }], ["circle", { cx: 7.2, cy: 16, r: 2.1 }], ["circle", { cx: 16.8, cy: 16, r: 2.1 }]],
    plane: [["rect", { x: 3, y: 8, width: 18, height: 12, rx: 2 }], ["path", { d: "M9 8V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V8M8 8v12M16 8v12" }]],
    camera: [["path", { d: "M4 8h3l1.5-2.5h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" }], ["circle", { cx: 12, cy: 13, r: 3.5 }]],
    mountain: [["path", { d: "M3 19 9.5 7l4 7 2.5-4 5 9zM7.5 10.7l2 1.6 1.9-1.4" }]]
  };
  function sicon(name) {
    var s = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    STROKE[name].forEach(function (p) {
      var n = document.createElementNS(NS, p[0]);
      Object.keys(p[1]).forEach(function (k) { n.setAttribute(k, p[1][k]); });
      s.appendChild(n);
    });
    return s;
  }
  var FILL = {
    solo: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z",
    /* la persona de darrere, una mica més petita i amb el cap sencer (retallat, a 12 px semblava trencat) */
    group: "M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM1.5 20V19C1.5 15.5 4.5 13.5 8 13.5S14.5 15.5 14.5 19V20zM17 12a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8zM16.6 20V19C16.6 17.3 16.2 15.9 15.3 14.7C14.95 14.2 15.3 13.6 15.9 13.6H17C20.2 13.6 22.6 15.6 22.6 19V20z"
  };
  function icon(name) {
    var s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    p.setAttribute("d", FILL[name]); s.appendChild(p);
    return s;
  }
  function isSolo(t) { return t === 1; }
  function isFeatured(id) { return (D.person.featured || []).some(function (f) { return f.id === id; }); }
  function lv(p) { return p.level === "Grau" ? "grau" : p.level === "Pràctiques" ? "prac" : "master"; }
  function levelTag(level) { return el("span", "tag " + (level === "Grau" ? "lvl-grau" : "lvl-master"), level === "Grau" ? U("grau") : U("master")); }
  function yl(y) { var same = D.projects.filter(function (p) { return p.year === y; }); return same.length && same.every(function (p) { return p.ongoing; }) ? T({ ca: "En curs", es: "En curso", en: "Ongoing" }) : String(y); }
  function yearTag(y) { var t = el("span", "tag year", yl(y)); t.setAttribute("data-year", y); return t; }
  function teamTag(team) {
    var solo = isSolo(team), t = el("span", "tag " + (solo ? "solo" : "group"));
    t.appendChild(icon(solo ? "solo" : "group"));
    t.appendChild(document.createTextNode(solo ? U("solo") : (typeof team === "number" ? U("groupOf") + team : U("group"))));
    return t;
  }
  function decos(types) {
    var d = el("span", "decos");
    (types || []).forEach(function (t) { d.appendChild(el("span", "deco " + t)); });
    return d;
  }
  function score(item) { return (item.scores && (item.scores[profile] != null ? item.scores[profile] : item.scores.all)) || 0; }
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  var visible = D.projects.filter(function (p) { return !p.hidden; });
  var current = [];   // llista filtrada i ordenada que es veu ara
  var irrel = {};     // llibres poc rellevants per al perfil triat (es mostren apagats, a la dreta)
  var toastTimer;
  function toast(msg, ms) {
    var t = $("toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, ms || 1800);
  }

  /* ============ IDIOMA ============ */
  var langBox = $("lang");
  ["ca", "es", "en"].forEach(function (l) {
    var b = el("button", null, l.toUpperCase());
    b.type = "button"; b.dataset.v = l;
    b.setAttribute("aria-label", { ca: "Català", es: "Castellano", en: "English" }[l]);
    b.addEventListener("click", function () { setLang(l); });
    langBox.appendChild(b);
  });
  var langPill = el("span", "lang-pill"); langPill.setAttribute("aria-hidden", "true"); langBox.insertBefore(langPill, langBox.firstChild); langBox.classList.add("sl");
  function moveLangPill(anim) {
    var cur = langBox.querySelector('button[data-v="' + lang + '"]'); if (!cur || !cur.offsetWidth) return;
    if (!anim) langPill.style.transition = "none";
    langPill.style.width = cur.offsetWidth + "px"; langPill.style.height = cur.offsetHeight + "px"; langPill.style.transform = "translate(" + cur.offsetLeft + "px," + cur.offsetTop + "px)";
    if (!anim) { void langPill.offsetWidth; langPill.style.transition = ""; }
  }
  /* si la pàgina es carrega estreta (selector amagat) i després s'eixampla, la píndola no tenia mida i l'idioma triat quedava blanc sobre blanc */
  if (window.ResizeObserver) new ResizeObserver(function () { var cur = langBox.querySelector('button[data-v="' + lang + '"]'); if (cur && cur.offsetWidth && (langPill.style.width !== cur.offsetWidth + "px" || langPill.style.transform.indexOf("(" + cur.offsetLeft + "px") < 0)) moveLangPill(false); }).observe(langBox);
  var langFirst = true;
  function setLang(l) {
    lang = l; store("portfoli-lang", l);
    var u = new URL(location.href);
    if (l === "ca") u.searchParams.delete("l"); else u.searchParams.set("l", l);
    try { history.replaceState(null, "", u); } catch (e) {}
    var y0 = window.scrollY;   /* en canviar d'idioma la pàgina es torna a pintar: es recupera la posició de lectura (abans pujava ~72 px) */
    renderAll();
    if (window.__priming) return;   /* mesura inicial: no es toca el desplaçament (el navegador encara ha de restaurar-lo en recarregar) */
    window.scrollTo(0, y0); requestAnimationFrame(function () { window.scrollTo(0, y0); });
  }

  /* ============ PESTANYES ============ */
  function buildTabs() {
    var nav = clear($("tabs"));
    TABS.forEach(function (id) {
      var a = el("a", null, U("tabs")[id]); a.href = "#" + id; a.dataset.t = id;
      nav.appendChild(a);
    });
  }
  function route(keepScroll) {
    var h = decodeURIComponent(location.hash.slice(1)), anchor = null;
    if (TABS.indexOf(h) < 0) { anchor = h && $(h) ? h : null; h = "inici"; }
    tab = h;
    document.querySelectorAll(".view").forEach(function (v) { v.hidden = v.dataset.tab.split(" ").indexOf(tab) < 0; });
    // Experiència ⇄ Formació: la mateixa línia temporal; l'eix llisca d'un costat a l'altre
    var m = tab === "formacio" ? "edu" : "exp";
    var changed = $("ct").className.indexOf("mode-" + m) < 0 && $("ct").className.indexOf("mode-") >= 0;
    $("ct").className = "ct mode-" + m + (changed ? " swap" : "");   /* al mòbil les files entren lliscant (CSS .swap); a l'ordinador llisca l'eix */
    if (changed) setTimeout(function () { $("ct").classList.remove("swap"); }, 700);
    document.querySelectorAll(".ct-tab").forEach(function (a) { a.setAttribute("aria-current", String(a.dataset.m === m)); });
    $("ct-intro").textContent = T(CT_INTRO[m]); var ci = $("ct-intro"); ci.className = "ct-intro m-" + m; void ci.offsetWidth; ci.className += " wp";
    document.querySelectorAll("#tabs a").forEach(function (a) {
      if (a.dataset.t === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.body.classList.toggle("home", tab === "inici");
    document.title = D.person.name + " · " + (tab === "inici" ? U("portfolio") : U("tabs")[tab]) + (company ? " · " + company : "");
    var act = document.querySelector("#tabs a[aria-current]");
    if (act && act.scrollIntoView) act.scrollIntoView({ block: "nearest", inline: "nearest" });
    if (keepScroll !== true) { if (anchor) $(anchor).scrollIntoView(); else window.scrollTo(0, 0); }
    onScroll();
  }
  window.addEventListener("hashchange", function () { route(); });
  function go(id) { if (location.hash !== "#" + id) location.hash = id; else route(); }

  /* ============ PORTADA: el nom s'encongeix en baixar i apareix la resta ============ */
  var root = document.documentElement, ticking = false, counted = false;
  function measure() { root.style.setProperty("--tbh", $("topbar").offsetHeight + "px"); }
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var h = $("hero"), st = h.querySelector(".stage");
      /* el 40svh extra de la portada (CSS) és "temps de pausa" amb totes les dades visibles: no compta per a l'animació */
      var range = Math.max(1, h.offsetHeight - st.offsetHeight - window.innerHeight * 0.4);
      var p = tab === "inici" ? Math.min(1, Math.max(0, window.scrollY / range)) : 1;
      root.style.setProperty("--p", p.toFixed(3));
      /* --q: 0 mentre la portada és quieta amb totes les dades; puja a 1 quan comença a marxar i apareix el blanc (la fletxa s'esvaeix) */
      var q = tab === "inici" ? Math.min(1, Math.max(0, (window.scrollY - (h.offsetHeight - st.offsetHeight) + window.innerHeight * 0.15) / (window.innerHeight * 0.25))) : 1;
      root.style.setProperty("--q", q.toFixed(3));
      var rev = p > 0.75;   /* es pot clicar quan ja es veuen (apareixen entre 0,48 i 0,95) */
      document.body.classList.toggle("revealed", rev);
      document.body.classList.toggle("past-hero", tab !== "inici" || $("name").getBoundingClientRect().bottom < $("topbar").offsetHeight);
      if (rev && hero === "b" && !counted) { counted = true; countUp(); }
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { measure(); onScroll(); });
  /* ----- portada: tres posicions (nom · descripció · tot). Cada lliscada n'avança una; a partir de la tercera el desplaçament és lliure ----- */
  (function () {
    var anim = 0, from = 0, touch = null, quiet = 0, idle = 0;
    function stops() {
      var h = $("hero"), st = h.querySelector(".stage"), r = Math.max(1, h.offsetHeight - st.offsetHeight - window.innerHeight * 0.4);
      return [0, Math.round(r * 0.41), Math.ceil(r)];
    }
    function on() { return tab === "inici" && !$("inici").hidden && !document.querySelector("#topbar.nav-open, #topbar.lang-open"); }
    function run(to, dur) {
      cancelAnimationFrame(anim);
      var y0 = window.scrollY, t0 = null, ms = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : dur || 600; from = to;
      anim = requestAnimationFrame(function f(t) {
        if (t0 === null) t0 = t;
        var k = Math.min(1, (t - t0) / ms), e = (1 - Math.cos(Math.PI * k)) / 2;   /* corba suau: la punta de velocitat és la meitat que amb la cúbica */
        window.scrollTo({ top: y0 + (to - y0) * e, left: 0, behavior: "instant" });
        anim = k < 1 ? requestAnimationFrame(f) : 0;
      });
    }
    function next(dir) {   /* posició a la qual porta una lliscada, o null si el desplaçament ha de ser el normal */
      if (!on()) return null;
      var S = stops(), y = window.scrollY, i;
      if (dir > 0) { for (i = 0; i < 3; i++) if (S[i] > y + 4) return S[i]; return null; }
      if (y > S[2] + 4) return null;
      for (i = 2; i >= 0; i--) if (S[i] < y - 4) return S[i];
      return null;
    }
    window.addEventListener("wheel", function (e) {
      if (e.ctrlKey || !e.deltaY || !on()) return;
      var now = e.timeStamp, fresh = now - quiet > 180, to = next(e.deltaY > 0 ? 1 : -1);
      if (anim) { quiet = now; e.preventDefault(); return; }
      if (to === null) return;
      e.preventDefault(); quiet = now;
      if (fresh) run(to);   /* un gest (encara que la rodeta o el trackpad enviïn molts avisos) = una posició */
    }, { passive: false });
    window.addEventListener("touchstart", function (e) { touch = e.touches.length === 1 ? { y: e.touches[0].clientY, x: e.touches[0].clientX, done: false, mine: null } : null; }, { passive: true });
    window.addEventListener("touchmove", function (e) {
      if (!touch || e.touches.length !== 1) return;
      var dy = touch.y - e.touches[0].clientY, dx = touch.x - e.touches[0].clientX;
      if (touch.mine === null) { if (!dy || Math.abs(dx) > Math.abs(dy)) return; touch.mine = anim !== 0 || next(dy > 0 ? 1 : -1) !== null; }
      if (!touch.mine) return;
      if (e.cancelable) e.preventDefault();
      if (!touch.done && !anim && Math.abs(dy) > 24) { var to = next(dy > 0 ? 1 : -1); if (to !== null) { touch.done = true; run(to); } }
    }, { passive: false });
    window.addEventListener("touchend", function () { touch = null; settle(); }, { passive: true });
    window.addEventListener("keydown", function (e) {
      var dir = e.key === "ArrowDown" || e.key === "PageDown" || e.key === " " ? 1 : e.key === "ArrowUp" || e.key === "PageUp" ? -1 : 0;
      if (e.key === " " && e.shiftKey) dir = -1;
      if (!dir || e.ctrlKey || e.metaKey || e.altKey || (e.target.closest && e.target.closest("input, textarea, select, button, a"))) return;
      var to = next(dir); if (to === null) return;
      e.preventDefault(); if (!anim) run(to);
    });
    /* la fletxa: primer porta a la portada amb totes les dades; des d'allà, l'enllaç de sempre a «Sobre mi» */
    document.querySelector("#hero .scroll-hint").addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || !on()) return;
      var end = stops()[2];
      if (window.scrollY >= end - 4) return;
      e.preventDefault(); if (!anim || from !== end) run(end, 800);
    });
    /* barra de desplaçament o inèrcia des de més avall: si queda a mitges, va a la posició següent en el sentit que anava */
    function settle() {
      clearTimeout(idle);
      idle = setTimeout(function () {
        if (anim || touch || !on()) return;
        var S = stops(), y = window.scrollY;
        if (y >= S[2] - 4) { from = S[2]; return; }
        if (S.some(function (v) { return Math.abs(v - y) <= 4; })) { from = y; return; }
        var to = next(y > from ? 1 : -1); if (to !== null) run(to);
      }, 220);
    }
    window.addEventListener("scroll", settle, { passive: true });
    window.addEventListener("hashchange", function () { cancelAnimationFrame(anim); anim = 0; from = 0; });
  })();
  // la capçalera pot créixer després del primer pintat (al mòbil es veia una ratlla a dalt de la portada)
  if (window.ResizeObserver) new ResizeObserver(function () { measure(); }).observe($("topbar"), { box: "border-box" });
  // opció B: les xifres de la fitxa compten des de 0
  function countUp() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll("#stats dd").forEach(function (dd) {
      var m = dd.textContent.match(/^(\d+)(.*)$/);
      if (!m) return;
      var end = +m[1], rest = m[2], t0 = null;
      function step(t) {
        if (!t0) t0 = t;
        var k = Math.min(1, (t - t0) / 900);
        dd.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + rest;
        if (k < 1) requestAnimationFrame(step);
      }
      dd.textContent = "0" + rest; requestAnimationFrame(step);
    });
  }

  /* ============ INICI ============ */
  function renderHome() {
    $("tb-name").textContent = D.person.name;
    (function () { var t = T(D.person.title), i = t.lastIndexOf("·"), box = $("tb-title"); box.textContent = ""; if (i < 0) { box.textContent = t; return; } var first = document.createElement("span"); first.className = "tb-first"; first.textContent = t.slice(0, i + 1) + " "; box.appendChild(first); box.appendChild(document.createTextNode(t.slice(i + 1).trim())); })();
    $("hero-tag").textContent = "[ " + U("heroTag") + " ]";
    $("name").textContent = D.person.name;
    (function () { var tt = $("title"), pp = T(D.person.title).split(" \u00b7 "); tt.textContent = ""; if (pp.length < 2) { tt.textContent = pp[0]; return; } var a = el("span", "ht-a", pp[0]), s = el("span", "ht-sep", " \u00b7 "), b = el("span", "ht-b", pp.slice(1).join(" \u00b7 ")); tt.appendChild(a); tt.appendChild(s); tt.appendChild(b); })();
    $("tagline").textContent = T(D.person.tagline);
    var g = $("greeting"); g.hidden = !company;
    if (company) g.textContent = U("greeting") + company;
    /* la població va en una línia de text petita sota el títol (amb el mapa en passar-hi el ratolí); els botons queden en una sola fila */
    var hl = clear($("hero-loc"));
    if (D.person.location) {
      var lb = el("button", "loc-btn"); lb.appendChild(sicon("pin")); lb.appendChild(document.createTextNode(D.person.location));
      mapPopup(hl, lb, D.person.location, D.person.mapQuery || D.person.location);
    }
    renderContact($("contact"), "", true);
    renderContact($("contact-foot"), "-foot", true);   /* el mateix contacte al peu de totes les pestanyes */
    var st = clear($("stats"));
    (D.person.stats || []).forEach(function (s) {
      var d = el("div"); d.appendChild(el("dt", null, T(s.k)));
      d.appendChild(el("dd", null, s.v === "auto" ? String(visible.length) : T(s.v)));
      st.appendChild(d);
    });
    var ab0 = clear($("about-text")), tx0 = T(D.person.about), cut = tx0.indexOf(". ") + 1;   /* dues columnes: formació i experiència | perfil */
    (cut ? [tx0.slice(0, cut), tx0.slice(cut + 1)] : [tx0]).forEach(function (t, i) { if (i) ab0.appendChild(document.createTextNode(" ")); ab0.appendChild(el("span", null, t)); });
    var lk0 = clear($("about-look")), lt0 = D.person.looking ? T(D.person.looking) : "", c0 = lt0.indexOf(":") + 1;
    lk0.hidden = !lt0; if (lt0) { lk0.appendChild(el("b", null, lt0.slice(0, c0))); lk0.appendChild(document.createTextNode(lt0.slice(c0))); }
    var bd = clear($("badges"));
    (D.person.badges || []).forEach(function (x) {
      var li = el("li"); if (STROKE[x.icon]) li.appendChild(sicon(x.icon));
      li.appendChild(document.createTextNode(T(x.text))); bd.appendChild(li);
    });
    var ints = D.person.interests || [], ib = clear($("interests"));
    ints.forEach(function (x) { var li = el("li"); if (STROKE[x.icon]) li.appendChild(sicon(x.icon)); li.appendChild(document.createTextNode(T(x))); ib.appendChild(li); });
    $("interests-block").hidden = !ints.length;

    var fe = clear($("featured"));
    (D.person.featured || []).forEach(function (f) {
      var p = byId(f.id);
      if (!p || p.hidden) return;
      var b = el("button", "feat"); b.type = "button"; b.dataset.id = p.id; if (seen[p.id]) { b.classList.add("seen"); }
      var im = el("img"); im.src = T(f.img); im.alt = ""; b.appendChild(im);   /* sense «lazy»: dins del carrusel horitzontal el navegador no les carregava */
      var ft = el("span", "ft"), m = el("span", "meta");
      m.appendChild(levelTag(p.level)); m.appendChild(yearTag(p.year));
      ft.appendChild(m); ft.appendChild(res(el("b"), p.title));
      b.appendChild(ft);
      b.addEventListener("pointerenter", function () { warmDeck(p); });
      b.addEventListener("focus", function () { warmDeck(p); });
      b.addEventListener("click", function () {
        F.level = F.year = F.team = "all"; F.fav = false; setProfile("all"); openBook(p.id, "feat");
      });
      fe.appendChild(b);
    });
    /* mòbil: els destacats són un carrusel que es passa amb el dit; els punts diuen quin es veu */
    var dots = clear($("feat-dots"));
    Array.prototype.forEach.call(fe.children, function (c, k) {
      var d = el("button"); d.type = "button"; d.setAttribute("aria-label", String(k + 1));
      d.addEventListener("click", function () { fe.scrollTo({ left: c.offsetLeft - fe.offsetLeft - 16, behavior: "smooth" }); });
      dots.appendChild(d);
    });
    featDots();
    var ex = clear($("explore"));
    TABS.slice(1).forEach(function (id, i) {
      var a = el("a"); a.href = "#" + id;
      a.appendChild(el("span", "n", "0" + (i + 2)));
      a.appendChild(el("b", null, U("tabs")[id]));
      a.appendChild(el("span", null, U("tabDesc")[id].replace("%n", visible.length)));
      ex.appendChild(a);
    });
    var ul = clear($("others"));
    (D.person.others || []).forEach(function (o) {
      var li = el("li");
      li.appendChild(el("b", null, T(o.title)));
      if (o.org) li.appendChild(el("span", "org", o.org));
      if (o.period) li.appendChild(el("span", "when", typeof o.period === "string" ? o.period : T(o.period)));
      li.appendChild(el("p", null, T(o.text)));
      ul.appendChild(li);
    });
  }
  function featDots() {
    var fe = $("featured"), ds = $("feat-dots").children, n = fe.children.length;
    if (!n) return;
    var mid = fe.getBoundingClientRect().left + fe.clientWidth / 2, i = 0, best = 1e9;   /* la targeta més a prop del centre */
    Array.prototype.forEach.call(fe.children, function (c, k) { var r = c.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < best) { best = d; i = k; } });
    Array.prototype.forEach.call(ds, function (d, k) { d.classList.toggle("on", k === i); });
    $("feat-prev").disabled = i <= 0; $("feat-next").disabled = i >= n - 1;
  }
  function featGo(dir) {
    var fe = $("featured"), c = fe.children[0]; if (!c) return;
    var gap = parseFloat(getComputedStyle(fe).columnGap) || 12; fe.scrollBy({ left: dir * (c.offsetWidth + gap), behavior: "smooth" });
  }
  $("feat-prev").addEventListener("click", function () { featGo(-1); });
  $("feat-next").addEventListener("click", function () { featGo(1); });
  $("featured").addEventListener("scroll", featDots, { passive: true });
  window.addEventListener("resize", featDots); setTimeout(featDots, 0); setTimeout(featDots, 600);
  function byId(id) { return D.projects.filter(function (x) { return x.id === id; })[0]; }

  /* ----- contacte: mapa en passar el ratolí, correu i LinkedIn ----- */
  var mapClosers = [], mapSeq = 0;
  function closePops(e) { mapClosers.forEach(function (f) { f(e); }); }
  document.addEventListener("click", closePops); document.addEventListener("pointerdown", closePops);   /* pointerdown: Safari (iPhone) no envia «click» quan es toca una zona buida */
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePops({ target: document.documentElement }); });   /* Safari no dona el focus al botó clicat */
  document.addEventListener("pointerdown", function (e) { document.querySelectorAll(".sk-more-w").forEach(function (w) { if (w.contains(e.target)) return; var p = w.querySelector(".sk-more-pop"), b = w.querySelector(".sk-more"); if (p && !p.hidden) { p.hidden = true; if (b) b.setAttribute("aria-expanded", "false"); } }); });
  // Botó amb xinxeta + finestra de mapa (Google Maps) dins de "host"; "btn" ja ha de tenir el contingut visible
  function mapPopup(host, btn, label, q) {
    var pop = el("div", "map-pop"), id = "map-pop-" + (++mapSeq);
    btn.type = "button"; btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", id);
    btn.setAttribute("aria-label", label + " · " + U("mapShow"));
    pop.id = id; pop.hidden = true;
    var link = el("a", null, U("mapOpen"));
    link.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
    link.target = "_blank"; link.rel = "noopener";
    pop.appendChild(link);
    var loaded = false, hideT;
    var open = function () {
      clearTimeout(hideT);
      if (!loaded) {   // el mapa només es carrega el primer cop que s'obre
        var f = el("iframe");
        f.src = "https://www.google.com/maps?q=" + encodeURIComponent(q) + "&z=12&output=embed";
        f.title = U("mapTitle") + label; f.loading = "lazy";
        f.setAttribute("referrerpolicy", "no-referrer-when-downgrade");
        pop.insertBefore(f, link); loaded = true;
      }
      pop.hidden = false; btn.setAttribute("aria-expanded", "true");
    };
    var close = function () { pop.hidden = true; btn.setAttribute("aria-expanded", "false"); };
    var closeSoon = function () { clearTimeout(hideT); hideT = setTimeout(close, 280); };
    var hov = function (e) { return e.pointerType === "mouse" && window.innerWidth > 760; };
    host.addEventListener("pointerenter", function (e) { if (hov(e)) open(); });
    host.addEventListener("pointerleave", function (e) { if (hov(e)) closeSoon(); });
    btn.addEventListener("click", function () { if (window.innerWidth <= 760 && !pop.hidden) close(); else open(); });
    host.addEventListener("focusout", function (e) { if (!host.contains(e.relatedTarget)) closeSoon(); });
    host.addEventListener("keydown", function (e) { if (e.key === "Escape") { close(); btn.focus(); } });
    mapClosers = mapClosers.filter(function (f) { return f.host.isConnected; });
    var cf = function (e) { if (!host.contains(e.target)) close(); }; cf.host = host; mapClosers.push(cf);
    host.appendChild(btn); host.appendChild(pop);
  }
  /* box: llista on es dibuixa (portada o peu de pàgina); sfx: sufix perquè els id dels menús no es repeteixin */
  function renderContact(box, sfx, noLoc) {   /* noLoc: sense la població (al peu de pàgina no hi surt) */
    var c = clear(box || $("contact")), ct = D.person.contact; sfx = sfx || "";
    if (D.person.location && !noLoc) {
      var li = el("li"), btn = el("button", "cbtn");
      btn.appendChild(sicon("pin")); btn.appendChild(document.createTextNode(D.person.location));
      mapPopup(li, btn, D.person.location, D.person.mapQuery || D.person.location);
      c.appendChild(li);
    }
    if (ct.email) {
      /* clic al correu: menú per triar com escriure. Un enllaç mailto: sol no fa res si l'ordinador no té cap programa de correu configurat
         (passa molt amb qui fa servir Gmail o Outlook al navegador), per això s'ofereixen també Gmail, Outlook i copiar l'adreça. */
      var li2 = el("li"), a = el("button", "cbtn"), mp = el("div", "map-pop mail-pop"), sub = encodeURIComponent(U("mailSubject")), to = encodeURIComponent(ct.email);
      a.type = "button"; a.title = U("mailTo"); a.setAttribute("aria-label", U("mailTo") + ": " + ct.email);
      a.setAttribute("aria-expanded", "false"); a.setAttribute("aria-haspopup", "true");
      a.appendChild(sicon("mail")); a.appendChild(el("span", "ct-full", ct.email)); a.appendChild(el("span", "ct-short", lang === "en" ? "Email" : lang === "es" ? "Correo" : "Correu"));
      mp.hidden = true; mp.id = "mail-pop" + sfx;  a.setAttribute("aria-controls", mp.id);
      function mclose() { mp.hidden = true; a.setAttribute("aria-expanded", "false"); }
      [["Gmail", "https://mail.google.com/mail/?view=cm&fs=1&to=" + to + "&su=" + sub],
       ["Outlook", "https://outlook.office.com/mail/deeplink/compose?to=" + to + "&subject=" + sub],
       [U("mailApp"), "mailto:" + ct.email + "?subject=" + sub]].forEach(function (o) {
        var l = el("a", null, o[0]); l.href = o[1];
        if (o[1].indexOf("http") === 0) { l.target = "_blank"; l.rel = "noopener"; }
        l.addEventListener("click", mclose); mp.appendChild(l);
      });
      var cp = el("button", null); cp.type = "button"; cp.appendChild(sicon("copy")); cp.appendChild(document.createTextNode(U("copy")));
      cp.addEventListener("click", function () {
        var done = function () { toast(U("copied")); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ct.email).then(done, function () { fallbackCopy(ct.email); done(); });
        else { fallbackCopy(ct.email); done(); }
        mclose();
      });
      mp.appendChild(cp);
      function mfit() {   /* al mòbil el menú, centrat sota el botó, sortia de la pantalla: es desplaça cap endins i la punta es queda sobre el botó */
        mp.style.marginLeft = ""; mp.style.removeProperty("--ax");
        var r = mp.getBoundingClientRect(), W = document.documentElement.clientWidth, dx = r.left < 8 ? 8 - r.left : r.right > W - 8 ? W - 8 - r.right : 0;
        if (dx) { mp.style.marginLeft = dx + "px"; mp.style.setProperty("--ax", -dx + "px"); }
      }
      a.addEventListener("click", function () { var o = mp.hidden; mp.hidden = !o; a.setAttribute("aria-expanded", String(o)); if (o) { mfit(); mp.querySelector("a").focus({ preventScroll: true }); } });
      li2.addEventListener("keydown", function (e) { if (e.key === "Escape") { mclose(); a.focus(); } });
      mapClosers = mapClosers.filter(function (f) { return f.host.isConnected; });
      var mc = function (e) { if (!li2.contains(e.target)) mclose(); }; mc.host = li2; mapClosers.push(mc);
      li2.appendChild(a); li2.appendChild(mp); c.appendChild(li2);
    }
    if (ct.linkedin) {
      var li3 = el("li"), a3 = el("a", "cbtn");
      a3.href = ct.linkedin; a3.target = "_blank"; a3.rel = "noopener";
      a3.appendChild(sicon("linkedin"));
      a3.appendChild(el("span", "ct-full", ct.linkedin.replace(/^https?:\/\/(www\.)?/, ""))); a3.appendChild(el("span", "ct-short", "LinkedIn"));
      li3.appendChild(a3); c.appendChild(li3);
    }
    if (T(ct.cv)) {   /* CV en l'idioma de la web; s'obre en una pestanya nova per veure'l abans de baixar-lo */
      var li4 = el("li"), a4 = el("a", "cbtn cv-btn");
      a4.href = T(ct.cv); a4.target = "_blank"; a4.rel = "noopener"; a4.type = "application/pdf";
      a4.appendChild(sicon("download")); a4.appendChild(el("span", "ct-full", U("cvBtn"))); a4.appendChild(el("span", "ct-short", "CV"));
      li4.appendChild(a4); c.appendChild(li4);
    }
  }
  function fallbackCopy(text) {
    var t = el("textarea"); t.value = text; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
    document.body.appendChild(t); t.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(t);
  }

  /* ============ AVIÓ: en passar per sobre d'una fila amb foto, surt per la dreta del text, fa 3 loops per la pàgina i aterra a l'esquerra; llavors surt la foto ============ */
  function makePlane(cls) {
    var s = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", "0 0 36 26"); s.setAttribute("class", cls); s.setAttribute("aria-hidden", "true");
    [["35,13 3,1 9,13 3,25", "#d1322f", "#1b2430", "1.4"], ["30,13 12,5.5 16,13 12,20.5", "#ffffff", "none", "0"], ["24,13 15,9.5 18,13 15,16.5", "#2b4fbf", "none", "0"]].forEach(function (p) {
      var n = document.createElementNS(NS, "polygon");
      n.setAttribute("points", p[0]); n.setAttribute("fill", p[1]); n.setAttribute("stroke", p[2]); n.setAttribute("stroke-width", p[3]); n.setAttribute("stroke-linejoin", "round");
      s.appendChild(n);
    });
    return s;
  }
  function planeTrack(S, E, tr, rr) {   /* camí: surt del títol, travessa el text cap a la dreta, gir en U, 2 loops cap a l'esquerra (un dins la targeta, un fora), baixada i aterratge a E mirant a la dreta */
    var N = 300, XMAX = window.innerWidth - 40, R = 34, r1 = 38, drift = 1.5 * R;
    var y0 = Math.min(S.y - 60, Math.max(2 * R + 30, S.y - 100)); r1 = (S.y - y0) / 2;   /* el gir en U acaba exactament a l'alçada de vol: sense «S» */
    var Tx = Math.min(tr.right - 6, XMAX - r1);
    var P = [], i;
    function bez(a, b, c, d) { for (var n = 1; n <= 40; n++) { var t = n / 40, m = 1 - t; P.push([m * m * m * a[0] + 3 * m * m * t * b[0] + 3 * m * t * t * c[0] + t * t * t * d[0], m * m * m * a[1] + 3 * m * m * t * b[1] + 3 * m * t * t * c[1] + t * t * t * d[1]]); } }
    function loop(cx) { for (var i = 1; i <= 60; i++) { var f = i / 60, ph = 2 * Math.PI * f; P.push([cx - R * Math.sin(ph) - drift * f, y0 - R + R * Math.cos(ph)]); } }
    P.push([S.x, S.y]); P.push([Tx, S.y]);
    for (i = 1; i <= 40; i++) { var th = Math.PI * i / 40; P.push([Tx + r1 * Math.sin(th), S.y - r1 * (1 - Math.cos(th))]); }   /* mitja volta a l'extrem dret */
    var x1 = Math.max(rr.left + 40 + R + drift, tr.left + (Tx - tr.left) * 0.5);   /* loop 1: dins la targeta */
    P.push([x1, y0]); loop(x1);
    var x2 = Math.min(E.x + 20 + drift, x1 - drift - 2 * R - 20);   /* loop 2: a l'esquerra de la targeta */
    P.push([x2 + drift, y0]); P.push([x2, y0]); loop(x2);
    var xe = x2 - drift, r2 = (E.y - y0) / 2;
    P.push([E.x, y0]);   /* mitja volta suau (esquerra → baix → dreta) fins a aterrar a E mirant a la dreta */
    for (i = 1; i <= 40; i++) { var t2 = Math.PI * i / 40; P.push([E.x - r2 * Math.sin(t2), y0 + r2 - r2 * Math.cos(t2)]); }
    var cum = [0], total = 0;
    for (i = 1; i < P.length; i++) { total += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); cum.push(total); }
    var out = [], seg = 1, prev = null, mx = -1e9, vmax = 1 / 0.825;
    for (i = 0; i <= N; i++) {
      var s = i / N, d = (s < 0.15 ? vmax * s * s / 0.3 : s > 0.8 ? 1 - vmax * (1 - s) * (1 - s) / 0.4 : vmax * (s - 0.075)) * total;   /* perfil de velocitat: accelera molt ràpid el primer 15 %, creuer, i frena només el darrer 20 % per aterrar */
      while (seg < P.length - 1 && cum[seg] < d) seg++;
      var span = cum[seg] - cum[seg - 1] || 1, t = Math.max(0, Math.min(1, (d - cum[seg - 1]) / span));
      var a = Math.atan2(P[seg][1] - P[seg - 1][1], P[seg][0] - P[seg - 1][0]) * 180 / Math.PI;
      if (prev === null) prev = a; while (a - prev > 180) a -= 360; while (a - prev < -180) a += 360;
      prev = a;
      var px = P[seg - 1][0] + (P[seg][0] - P[seg - 1][0]) * t;
      mx = Math.max(mx, px);
      out.push({ x: px, y: P[seg - 1][1] + (P[seg][1] - P[seg - 1][1]) * t, a: a, mx: mx });
    }
    return out;
  }
  function wirePlane(row, txt, idle) {
    var land = makePlane("xp-landed"), cur = null;
    row.appendChild(land);
    function clean() {
      if (!cur) return;
      cur.anim.cancel(); cur.rev.cancel(); cancelAnimationFrame(cur.raf); if (cur.el.parentNode) cur.el.parentNode.removeChild(cur.el); if (cur.tr.parentNode) cur.tr.parentNode.removeChild(cur.tr);
      window.removeEventListener("scroll", cur.skip, true); cur = null;
    }
    function end() { clean(); row.classList.remove("fly"); row.classList.add("landed"); }
    function stop() { clean(); row.classList.remove("fly", "landed"); }
    function start() {
      stop();
      var rr = row.getBoundingClientRect(), tr = txt.getBoundingClientRect(), ir = idle.getBoundingClientRect();
      var big = window.matchMedia && window.matchMedia("(min-width: 761px)").matches;
      /* la foto surt per sobre de la fila; si no hi cap (la fila és a dalt de la pantalla, sota el menú), surt per sota */
      (function () { var ph = row.querySelector(".xp-photo"), tbh = (document.getElementById("topbar") || {}).offsetHeight || 0, need = (ph && ph.offsetHeight) || Math.min(440, rr.width * .92) * .75 + 12; row.classList.toggle("photo-below", rr.top - tbh - 8 < need && innerHeight - rr.bottom > rr.top - tbh); })();
      if (!row.animate || !big || window.matchMedia("(prefers-reduced-motion: reduce)").matches || tr.left - rr.left < 60) { row.classList.add("landed"); return; }   /* sense animació: text i foto surten directament */
      var cy = rr.top + rr.height / 2, S = { x: ir.left + ir.width / 2, y: cy }, E = { x: rr.left - 34, y: cy };
      land.style.left = (E.x - rr.left - 21) + "px"; land.style.top = (E.y - rr.top - 15) + "px";
      var track = planeTrack(S, E, tr, rr), n = track.length - 1;
      /* si el vol (amb els loops) sortiria per sota del menú de dalt, no té sentit animar-lo: l'avió apareix aterrat i la foto surt directament */
      var tbh2 = (document.getElementById("topbar") || {}).offsetHeight || 0, minY = Infinity; track.forEach(function (p) { if (p.y < minY) minY = p.y; });
      if (minY - 18 < tbh2) { row.classList.add("landed"); return; }
      var el = makePlane("xp-plane"); document.body.appendChild(el);
      var frames = track.map(function (p, i) { return { offset: i / n, transform: "translate(" + (p.x - 21).toFixed(1) + "px," + (p.y - 15).toFixed(1) + "px) rotate(" + p.a.toFixed(1) + "deg)" }; });
      var reveal = track.map(function (p, i) { var f = Math.max(0, Math.min(1, (p.mx - 14 - tr.left) / (tr.width || 1))); return { offset: i / n, clipPath: "inset(0 " + ((1 - f) * 100).toFixed(1) + "% 0 0)" }; });
      var dur = 3000;
      var anim = el.animate(frames, { duration: dur, easing: "linear", fill: "forwards" });
      var rev = txt.animate(reveal, { duration: dur, easing: "linear", fill: "forwards" });
      var tr2 = document.createElementNS(NS, "svg"), K = 26, STEP = 2, OFF = [-7, 7], segs = [];   /* 2 esteles fines (una per motor) que s'esvaeixen darrere l'avió */
      tr2.setAttribute("class", "xp-trail"); tr2.setAttribute("aria-hidden", "true");
      OFF.forEach(function (o, w) { for (var j = 0; j < K; j++) { var pth = document.createElementNS(NS, "path"); pth.setAttribute("fill", "none"); pth.setAttribute("stroke-linecap", "round"); pth.setAttribute("stroke", "#a9b3c4"); pth.setAttribute("stroke-opacity", (1 * Math.pow(1 - j / K, 1.1)).toFixed(2)); pth.setAttribute("stroke-width", (4.8 - 3.4 * j / K).toFixed(1)); tr2.appendChild(pth); segs.push({ p: pth, o: o, j: j }); } });
      document.body.appendChild(tr2);
      cur = { el: el, anim: anim, rev: rev, skip: end, tr: tr2, raf: 0 };
      (function tick() {
        if (!cur || cur.anim !== anim) return;
        var k0 = Math.min(n, Math.max(0, Math.floor((anim.currentTime || 0) / dur * n)));
        segs.forEach(function (s) {
          var a0 = Math.max(0, k0 - (s.j + 1) * STEP), a1 = Math.max(0, k0 - s.j * STEP);
          if (a1 <= a0) { s.p.setAttribute("d", ""); return; }
          var A = track[a0], B = track[a1], ra = A.a * Math.PI / 180, rb = B.a * Math.PI / 180;
          s.p.setAttribute("d", "M" + (A.x - s.o * Math.sin(ra)).toFixed(1) + " " + (A.y + s.o * Math.cos(ra)).toFixed(1) + " L" + (B.x - s.o * Math.sin(rb)).toFixed(1) + " " + (B.y + s.o * Math.cos(rb)).toFixed(1));
        });
        cur.raf = requestAnimationFrame(tick);
      })();
      anim.onfinish = end;
      window.addEventListener("scroll", end, true);   /* si es fa scroll, l'avió aterra al moment */
      row.classList.add("fly");
    }
    /* tàctil (iPad): l'avió surt en tocar la fila; els mouseenter/focus emulats just després del toc s'ignoren */
    var lastTouch = 0;
    row.addEventListener("pointerdown", function (e) { if (e.pointerType === "touch") lastTouch = Date.now(); });   /* el focus emulat del toc arriba abans del pointerup */
    row.addEventListener("pointerup", function (e) { if (e.pointerType !== "touch") return; lastTouch = Date.now(); if (window.matchMedia("(max-width: 760px)").matches) { if (row.classList.contains("landed")) stop(); else start(); return; }   /* mòbil: un toc obre la foto, un altre la tanca */ if (!row.classList.contains("fly")) start(); });
    function hov() { if (Date.now() - lastTouch > 900) start(); }
    row.addEventListener("mouseenter", hov); row.addEventListener("focus", hov);
    row.addEventListener("mouseleave", stop); row.addEventListener("blur", stop);
  }

  /* finestres de fotos i vídeo: el focus es queda a dins i, en tancar, torna on era */
  var MW = { ca: ["Tancar", "Foto anterior", "Foto següent", "Tornar a veure el vídeo"], es: ["Cerrar", "Foto anterior", "Foto siguiente", "Volver a ver el vídeo"], en: ["Close", "Previous photo", "Next photo", "Replay the video"] };
  function mw(i) { return (MW[lang] || MW.ca)[i]; }
  function modalFocus(ov) {
    var back = document.activeElement, off = [].filter.call(document.body.children, function (n) { return n !== ov && !n.inert && n.tagName !== "SCRIPT"; });
    off.forEach(function (n) { n.inert = true; });
    document.documentElement.style.setProperty("--sbw", Math.max(0, window.innerWidth - document.body.getBoundingClientRect().width) + "px");
    ov.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var f = [].filter.call(ov.querySelectorAll("button, video[controls]"), function (b) { return b.offsetWidth && getComputedStyle(b).opacity !== "0"; }), i = f.indexOf(document.activeElement); if (!f.length) return;
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    });
    return function () { off.forEach(function (n) { n.inert = false; }); if (back && back.isConnected && back !== document.body) back.focus({ preventScroll: true }); };
  }
  /* ============ GALERIA: pila de fotos; en tocar la de dalt va al final de la pila i agafa un angle nou (-10°..+10°) ============ */
  /* ============ VÍDEO DEL BRAÇ ROBÒTIC: un braç (SVG) agafa un bloc, el porta al centre i el bloc es converteix en el vídeo ============ */
  function openVideo(g) {
    var title = T(g.title), running = true, raf = 0, t0 = 0, revealed = false;
    var ov = el("div", "gal-ov vid-ov"), box = el("div", "gal-box vid-wait"), st = el("div", "vid-stage");
    ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", title);
    var x = el("button", "gal-x", "\u00d7"); x.type = "button"; x.setAttribute("aria-label", mw(0));
    var cp = el("p", "gal-cap", title), by = el("p", "gal-by", T(g.cap || ""));
    var vid = document.createElement("video"); vid.className = "vid-el"; vid.src = g.src; vid.muted = true; vid.preload = "auto"; vid.setAttribute("playsinline", ""); st.appendChild(vid);
    var rep = el("button", "vid-replay", "\u21bb"); rep.type = "button"; rep.setAttribute("aria-label", mw(3)); st.appendChild(rep);
    function replay() { rep.classList.remove("show"); vid.currentTime = 0; var q = vid.play(); if (q && q.catch) q.catch(function () {}); }
    vid.addEventListener("ended", function () { rep.classList.add("show"); });   /* en acabar, el vídeo s'atura i es pot tornar a reproduir */
    rep.addEventListener("click", function (e) { e.stopPropagation(); replay(); });
    box.appendChild(x); box.appendChild(cp); box.appendChild(by); box.appendChild(st); ov.appendChild(box);
    var release = modalFocus(ov); document.body.appendChild(ov); document.body.classList.add("gal-open");
    var VW = window.innerWidth, VH = window.innerHeight, R = st.getBoundingClientRect(), TY = VH, TT = VH - (VW < 600 ? 46 : 64);   /* escena a pantalla completa, en píxels */
    var svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "vid-scene"); svg.setAttribute("viewBox", "0 0 " + VW + " " + VH); svg.setAttribute("width", VW); svg.setAttribute("height", VH); svg.setAttribute("aria-hidden", "true"); ov.appendChild(svg);
    function sv(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; }
    var defs = sv("defs", {}); var gr = sv("linearGradient", { id: "vgOr", x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    sv("stop", { offset: "0", "stop-color": "#f58a3c" }, gr); sv("stop", { offset: ".55", "stop-color": "#e8661a" }, gr); sv("stop", { offset: "1", "stop-color": "#c9500f" }, gr);
    
    var narrow = VW < 600, bw = narrow ? 28 : 40, pad = narrow ? 16 : 34, S = { x: Math.max(64, R.left - 120), y: TY - 96 };
    var bxs = (narrow ? [0, 0.5, 1].map(function (f) { var lo = S.x + 98, hi = VW - 30; return lo + (hi - lo) * f - bw / 2; }) : [0.2, 0.5, 0.8].map(function (f) { return R.left + R.width * f - bw / 2; })), cols = ["#2f6fd1", "#2fa05a", "#d1322f"], blocks = [];
    sv("rect", { x: bxs[0] - pad, y: TT, width: bxs[2] + bw + pad - (bxs[0] - pad), height: 64, rx: 4, fill: "#c9d0da" }); sv("rect", { x: bxs[0] - pad, y: TT, width: bxs[2] + bw + pad - (bxs[0] - pad), height: 5, fill: "#9aa5b3" });   /* taula petita */
    cols.forEach(function (c, i) { blocks.push(sv("rect", { x: bxs[i], y: TT - bw, width: bw, height: bw, rx: 3, fill: c, stroke: "rgba(0,0,0,.25)" })); });
    var target = blocks[2], pickX = bxs[2] + bw / 2;
    var C = { x: R.left + R.width / 2, y: R.top + R.height / 2 }, TL = 64;
    var far = Math.max(Math.hypot(pickX - S.x, TT - bw - 120 - TL - S.y), Math.hypot(C.x - S.x, C.y - 20 - TL - S.y)), L1 = Math.max(170, far * 0.66), L2 = L1;
    /* robot: base negra, columna taronja, braç i avantbraç cònics, juntes negres i ventosa */
    var arm = sv("g", { "class": "vid-arm" });
    sv("path", { d: "M" + (S.x - 52) + " " + TY + " L" + (S.x - 40) + " " + (TY - 38) + " L" + (S.x + 40) + " " + (TY - 38) + " L" + (S.x + 52) + " " + TY + " Z", fill: "#1d2026" }, arm);
    sv("rect", { x: S.x - 34, y: S.y - 8, width: 68, height: 70, rx: 16, fill: "url(#vgOr)", stroke: "#b8490f", "stroke-width": 2 }, arm);
    function limb(p1, p2, r1, r2) {
      var f = Math.atan2(p2.y - p1.y, p2.x - p1.x), nx = -Math.sin(f), ny = Math.cos(f);
      var a1 = [p1.x + nx * r1, p1.y + ny * r1], a2 = [p2.x + nx * r2, p2.y + ny * r2], b2 = [p2.x - nx * r2, p2.y - ny * r2], b1 = [p1.x - nx * r1, p1.y - ny * r1];
      return "M" + a1 + " L" + a2 + " A" + r2 + " " + r2 + " 0 0 0 " + b2 + " L" + b1 + " A" + r1 + " " + r1 + " 0 0 0 " + a1 + " Z";
    }
    var la = sv("path", { fill: "url(#vgOr)", stroke: "#b8490f", "stroke-width": 2, "stroke-linejoin": "round" }, arm), lb = sv("path", { fill: "url(#vgOr)", stroke: "#b8490f", "stroke-width": 2, "stroke-linejoin": "round" }, arm);
    var hl1 = sv("line", { stroke: "rgba(255,255,255,.3)", "stroke-width": 7, "stroke-linecap": "round" }, arm), hl2 = sv("line", { stroke: "rgba(255,255,255,.3)", "stroke-width": 5, "stroke-linecap": "round" }, arm);
    var caps = [30, 23, 15].map(function (r) { var c1 = sv("circle", { r: r * 0.66, fill: "#16181d" }, arm), c2 = sv("circle", { r: r * 0.28, fill: "#4a505a" }, arm); return [c1, c2, r]; });
    var tool = sv("g", {}, arm);
    sv("rect", { x: -11, y: 0, width: 22, height: 18, rx: 3, fill: "#3a3f48" }, tool); sv("rect", { x: -4, y: 18, width: 8, height: 18, fill: "#16181d" }, tool);
    var cup = sv("path", { d: "M-7 36 L7 36 L9 44 L13 50 L17 64 L-17 64 L-13 50 L-9 44 Z", fill: "#23272e", stroke: "#0e1014", "stroke-width": 1.5 }, tool);
    sv("line", { x1: -10, y1: 46, x2: 10, y2: 46, stroke: "#4a505a", "stroke-width": 1.5 }, tool); sv("line", { x1: -14, y1: 55, x2: 14, y2: 55, stroke: "#4a505a", "stroke-width": 1.5 }, tool);
    var held = sv("rect", { width: bw, height: bw, rx: 3, fill: "#d1322f", stroke: "rgba(0,0,0,.25)", opacity: 0 });
    var tri = sv("path", { d: "M-7 -10 L11 0 L-7 10 Z", fill: "#fff", opacity: 0 });
    function setArm(px, py, sq) {   /* (px,py) = punt de contacte de la ventosa; cinemàtica inversa de 2 segments amb el colze cap amunt */
      var wx0 = px, wy0 = py - TL, dx = wx0 - S.x, dy = wy0 - S.y, d = Math.min(Math.hypot(dx, dy), L1 + L2 - 1), a = Math.atan2(dy, dx);
      var b = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)))), th = a - b;
      var E = { x: S.x + L1 * Math.cos(th), y: S.y + L1 * Math.sin(th) }, W = { x: S.x + d * Math.cos(a), y: S.y + d * Math.sin(a) };
      la.setAttribute("d", limb(S, E, 28, 21)); lb.setAttribute("d", limb(E, W, 20, 13));
      var J = [S, E, W]; caps.forEach(function (c, i) { c[0].setAttribute("cx", J[i].x); c[0].setAttribute("cy", J[i].y); c[1].setAttribute("cx", J[i].x); c[1].setAttribute("cy", J[i].y); });
      function hl(h, p, q, r) { var f = Math.atan2(q.y - p.y, q.x - p.x), nx = -Math.sin(f) * r * 0.45, ny = Math.cos(f) * r * 0.45; h.setAttribute("x1", p.x + nx); h.setAttribute("y1", p.y + ny); h.setAttribute("x2", q.x + nx); h.setAttribute("y2", q.y + ny); }
      hl(hl1, { x: S.x, y: S.y }, E, 28); hl(hl2, E, W, 20);
      tool.setAttribute("transform", "translate(" + W.x.toFixed(1) + "," + (W.y + TL).toFixed(1) + ") scale(1," + (1 - 0.14 * sq) + ") translate(0," + (-TL) + ")");   /* la ventosa s'aixafa sense separar-se del bloc */
      return { x: W.x, y: W.y + TL };
    }
    var Y0 = TT - bw, UP = 120, P = [[0, S.x + far * 0.55, TT - 220, 0], [1000, pickX, Y0 - UP, 0], [650, pickX, Y0, 0], [350, pickX, Y0, 1], [650, pickX, Y0 - UP, 1], [1200, C.x, C.y - bw / 2, 1], [350, C.x, C.y - bw / 2, 1]];
    var TOTAL = 0; P.forEach(function (p, i) { if (i) TOTAL += p[0]; });
    var EXP = 800;
    function ease(k) { return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
    function showVideo() {
      running = false; cancelAnimationFrame(raf);
      svg.style.opacity = "0"; vid.style.opacity = "1"; st.classList.add("on"); box.classList.remove("vid-wait"); vid.style.cursor = "pointer";
      var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {});
    }
    function frame(now) {
      if (!running) return;
      if (!t0) t0 = now;
      var t = now - t0, acc = 0, i = 1;
      if (t < TOTAL) {
        while (i < P.length - 1 && t > acc + P[i][0]) { acc += P[i][0]; i++; }
        var k = ease(Math.min(1, (t - acc) / P[i][0])), a = P[i - 1], b = P[i];
        var tp = setArm(a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, i >= 3 ? 1 : 0);
        if (i >= 4) { target.setAttribute("opacity", 0); held.setAttribute("opacity", 1); held.setAttribute("x", tp.x - bw / 2); held.setAttribute("y", tp.y); }
        raf = requestAnimationFrame(frame); return;
      }
      var e = Math.min(1, (t - TOTAL) / EXP), q = ease(e), end = setArm(C.x, C.y - bw / 2, 1);   /* el bloc creix fins a ocupar tota la pantalla del vídeo */
      held.setAttribute("x", (end.x - bw / 2) + (R.left - (end.x - bw / 2)) * q); held.setAttribute("y", end.y + (R.top - end.y) * q);
      held.setAttribute("width", bw + (R.width - bw) * q); held.setAttribute("height", bw + (R.height - bw) * q); held.setAttribute("rx", 3 + 9 * q);
      arm.setAttribute("opacity", 1 - q);
      if (e >= 1) { showVideo(); return; }
      raf = requestAnimationFrame(frame);
    }
    function close() {
      running = false; cancelAnimationFrame(raf); try { vid.pause(); } catch (er) {}
      document.removeEventListener("keydown", key, true); if (ov.parentNode) ov.parentNode.removeChild(ov); document.body.classList.remove("gal-open"); release();
    }
    function key(e) { if (e.key === "Escape") { e.stopPropagation(); close(); } }
    x.addEventListener("click", close); ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
    st.addEventListener("click", function () { if (running) showVideo(); else if (vid.ended) replay(); else if (vid.paused) { var q = vid.play(); if (q && q.catch) q.catch(function () {}); } else vid.pause(); });   /* durant l'animació salta al vídeo; després pausa/reprèn */
    document.addEventListener("keydown", key, true); x.focus();
    setArm(P[0][1], P[0][2], 0);
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) showVideo(); else raf = requestAnimationFrame(frame);
  }  var GALOK = {}, GALST = {};   /* galeries: per on s han quedat les fotos i amb quin angle (es manté en canviar d idioma i en tornar-la a obrir) */
  function openGallery(g) {
    var gkey = g.photos.join("|");
    var cap = T(g.cap), list = g.photos.slice(), cards = [], order = [], busy = false;
    var ov = el("div", "gal-ov"), box = el("div", "gal-box"), stack = el("div", "gal-stack");
    ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", cap);
    var x = el("button", "gal-x", "×"); x.type = "button"; x.setAttribute("aria-label", mw(0));
    var cp = el("p", "gal-cap", ""), by = el("p", "gal-by", cap), hint = el("p", "gal-hint", { ca: "Toca la foto per passar-la", es: "Toca la foto para pasarla", en: "Tap the photo to pass it" }[lang] || "");
    function ang() { return (Math.random() * 10 - 5); }
    ov.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    function layout() { order.forEach(function (c, i) { c.el.style.zIndex = String(order.length - i); }); if (order[0]) cp.textContent = g.caps && g.caps[order[0].i] ? T(g.caps[order[0].i]) : ""; }
    list.forEach(function (src, i) {
      var c = { el: el("div", "gal-card"), a: ang(), i: i };
      var im = el("img"); im.src = src; im.alt = cap + " " + (i + 1); im.draggable = false; var fr = el("div", "gal-frame"); fr.appendChild(im); c.el.appendChild(fr);
      im.addEventListener("load", function () { fr.className = "gal-frame " + (im.naturalHeight > im.naturalWidth ? "v" : "h"); });
      im.addEventListener("error", function () { var k = order.indexOf(c); if (k >= 0) order.splice(k, 1); if (c.el.parentNode) c.el.parentNode.removeChild(c.el); layout(); });
      c.el.style.transform = "rotate(" + c.a.toFixed(1) + "deg)";
      c.el.addEventListener("click", function () { if (order[0] === c) pass(); });
      cards.push(c); order.push(c); stack.appendChild(c.el);
    });
    var sv = GALST[gkey];
    if (sv) { var byI = {}; cards.forEach(function (c) { byI[c.i] = c; }); var ord2 = sv.o.map(function (i) { return byI[i]; }).filter(Boolean); if (ord2.length === order.length) { order = ord2; order.forEach(function (c) { if (sv.a[c.i] != null) { c.a = sv.a[c.i]; c.el.style.transform = "rotate(" + c.a.toFixed(1) + "deg)"; } }); } }
    function save() { GALST[gkey] = { o: order.map(function (c) { return c.i; }), a: cards.reduce(function (m, c) { m[c.i] = c.a; return m; }, {}) }; }
    layout();
    function pass() {
      if (busy || order.length < 2) return; busy = true;
      var c = order[0];
      c.el.style.transform = "translate(64%, -6%) rotate(" + (c.a + 8).toFixed(1) + "deg)";   /* 1) la foto surt per la dreta */
      setTimeout(function () {
        order.shift(); order.push(c); c.a = ang(); layout(); save();   /* 2) passa per sota de la pila */
        c.el.style.transform = "rotate(" + c.a.toFixed(1) + "deg)";   /* 3) i s'hi col·loca amb un angle nou */
        setTimeout(function () { busy = false; }, 330);
      }, 300);
    }
    function back() {   /* foto anterior: l'última de la pila torna a dalt entrant per la dreta */
      if (busy || order.length < 2) return; busy = true;
      var c = order.pop(); order.unshift(c); c.a = ang(); layout(); save();
      c.el.style.transition = "none"; c.el.style.transform = "translate(64%, -6%) rotate(" + (c.a + 8).toFixed(1) + "deg)";
      void c.el.offsetWidth;   /* Safari: cal deixar pintar la posició inicial abans de tornar a activar la transició */
      requestAnimationFrame(function () { requestAnimationFrame(function () { c.el.style.transition = ""; c.el.style.transform = "rotate(" + c.a.toFixed(1) + "deg)"; }); });
      setTimeout(function () { busy = false; }, 400);
    }
    function close() { document.removeEventListener("keydown", key, true); if (ov.parentNode) ov.parentNode.removeChild(ov); document.body.classList.remove("gal-open"); release(); }
    function key(e) { if (e.key === "Escape") { e.stopPropagation(); close(); } else if ((e.key === "Enter" || e.key === " ") && e.target.tagName === "BUTTON") return; else if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") { e.preventDefault(); pass(); } else if (e.key === "ArrowLeft") { e.preventDefault(); back(); } }
    x.addEventListener("click", close);
    function ico(d) { var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("width", "20"); s.setAttribute("height", "20"); s.setAttribute("aria-hidden", "true"); var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); p.setAttribute("fill", "none"); p.setAttribute("stroke", "currentColor"); p.setAttribute("stroke-width", "2.4"); p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-linejoin", "round"); s.appendChild(p); return s; }
    x.textContent = ""; x.appendChild(ico("M6 6l12 12M18 6L6 18"));
    var pv = el("button", "gal-nav prev"), nx = el("button", "gal-nav next");
    pv.appendChild(ico("M15 5l-7 7 7 7")); nx.appendChild(ico("M9 5l7 7-7 7"));
    pv.type = nx.type = "button"; pv.setAttribute("aria-label", mw(1)); nx.setAttribute("aria-label", mw(2));
    pv.addEventListener("click", back); nx.addEventListener("click", pass);
    box.appendChild(pv); box.appendChild(nx);
    ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
    box.appendChild(x); box.appendChild(cp); box.appendChild(stack); box.appendChild(by); box.appendChild(hint); ov.appendChild(box);
    var release = modalFocus(ov); document.body.appendChild(ov); document.body.classList.add("gal-open"); document.addEventListener("keydown", key, true); x.focus();
  }

  /* dissuasió de descàrrega: sense menú contextual ni arrossegar a les imatges (no és una protecció real) */
  document.addEventListener("contextmenu", function (e) { if (e.target && e.target.tagName === "IMG") e.preventDefault(); });
  document.addEventListener("dragstart", function (e) { if (e.target && e.target.tagName === "IMG") e.preventDefault(); });

  /* ============ LÍNIA TEMPORAL ÚNICA: EXPERIÈNCIA I FORMACIÓ ============ */
  // Cada fila: [costat esquerre | eix | costat dret]. L'experiència va a l'esquerra i la formació a la dreta.
  // El costat actiu mostra la fitxa completa; l'altre, només una etiqueta curta apagada.
  function renderTrajectory() {
    var X = D.experience, org = X.org + " · " + X.place + " · " + T(X.role);
    var items = X.roles.map(function (r) {
      return { side: "exp", kind: "exp", end: r.end || "", title: T(r.title), period: T(r.period), org: X.org + " · " + X.place, orgTail: "", mapQuery: X.mapQuery, points: r.main ? null : r.did, role: r, tags: r.tags, label: T(X.role) };
    }).concat(D.education.map(function (e) {
      var k = e.kind || "master";
      return { side: "edu", kind: k, end: e.end || "", title: T(e.title), period: T(e.period), org: T(e.school), mapQuery: e.mapQuery, note: T(e.note), points: e.rows ? null : e.points, rows: e.rows, tags: e.tags, label: U(k === "course" ? "course" : k) };
    }));
    items.sort(function (a, b) { return a.end < b.end ? 1 : a.end > b.end ? -1 : (a.side === "edu" ? -1 : 1); });

    var ol = clear($("ct"));
    items.forEach(function (it) {
      var li = el("li", "row " + it.side + " " + it.kind);
      if (it.side === "exp") li.classList.add(it.end > "2025-01" ? "pm" : "pg");   /* pràctiques fetes durant el màster o durant el grau */
      var L = el("div", "side l"), A = el("div", "axis"), R = el("div", "side r");
      A.appendChild(el("span", "dot"));
      var full = el("div", "full"), h = el("div", "tl-head"), b = el("b", null, it.title);
      if (it.side === "exp") { b.appendChild(el("span", "kind-sp", " ")); b.appendChild(el("span", "kind", it.label)); }   /* formació: sense etiqueta, el títol ja ho diu; el nivell es veu pel color del marc */
      h.appendChild(b); h.appendChild(el("span", null, it.period)); full.appendChild(h);
      if (it.org) { var op = el("p", "org"); op.textContent = it.org + (it.orgTail ? " · " + it.orgTail : ""); full.appendChild(op); }   /* sense mapa: el mapa només és al contacte */
      if (it.note) full.appendChild(el("p", "note", it.note));
      if (it.rows && it.rows.length) {   /* formació: esquema d'etiqueta + descripció; si una fila té foto, surt en passar-hi per sobre */
        var eo = el("div", "xp-other xp-edu");
        it.rows.forEach(function (o) {
          var rw = el("div", "xp-row"); rw.appendChild(el("b", null, T(o.t))); var dp = res(el("p"), o.d); rw.appendChild(dp);
          var lks = (o.links || (o.link ? [{ id: o.link }] : [])).filter(function (L2) { return byId(L2.id); });   /* enllaços als llibrets dels projectes, com a xips sota el text */
          if (lks.length) {
            var lw = el("span", "xp-links"); rw.classList.add("has-links"); rw.appendChild(lw);
            lks.forEach(function (L2) {
              var lk = el("button", "xp-link"); lk.type = "button";
              var bi = document.createElementNS(NS, "svg"); bi.setAttribute("viewBox", "0 0 24 24"); bi.setAttribute("width", "14"); bi.setAttribute("height", "14"); bi.setAttribute("aria-hidden", "true");
              var bp = document.createElementNS(NS, "path"); bp.setAttribute("d", "M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5C4.7 19 4 18.300 4 17.500zM20 5.5C20 4.7 19.300 4 18.500 4H13v15h5.500c.8 0 1.500-.7 1.500-1.500z"); bp.setAttribute("fill", "none"); bp.setAttribute("stroke", "currentColor"); bp.setAttribute("stroke-width", "1.8"); bp.setAttribute("stroke-linejoin", "round"); bi.appendChild(bp);
              lk.appendChild(bi); lk.appendChild(el("span", null, L2.t ? T(L2.t) : { ca: "Veure el projecte", es: "Ver el proyecto", en: "View the project" }[lang] || "Veure el projecte"));
              lk.classList.add(byId(L2.id).level === "Grau" ? "lg" : "lm"); if (byId(L2.id).ongoing) { lk.classList.add("lo"); rw.classList.add("xp-ongoing"); } lk.addEventListener("click", function (ev) { ev.stopPropagation(); F.level = F.year = F.team = "all"; F.fav = false; setProfile("all"); openBook(L2.id, true); });
              lw.appendChild(lk);
            });
          }
          if (o.photo) {
            var im = el("img", "xp-photo"); im.src = o.photo; im.alt = T(o.t); im.loading = "lazy";
            im.addEventListener("error", function () { rw.classList.remove("has-photo"); rw.removeAttribute("tabindex"); if (im.parentNode) im.parentNode.removeChild(im); });
            rw.querySelector("b").appendChild(el("span", "xp-hint", { ca: "foto", es: "foto", en: "photo" }[lang] || "foto"));   /* etiqueta com a Cultura/Indústria; l'avió surt a la dreta d'aquesta etiqueta */
            var idle = makePlane("xp-idle"); rw.querySelector("b").appendChild(idle);
            rw.classList.add("has-photo"); rw.tabIndex = 0; rw.appendChild(im); wirePlane(rw, rw.querySelector("p"), idle);
          }
          if (o.gallery) {   /* clic: finestra amb la pila de fotos (només si la primera carrega) */
            var probe = new Image(), g0 = o.gallery.photos[0], galOn = function () {
              GALOK[g0] = 1;
              rw.classList.add("has-gallery"); rw.tabIndex = 0; rw.setAttribute("role", "button");
              rw.querySelector("b").appendChild(el("span", "xp-hint", { ca: "fotos", es: "fotos", en: "photos" }[lang] || "fotos"));
              rw.addEventListener("click", function () { openGallery(o.gallery); });
              rw.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openGallery(o.gallery); } });
            };
            if (GALOK[g0]) galOn(); else { probe.onload = galOn; probe.src = g0; }   /* ja comprovada: en canviar d’idioma l’etiqueta no desapareix ni un instant */
          }
          if (o.video) {   /* clic: un braç robòtic mou un bloc i comença el vídeo (el fitxer no es demana fins que s’obre) */
              rw.classList.add("has-gallery"); rw.tabIndex = 0; rw.setAttribute("role", "button");
              rw.querySelector("b").appendChild(el("span", "xp-hint", { ca: "vídeo", es: "vídeo", en: "video" }[lang] || "vídeo"));
              rw.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".xp-link")) return; openVideo(o.video); });
              rw.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openVideo(o.video); } });
          }
          eo.appendChild(rw);
        });
        if (eo.querySelector(".has-links")) [].forEach.call(eo.querySelectorAll(".xp-row"), function (r0) { r0.classList.add("has-links"); });   /* mateixa disposició a totes les files de la targeta */
        if (!(it.tags && it.tags.length)) eo.classList.add("no-tags");   /* sense etiquetes a sota: l'última fila no porta ratlla inferior */
        full.appendChild(eo);
      }
      if (it.role && it.role.main) {
        var r = it.role, m = r.main, XL = { ca: ["El repte", "Què vaig fer", "Resultat", "Altres responsabilitats"], es: ["El reto", "Qué hice", "Resultado", "Otras responsabilidades"], en: ["The challenge", "What I did", "The result", "Other responsibilities"] };
        var xl = XL[lang] || XL.ca;
        if (r.intro) full.appendChild(el("p", "xp-intro", T(r.intro)));
        full.appendChild(el("p", "xp-sec", T(m.label)));
        var g = el("div", "xp-grid");
        [["challenge", 0], ["did", 1], ["result", 2]].forEach(function (k) {
          var c = el("div", k[0] === "result" ? "xp-col result" : "xp-col");
          c.appendChild(el("b", null, xl[k[1]])); c.appendChild(res(el("p"), m[k[0]])); g.appendChild(c);
        });
        full.appendChild(g);
        if (r.other && r.other.length) {
          full.appendChild(el("p", "xp-sec", xl[3]));
          var ot = el("div", "xp-other");
          r.other.forEach(function (o) { var rw = el("div", "xp-row"); rw.appendChild(res(el("b"), o.t)); var dp = res(el("p"), o.d); rw.appendChild(dp);
          if (o.link && byId(o.link)) {   /* enllaç al llibre del projecte */
            var lk = el("button", "xp-link", { ca: "Veure el projecte", es: "Ver el proyecto", en: "View the project" }[lang] || "Veure el projecte"); lk.type = "button";
            lk.appendChild(document.createTextNode(" \u2192"));
            lk.classList.add(byId(o.link).level === "Grau" ? "lg" : "lm"); if (byId(o.link).ongoing) { lk.classList.add("lo"); rw.classList.add("xp-ongoing"); } lk.addEventListener("click", function (ev) { ev.stopPropagation(); F.level = F.year = F.team = "all"; F.fav = false; setProfile("all"); openBook(o.link, true); });
            dp.appendChild(document.createTextNode(" ")); dp.appendChild(lk);
          } ot.appendChild(rw); });
          full.appendChild(ot);
        }
      }
      if (it.points && it.points.length) {
        var ul = el("ul", "pts"); it.points.forEach(function (p) { ul.appendChild(el("li", null, T(p))); }); full.appendChild(ul);
      }
      if (it.tags && it.tags.length) {
        var tl = el("ul", "tools"); it.tags.forEach(function (t) { tl.appendChild(el("li", null, T(t))); }); full.appendChild(tl);
      }
      var mini = el("div", "mini"); mini.appendChild(el("b", null, it.title)); mini.appendChild(el("span", null, it.period));
      mini.addEventListener("click", function () { go(it.side === "exp" ? "experiencia" : "formacio"); });
      var host = it.side === "exp" ? L : R;
      host.appendChild(full); host.appendChild(mini);
      li.appendChild(L); li.appendChild(A); li.appendChild(R);
      ol.appendChild(li);
    });
  }

  /* ============ PROJECTES ============ */
  var pc = $("profile-chips");
  function chip(box, key, value, label, deco) {
    var b = el("button", "chip");
    b.type = "button"; b.dataset.v = value;
    if (deco) b.appendChild(deco);
    b.appendChild(document.createTextNode(label));
    b.addEventListener("click", function () {
      if (key === "profile") setProfile(value); else { F[key] = value; renderProjects(); }
    });
    box.appendChild(b);
  }
  function dot(cls, year) { var d = el("span", "dot " + (cls || "")); if (year) d.setAttribute("data-year", year); return d; }
  function setProfile(p) {
    profile = p;
    var u = new URL(location.href);
    if (p === "all") u.searchParams.delete("p"); else u.searchParams.set("p", p);
    try { history.replaceState(null, "", u); } catch (e) {}
    renderProjects();
  }
  function buildFilters() {
    clear(pc);
    Object.keys(D.profiles).forEach(function (k) { chip(pc, "profile", k, T(D.profiles[k].label)); });
    var fl = clear($("f-level")), fy = clear($("f-year")), ft = clear($("f-team"));
    chip(fl, "level", "all", U("all"));
    chip(fl, "level", "Màster", U("master"), dot("lvl-master"));
    chip(fl, "level", "Grau", U("grau"), dot("lvl-grau"));
    /* Màster i Grau: mateixa amplada, la bola a la mateixa posició i el text començant al mateix punt */
    var lw = Math.max(U("master").length, U("grau").length) * .56 + 3.3;
    [].slice.call(fl.querySelectorAll(".chip")).slice(1).forEach(function (b) { b.classList.add("chip-lvl"); });
    chip(fy, "year", "all", U("all"));
    var years = {}; visible.forEach(function (p) { years[p.year] = 1; });
    Object.keys(years).sort().reverse().forEach(function (y) { chip(fy, "year", y, yl(y)); });
    chip(ft, "team", "all", U("all"));
    chip(ft, "team", "solo", U("solo"), icon("solo"));
    chip(ft, "team", "group", U("group"), icon("group"));
    $("clear").textContent = U("clear");
    $("f-toggle-txt").textContent = U("fToggle");
    var vm = clear($("view-mode"));
    [["shelf", U("shelf")], ["list", U("list")]].forEach(function (m) {
      var b = el("button", null, m[1]); b.type = "button"; b.dataset.v = m[0];
      b.addEventListener("click", function () { var snap = viewMode !== m[0] ? morphSnap() : null; viewMode = m[0]; store("portfoli-view", viewMode); skView = viewMode; store("portfoli-sk-view", skView);   /* la vista (prestatgeria/llista) és la mateixa a Projectes i a Competències */ if (snap && viewMode === "shelf") clear($("shelf"));   /* la prestatgeria vella (d'abans dels filtres) es descarta: tots els llibres apareixen amb el gir, sense caigudes ni entrades */
      renderProjects(); if (typeof renderSkShelf === "function") { renderSkShelf(); markSel(); } if (snap && window.fusAlignNow) window.fusAlignNow(); if (snap) morphRun(snap); });
      vm.appendChild(b);
    });

  }
  $("feat-link").addEventListener("click", function (ev) { ev.preventDefault(); F.level = F.year = F.team = "all"; F.fav = true; if (!mobile) { viewMode = "shelf"; store("portfoli-view", viewMode); } setProfile("all"); go("projectes"); });
  $("f-fav").addEventListener("click", function () { F.fav = !F.fav; renderProjects(); });
  /* mòbil: plegar i desplegar els filtres (en ordinador el botó no es veu i les files sempre hi són) */
  $("f-toggle").addEventListener("click", function () {
    var open = $("filters").classList.toggle("open");
    this.setAttribute("aria-expanded", String(open));
  });
  /* la caixa de filtres es tanca sola en sortir de Projectes (els filtres triats no es perden) */
  window.addEventListener("hashchange", function () { if (location.hash.slice(1) === "projectes") return; var tg = $("f-toggle"); clearTimeout(tg.foldT); $("filters").classList.remove("open"); tg.setAttribute("aria-expanded", "false"); });
  /* mòbil: el perfil és un desplegable; en triar-ne un es tanca */
  /* mòbil: quan s’ha triat una opció a les tres files (nivell, any i tipus), la caixa de filtres es plega sola */
  $("filters").addEventListener("click", function (e) {
    var chip = e.target.closest ? e.target.closest("#f-level button, #f-year button, #f-team button") : null, tg = $("f-toggle");
    if (!chip || !window.matchMedia("(max-width: 760px)").matches) return;
    clearTimeout(tg.foldT);
    tg.foldT = setTimeout(function () {
      if (tg.folding) return;
      if (F.level === "all" || F.year === "all" || F.team === "all" || tg.getAttribute("aria-expanded") !== "true") return;
      var rows = [].slice.call($("filters").querySelectorAll(".frow:not(.fbar)"));
      if (!document.body.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { tg.click(); return; }
      tg.folding = true;
      var anims = [];   /* s'esvaeix només el contingut: l'última fila dibuixa la vora de baix de la caixa i, si s'esvaïa sencera, la ratlla desapareixia un moment */
      /* la caixa es recull com una cortina: les files pugen senceres sota el botó, una darrere l’altra, sense aixafar-se ni superposar-se */
      var H = rows.map(function (r) { return r.offsetHeight; }), sum = H.reduce(function (a, v) { return a + v; }, 0) || 1, S = [0]; H.forEach(function (h) { S.push(Math.min(1, S[S.length - 1] + h / sum)); }); S[S.length - 1] = 1;
      rows.forEach(function (r, i) { r.style.overflow = "hidden"; r.style.minHeight = "0"; var cs = getComputedStyle(r), o = { duration: 420, easing: "cubic-bezier(.45,.05,.2,1)", fill: "forwards" }, end = i === rows.length - 1;   /* l'última fila queda de 14 px muntada sobre el botó: les cantonades de baix es veuen rodones fins al final */
        anims.push(r.animate([{ height: r.offsetHeight + "px", paddingBottom: cs.paddingBottom }, { height: r.offsetHeight + "px", paddingBottom: cs.paddingBottom, offset: S[i] }, { height: end ? "14px" : "0px", paddingBottom: "0px", offset: S[i + 1] }, { height: end ? "14px" : "0px", paddingBottom: "0px" }], o)); if (end) { void r.offsetWidth; r.classList.add("fold-end"); } [].forEach.call(r.children, function (c) { anims.push(c.animate([{ transform: "none", opacity: 1 }, { transform: "none", opacity: 1, offset: S[i] }, { transform: "translateY(" + -H[i] + "px)", opacity: 0, offset: S[i + 1] }, { transform: "translateY(" + -H[i] + "px)", opacity: 0 }], o)); }); });
      setTimeout(function () { tg.folding = false; if (tg.getAttribute("aria-expanded") === "true") tg.click(); anims.forEach(function (a) { a.cancel(); }); rows.forEach(function (r) { r.style.overflow = ""; r.style.minHeight = ""; r.classList.remove("fold-end"); }); }, 430);
    }, 450);   /* primer es veu la tria marcada, després es plega */
  });
  /* ordinador: en filtrar, la pàgina s’escurça i el navegador pujava de cop. Es guarda prou alçada perquè la persona es quedi on era */
  (function () {
    var held = null, quietUntil = 0;
    function need(v) { var root = document.documentElement; return window.scrollY + root.clientHeight - (root.scrollHeight - v.offsetHeight); }
    document.addEventListener("click", function (e) {
      /* mòbil: en triar un projecte, la targeta tocada es queda on és; es desa on era abans que res canviï */
      var card = window.innerWidth <= 760 && e.target.closest && e.target.closest("#competencies .card[data-id]");
      if (card && window.fusCardCapture) {
        var cv = card.closest(".view");
        window.fusTap = { id: card.dataset.id, y: window.scrollY, top: card.getBoundingClientRect().top, snap: window.fusCardCapture(cv), view: cv };
        quietUntil = performance.now() + 900; held = cv; cv.style.minHeight = cv.offsetHeight + "px";
        setTimeout(function () { window.fusTap = null; }, 0);
        return;
      }
      if (window.innerWidth <= 760 || !e.target.closest || e.target.closest(".sk-more") || !e.target.closest("#filters button, #profile-chips button, #c-fav, #skills-list .sk-link, .sk-ac-chip, #clear, .sk-clear, #view-mode button, .sk-vm button")) return;   /* també Prestatgeria/Llista: si la pàgina s’escurçava enmig de l’animació, la fitxa volava a un lloc equivocat */
      if (e.target.closest("#view-mode, .sk-vm") && e.target.closest("button").getAttribute("aria-pressed") === "true") return;
      var v = e.target.closest(".view"); if (!v) return;
      var y = window.scrollY; quietUntil = performance.now() + 500; v.style.minHeight = v.offsetHeight + "px";
      setTimeout(function () {
        /* l’alçada es calcula sense treure mai la reserva: si la pàgina s’escurça un instant, el navegador ja puja */
        var n = Math.ceil(need(v)) + 1;
        held = v; v.style.minHeight = n > 0 ? n + "px" : "";
        /* l’alineació entre les dues pestanyes mesura la pàgina just després i pot tornar-la a moure: es recol·loca fins que s’atura, si la persona no fa scroll */
        var stop = false, ev = ["wheel", "touchstart", "keydown", "mousedown"], halt = function () { stop = true; };
        ev.forEach(function (k) { window.addEventListener(k, halt, { capture: true, passive: true, once: true }); });
        function back() { if (!stop && Math.abs(window.scrollY - y) > 1) window.scrollTo({ top: y, left: 0, behavior: "instant" }); }
        back(); requestAnimationFrame(function () { back(); requestAnimationFrame(back); }); setTimeout(back, 80); setTimeout(back, 220);
      }, 0);
    }, true);
    window.addEventListener("scroll", function () {   /* en pujar, l’espai sobrant es va traient sense que es noti */
      if (!held || performance.now() < quietUntil) return; var cur = parseFloat(held.style.minHeight) || 0, n = Math.ceil(need(held));
      if (n < cur) held.style.minHeight = n > 0 ? n + "px" : "";
    }, { passive: true });
    window.addEventListener("hashchange", function () { if (held) { held.style.minHeight = ""; held = null; } });
  })();
  $("pf-toggle").addEventListener("click", function () {
    var open = $("pf-panel").classList.toggle("pf-open");
    this.setAttribute("aria-expanded", String(open));
    $("pf-panel").style.setProperty("--pf-top", (this.offsetTop + this.offsetHeight + 6) + "px");   /* la llista surt per sobre, sota el botó */
  });
  pc.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".chip")) { $("pf-panel").classList.remove("pf-open"); $("pf-toggle").setAttribute("aria-expanded", "false"); } });
  $("clear").addEventListener("click", function () { F.level = F.year = F.team = "all"; F.fav = false; skillSel = null; if (FUS) { skSel = []; bookSel = null; } setProfile("all"); });

  function renderLegend() {
    var lg = clear($("legend"));
    function group(title, items) {
      var g = el("span", "lg"); g.appendChild(el("span", "ttl", title));
      items.forEach(function (i) { g.appendChild(i); });
      lg.appendChild(g);
    }
    function mini(cls, inner) { var m = el("span", "mini " + cls); if (inner) m.appendChild(inner); return m; }
    function pair(m, label) { var s = el("span", "lg"); s.appendChild(m); s.appendChild(document.createTextNode(label)); return s; }
    /* només la marca de destacat; la resta de normes (color, dibuix, gruix) van sense llegenda */
    //group(U("lgLevel"), [pair(mini("master"), U("master")), pair(mini("grau"), U("grau"))]);
    //group(U("lgType"), TYPES.map(function (t) { return pair(mini("master", el("span", "deco " + t)), T(D.profiles[t].label)); }));
    //group(U("lgThick"), [pair(mini("master thin"), U("thin")), pair(mini("master thick"), U("thick"))]);
    var fg = el("button", "lg lg-feat"); fg.type = "button"; fg.setAttribute("aria-pressed", String(F.fav)); fg.title = U("featTip"); fg.addEventListener("click", function () { F.fav = !F.fav; renderProjects(); }); fg.appendChild(el("span", "mini-star", "★")); fg.appendChild(document.createTextNode(U((D.person.featured || []).length > 1 ? "featTxtPl" : "featTxt"))); lg.appendChild(fg);
  }

  /* ----- prestatgeria ----- */
  var preview = $("preview"), wrap = $("shelf-wrap");
  function bookWidth(team) { return team === 1 ? 44 : (typeof team === "number" ? 48 + team * 4 : 60); }
  function skWrapNow() { var k = $("sk-wrap"); return k && k.offsetParent ? k : $("shelf-wrap"); }   /* la prestatgeria visible (Projectes o Competències) */
  function showPreview(p, btn, filt) {
    if (FUS && preview.parentNode !== document.body) document.body.appendChild(preview);   /* PROVA: fora de la vista Projectes, que s amaga a Competències */
    warmDeck(p);   /* en passar per sobre del llibre ja es comencen a baixar les diapositives */
    clear(preview);
    preview.appendChild(el("p", "hint" + (filt ? " flt" : seen[p.id] ? " seen" : ""), "↗ " + (filt ? (lang === "en" ? "See skills" : lang === "es" ? "Ver competencias" : "Veure competències") : (FUS ? (lang === "en" ? "Open" : lang === "es" ? "Abrir" : "Obrir") : U("hint")))));   /* al principi i ben visible */
    preview.appendChild(el("b", null, T(p.title)));
    preview.appendChild(el("p", null, T(p.summary)));
    preview.hidden = false;
    // posició fixa respecte a la finestra: així mai allarga la pàgina ni crea scroll
    var br = btn.getBoundingClientRect(), vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var pw = preview.offsetWidth, ph = preview.offsetHeight;
    var left = Math.min(Math.max(8, br.left + br.width / 2 - pw / 2), vw - pw - 8);
    if (document.body.classList.contains("fus") && vw > 760) { var wr = skWrapNow().getBoundingClientRect(); left = Math.round(Math.min(Math.max(wr.left, br.left + br.width / 2 - pw / 2), wr.right - pw)); }   /* PROVA: segueix el llibre, sense sortir de la prestatgeria */
    var top = skWrapNow().getBoundingClientRect().bottom + 12;   /* sota la prestatgeria */
    top = Math.min(top, vh - ph - 24);   /* mai enganxat a la vora inferior de la finestra: 24 px d aire */
    preview.style.left = left + "px"; preview.style.top = top + "px";
  }
  function hidePreview() { preview.hidden = true; }
  window.addEventListener("scroll", hidePreview, { passive: true });
  var shelfT = [], dropRAF = 0, fusOld = null;
  window.fusRenderShelf = function (o) { fusOld = o; try { renderShelf(); } finally { fusOld = null; } };   /* PROVA: la caiguda real de Projectes en venir de Competencies */
  function renderShelf() {
    var sh = $("shelf"), wrap = $("shelf-wrap");
    shelfT.forEach(clearTimeout); shelfT = []; cancelAnimationFrame(dropRAF); wrap.style.overflowClipMargin = ""; wrap.style.overflowY = ""; $("main").style.overflow = ""; $("main").style.overflowClipMargin = "";
    wrap.style.transition = ""; wrap.style.minHeight = "";
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var old = {}, oldRect = {};
    sh.querySelectorAll(".bk").forEach(function (b) {
      b.classList.remove("fall", "enter", "put"); b.style.translate = ""; b.style.rotate = ""; b.style.zIndex = ""; b.style.visibility = ""; b.style.opacity = ""; b.style.transition = ""; b.style.pointerEvents = "";
      b.style.animationDelay = ""; old[b.dataset.id] = b;
    });
    Object.keys(old).forEach(function (id) { oldRect[id] = old[id].getBoundingClientRect(); });
    var keep = {}; current.forEach(function (p) { keep[p.id] = 1; });
    var wr = wrap.getBoundingClientRect(), fo = fusOld;
    if (fo) {   /* PROVA: els llibres de Competencies fan de llibres anteriors perque en caure s'apliqui la fisica de sempre */
      var shr = sh.getBoundingClientRect(), dyW = wr.top - fo.wTop; if (getComputedStyle(sh).position === "static") sh.style.position = "relative";
      Object.keys(fo.r).forEach(function (id) {
        var q = fo.r[id], rr = { left: q.r.left, right: q.r.right, width: q.r.width, height: q.r.height, top: q.r.top + dyW, bottom: q.r.bottom + dyW };
        if (old[id]) { var cu = oldRect[id]; old[id].style.transition = "none"; old[id].style.translate = (rr.left - cu.left) + "px " + (rr.top - cu.top) + "px"; }
        else { var g = q.el; g.classList.remove("enter", "put", "fall"); g.style.position = "absolute"; g.style.left = (rr.left - shr.left - sh.clientLeft) + "px"; g.style.top = (rr.top - shr.top - sh.clientTop) + "px"; g.style.width = rr.width + "px"; g.style.height = rr.height + "px"; g.style.margin = "0"; sh.appendChild(g); old[id] = g; }
        oldRect[id] = rr;
      });
    }
    var animate = !reduce && wr.width > 0 && Object.keys(old).length > 0, TX = !!fo;   /* TX: en venir de Competencies tot dura com la cortina (~0,75 s) */
    var leaving = animate ? Object.keys(old).filter(function (id) { return !keep[id]; }) : [];

    function rebuild() {
      var hadMsg = !!sh.querySelector(".shelf-msg");   // si ja hi era, no es torna a escombrar
      clear(sh);
      var firstIrrel = true, made = [];
      /* cap llibre de color: l'avís va a la lleixa com una peça més, a l'esquerra (ocupa l'espai lliure i no tapa cap llibre);
         en aparèixer, el text s'escombra des de l'esquerra */
      if (current.every(function (p) { return irrel[p.id]; })) sh.appendChild(el("div", "shelf-msg" + (hadMsg ? "" : " wipe"), U("empty")));
      current.forEach(function (p) {
        var slot = el("div", "slot" + (irrel[p.id] && firstIrrel ? " irrel-first" : "")); if (irrel[p.id]) firstIrrel = false;
        var b = el("button", "bk " + lv(p) + (seen[p.id] ? " seen" : "") + (irrel[p.id] ? " irrel" : "") + (p.ongoing ? " ongoing" : ""));
        b.type = "button"; b.dataset.ft = (p.types || [])[0] || ""; b.dataset.id = p.id;
        b.style.setProperty("--w", bookWidth(p.team) + "px");
        b.style.setProperty("--h", ((p.level === "Grau" ? 256 : 296)) + "px");   // Màster més alt que Grau
        b.setAttribute("aria-label", T(p.title) + " · " + yl(p.year) + " · " + U("open"));
        var types = p.types || [];
        if (isFeatured(p.id)) { b.classList.add("fav"); var st = el("span", "bk-star", "★"); st.setAttribute("aria-hidden", "true"); b.appendChild(st); b.setAttribute("aria-label", b.getAttribute("aria-label") + " · " + U("featTxt")); }
        b.appendChild(decos(types));
        b.appendChild(el("span", "bk-title", T(p.spine || p.title)));
        b.appendChild(el("span", "bk-year", yl(p.year)));
        b.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") showPreview(p, b); });
        b.addEventListener("pointerleave", hidePreview);
        b.addEventListener("focus", function () { showPreview(p, b); });
        b.addEventListener("blur", hidePreview);
        b.addEventListener("click", function () { hidePreview(); openBook(p.id); });
        slot.appendChild(b); sh.appendChild(slot); made.push(b);
      });
      wrap.style.minHeight = "";
      if (!animate) return;
      // si la prestatgeria s'encongeix (menys files), l'alçada baixa suaument amb el lliscament dels llibres: abans el text de sota feia un salt
      var newH = wrap.getBoundingClientRect().height;
      if (newH < wr.height - 1) {
        wrap.style.minHeight = wr.height + "px"; void wrap.offsetHeight;
        wrap.style.transition = "min-height " + (TX ? ".32s" : ".7s") + " cubic-bezier(.45,0,.2,1)"; wrap.style.minHeight = newH + "px";
        shelfT.push(setTimeout(function () { wrap.style.transition = ""; wrap.style.minHeight = ""; }, 760));
      }
      // els llibres que es queden llisquen cap al seu nou lloc; els que tornen es posen a la lleixa després
      var moved = [], entering = [], adj = fo ? wrap.getBoundingClientRect().top - wr.top : 0;
      made.forEach(function (b) {
        var r0 = oldRect[b.dataset.id];
        if (!r0) { b.classList.add("enter"); entering.push(b); return; }
        var r1 = b.getBoundingClientRect(), dx = r0.left - r1.left, dy = r0.top + adj - r1.top;
        if (Math.abs(dx) + Math.abs(dy) > 1) { b.style.transition = "none"; b.style.translate = dx + "px " + dy + "px"; moved.push(b); }
      });
      void sh.offsetWidth;
      moved.forEach(function (b) { b.style.transition = "translate " + (TX ? ".32s" : ".7s") + " cubic-bezier(.45,0,.2,1)"; b.style.translate = "0px 0px"; });
      shelfT.push(setTimeout(function () { moved.forEach(function (b) { b.style.transition = ""; b.style.translate = ""; }); }, TX ? 360 : 780));
      shelfT.push(setTimeout(function () {
        entering.forEach(function (b, i) { if (TX) b.style.animationDuration = ".3s"; b.style.animationDelay = (TX ? Math.min(i * 30, 120) : i * 80) + "ms"; b.classList.remove("enter"); b.classList.add("put"); });
        shelfT.push(setTimeout(function () { entering.forEach(function (b) { b.classList.remove("put"); b.style.animationDelay = ""; b.style.animationDuration = ""; }); }, TX ? 450 : 800 + entering.length * 80));
      }, TX ? 0 : (moved.length ? 620 : 0)));
    }

    if (!leaving.length) { rebuild(); return; }
    // 1) els llibres que ja no toquen cauen per gravetat: xoquen amb els llibres que es queden i entre ells (no es poden superposar)
    wrap.style.minHeight = wr.height + "px";
    hidePreview();
    var gone = {}; leaving.forEach(function (id) { gone[id] = 1; });
    var obst = Object.keys(old).filter(function (id) { return !gone[id]; }).map(function (id) {
      var r = oldRect[id]; return { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
    });
    var bodies = leaving.map(function (id) {
      var b = old[id], r = oldRect[id];
      var op = parseFloat(getComputedStyle(b).opacity); if (!(op > 0)) op = 1;   /* opacitat de partida: 1 en color, ,55 en gris */
      b.style.pointerEvents = "none"; b.style.transition = "none"; b.style.zIndex = "30";
      return { b: b, r: r, op: op, dx: 0, dy: 0, vx: 0, vy: -260, rot: 0, vr: (Math.random() < .5 ? -1 : 1) * (25 + Math.random() * 30), gone: false };
    });
    var finished = false;
    var mainEl = $("main");
    function finish() { if (finished) return; finished = true; cancelAnimationFrame(dropRAF); wrap.style.overflowClipMargin = ""; wrap.style.overflowY = ""; mainEl.style.overflow = ""; mainEl.style.overflowClipMargin = ""; rebuild(); }
    var G = TX ? 6000 : 1500, lastT = 0, startT = 0, wl = wr.left, wrr = wr.right, shelfBottom = sh.getBoundingClientRect().bottom, floorY = shelfBottom + 600, restT = 0;
    /* els llibres cauen sense aturar-se i passen per darrere de la fila «Contacte ———» del peu (que queda per sobre, amb la
       paraula dins d'un requadre). El contingut es retalla a la vora de baix d'aquesta fila: el llibre desapareix quan l'ha travessat sencer */
    var footLine = document.querySelector("#site-foot .sec-label"), toLine = false, lineY = 0;
    if (footLine && footLine.offsetParent) {
      var flr = footLine.getBoundingClientRect(); lineY = flr.top + flr.height / 2;   /* alçada de la línia horitzontal (al mig de la fila) */
      if (lineY > shelfBottom) { toLine = true; floorY = lineY + 5000; }
    }
    if (toLine) {
      wrap.style.overflowY = "visible";
      /* retall de <main> amb marge fins a la fila: així els llibres no allarguen la pàgina */
      mainEl.style.overflow = "clip";
      mainEl.style.overflowClipMargin = Math.max(0, Math.round(lineY - mainEl.getBoundingClientRect().bottom)) + "px";
    }
    else wrap.style.overflowClipMargin = "190px";
    function step(now) {
      if (finished) return;
      if (!startT) { startT = lastT = now; }
      var dt = Math.min(.032, (now - lastT) / 1000); lastT = now;
      // els de sota primer, així els de dalt cauen sobre ells
      var order = bodies.slice().sort(function (a, c) { return (c.r.top + c.dy) - (a.r.top + a.dy); });
      order.forEach(function (o) {
        var w = o.r.width, h = o.r.height, L = o.r.left + o.dx, T = o.r.top + o.dy;
        if (o.rest) return;
        var others = obst.concat(bodies.filter(function (q) { return q !== o && !q.gone; }).map(function (q) {
          var l = q.r.left + q.dx, t = q.r.top + q.dy; return { left: l, right: l + q.r.width, top: t, bottom: t + q.r.height };
        }));
        others.push({ left: -1e5, right: 1e5, top: floorY, bottom: floorY + 1000, floor: true });   // el terra
        o.vy += G * dt;
        var nT = T + o.vy * dt, nL = L, sup = null;
        others.forEach(function (q) {
          var ox = Math.min(L + w, q.right) - Math.max(L, q.left);
          if (ox > 3 && T + h <= q.top + 2 && nT + h >= q.top && (!sup || q.top < sup.top)) sup = q;
        });
        if (document.body.classList.contains("fus")) sup = null;   /* PROVA: caiguda completament recta, sense xocar ni rellisclar */
        if (sup) {
          nT = sup.top - h; o.vy = 0;
          if (sup.floor) { o.rest = true; }   // ja és al terra: queda aturat (i els altres s'hi apilen a sobre)
          else {   // a sobre d'un llibre: rellisca cap al costat més proper fins que cau; mai en vertical a través d'un altre
            if (!o.dir) o.dir = (L + w / 2) < (sup.left + sup.right) / 2 ? -1 : 1;
            o.vx = Math.min(300, o.vx + 700 * dt);
            nL = L + o.dir * o.vx * dt;
            var blocked = false;
            others.forEach(function (q) {
              if (q === sup) return;
              var ox = Math.min(nL + w, q.right) - Math.max(nL, q.left), oy = Math.min(nT + h, q.bottom) - Math.max(nT, q.top);
              if (ox > 3 && oy > 3) blocked = true;
            });
            if (nL < wl || nL > wrr - w) blocked = true;
            if (blocked) { nL = L; o.vx = 0; if (o.flipped) o.rest = true; else { o.flipped = true; o.dir = -o.dir; } }
          }
        } else { o.vx = 0; o.dir = 0; }   // en l'aire cau recte
        o.dx = nL - o.r.left; o.dy = nT - o.r.top;
        o.b.style.translate = o.dx + "px " + o.dy + "px";
        if (toLine) { if (nT >= lineY) { o.gone = true; o.rest = true; o.b.style.visibility = "hidden"; } }   /* ja ha passat sencer per darrere de la línia */
        else {   /* sense peu a sota (no hauria de passar): com abans, s'esvaeix en baixar de la prestatgeria */
          var past = nT + h - shelfBottom;
          if (past > 0) o.b.style.opacity = o.op * Math.max(0, 1 - past / 170);   /* des de la seva opacitat (els grisos no s'enfosqueixen) */
          if (past >= 170) { o.gone = true; o.rest = true; o.b.style.visibility = "hidden"; }
        }
      });
      if (bodies.every(function (o) { return o.gone; })) { finish(); return; }
      /* sense pausa: només si algun llibre es queda encallat a sobre d'un altre (o passa massa estona) s'esvaeixen tots */
      if ((!toLine && bodies.every(function (o) { return o.rest; })) || now - startT > (TX ? 380 : toLine ? 3200 : 2400)) {
        if (!restT) { restT = now; }
        if (now - restT > 450) {   // una estona aturats, i s'esvaeixen
          bodies.forEach(function (o) { o.b.style.transition = "opacity .3s"; o.b.style.opacity = "0"; });
          shelfT.push(setTimeout(finish, 320)); return;
        }
      }
      dropRAF = requestAnimationFrame(step);
    }
    dropRAF = requestAnimationFrame(step);
    // 2) quan han caigut, la resta es desplaça cap al seu lloc (temporitzador de seguretat si la pestanya està en segon pla)
    shelfT.push(setTimeout(finish, TX ? 420 : 4000));
  }

  /* ----- vista de llista ----- */
  /* ============ TRANSICIÓ PRESTATGERIA ⇄ LLISTA: cada llibre es gira 90° i s'amplia fins a ser la seva targeta (i al revés) ============ */
  var morphSk = false;   /* true: la transició és la de Competències (mateix contenidor per a llibres i targetes) */
  function morphItems() {
    var host = morphSk ? $("sk-shelf") : null, o = {}, shelf = morphSk ? skView === "shelf" : viewMode === "shelf";
    var nodes = host ? host.querySelectorAll(shelf ? ".bk" : ".card") : shelf ? $("shelf").querySelectorAll(".bk") : $("projects").querySelectorAll(".card");
    Array.prototype.forEach.call(nodes, function (n) {
      var r = n.getBoundingClientRect(); if (!n.dataset.id || r.width < 2 || r.height < 2) return;
      var ncs = getComputedStyle(n); o[n.dataset.id] = { node: n, r: r, bg: ncs.backgroundColor, bgi: ncs.backgroundImage };
      var rb = n.classList.contains("seen") ? getComputedStyle(n, "::after") : null;   /* marca verda de llegit: lloc i dibuix, per fer-la viatjar */
      if (rb && rb.content !== "none") o[n.dataset.id].rib = { x: r.left + n.clientLeft + (parseFloat(rb.left) || 0), y: r.top + n.clientTop + (parseFloat(rb.top) || 0), w: rb.width, h: rb.height, img: rb.backgroundImage };
    });
    var box = host || (shelf ? $("shelf-wrap") : $("projects"));
    return { shelf: shelf, items: o, top: box.getBoundingClientRect().top };
  }
  function morphSnap() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || mobile || !document.body.animate || (!morphSk && $("shelf-wrap").hidden === ($("projects").hidden))) return null;
    Array.prototype.forEach.call(document.querySelectorAll(".morph-layer"), function (l) { if (l.stop) l.stop(); });
    var s = morphItems(); s.anchor = segTop(); return s;
  }
  function segTop() { var v = [].filter.call(document.querySelectorAll("#view-mode, .seg.sk-vm"), function (e) { return e.offsetWidth; })[0]; return v ? v.getBoundingClientRect().top : null; }
  /* opacitat final d'un llibre/targeta (els no rellevants són grisos i semitransparents): les animacions han d'acabar-hi, no a 1 */
  function finOp(n) { var irr = n.classList.contains("irrel"); if (n.classList.contains("card")) return irr ? .5 : 1; var v = parseFloat(getComputedStyle(n).getPropertyValue("--bk-op")); return isNaN(v) ? (irr ? .55 : n.classList.contains("ongoing") ? .62 : 1) : v; }   /* a Competències el llibre vell ja no és al DOM: el TFM («en curs») sortia blau fosc */
  var IRRF = "grayscale(1) brightness(1.18) contrast(.9)";
  function morphRun(from) {
    try {
      /* no es toca el scroll: abans, en passar de prestatgeria a llista, la pàgina baixava sola */
      var to = morphItems(), ids = Object.keys(from.items).filter(function (id) { return to.items[id]; });
      Object.keys(to.items).forEach(function (id) { if (!from.items[id]) to.items[id].node.animate([{ opacity: 0 }, { opacity: finOp(to.items[id].node) }], { duration: 420, delay: 380, easing: "ease-out", fill: "backwards" }); });   /* els que no tenien parella (filtres canviats) apareixen suaument */
      if (!ids.length || ids.length > 40) return;
      var layer = el("div", "morph-layer"); layer.setAttribute("aria-hidden", "true"); layer.style.transform = "translate(" + window.scrollX + "px," + window.scrollY + "px)"; document.body.appendChild(layer);   /* la capa va lligada al document: si es fa scroll durant la transició, es mou amb la pàgina */
      var left = ids.length, done = false, hidden = [];
      /* les posicions de sortida es mesuren respecte dels botons: si la pàgina s’ha escurçat i s’ha mogut, les còpies no queden per sobre dels botons */
      var now = segTop(), dy = from.anchor !== null && now !== null ? now - from.anchor : 0;
      if (Math.abs(dy) > .5) ids.forEach(function (id) { var f = from.items[id]; f.r = { left: f.r.left, top: f.r.top + dy, width: f.r.width, height: f.r.height }; if (f.rib) f.rib.y += dy; });
      function finish() { if (done) return; done = true; hidden.forEach(function (n) { n.style.visibility = ""; }); if (layer.parentNode) layer.parentNode.removeChild(layer); }
      layer.stop = finish;
      ids.forEach(function (id, i) {
        var bk = from.shelf ? from.items[id] : to.items[id], cd = from.shelf ? to.items[id] : from.items[id];   /* llibre i targeta d'aquest projecte */
        var bg = bk.bg, bgi = bk.bgi;   /* colors desats en prendre la foto: a Competències el node vell ja no és al DOM */
        var cw = cd.r.width, ch = cd.r.height, bw = bk.r.width, bh = bk.r.height;
        var cx0 = bk.r.left + bw / 2, cy0 = bk.r.top + bh / 2, cx1 = cd.r.left + cw / 2, cy1 = cd.r.top + ch / 2;
        var tBook = "translate(" + (cx0 - cw / 2) + "px," + (cy0 - ch / 2) + "px) rotate(-90deg) scale(" + (bh / cw).toFixed(4) + "," + (bw / ch).toFixed(4) + ")";
        var tCard = "translate(" + (cx1 - cw / 2) + "px," + (cy1 - ch / 2) + "px) rotate(0deg) scale(1,1)";
        var g = el("div", "morph-ghost"); g.style.width = cw + "px"; g.style.height = ch + "px"; g.style.backgroundColor = bg; g.style.backgroundImage = bgi;
        var bkn = bk.node, gOp = finOp(bkn); if (bkn.classList.contains("irrel")) g.style.filter = IRRF; else if (bkn.classList.contains("ongoing")) { g.style.outline = "1.5px dashed rgba(60,100,190,.55)"; g.style.outlineOffset = "-4px"; } g.style.opacity = gOp;   /* la còpia ja té el gris definitiu del llibre: no hi ha dos grisos */
        layer.appendChild(g);
        var a = from.shelf ? [tBook, tCard] : [tCard, tBook];
        var cardBg = cd.bg;
        var sx = bh / cw, sy = bw / ch, rb = function (R) { return R / sx + "px " + R / sy + "px"; }, rc = "12px 12px";   /* radis del llibre dins l'espai de la còpia (girada i escalada): amb rotate(-90) els cantons de dalt del llibre són els de la dreta de la còpia */
        var kb = { borderTopLeftRadius: rb(3), borderBottomLeftRadius: rb(3), borderTopRightRadius: rb(3), borderBottomRightRadius: rb(3) }, kc = { borderTopLeftRadius: rc, borderBottomLeftRadius: rc, borderTopRightRadius: rc, borderBottomRightRadius: rc };
        if (bkn.classList.contains("prac")) {   /* pràctiques: la faixa taronja del llibre es transforma en la vora esquerra de la fitxa (i a l’inrevés) */
          var pb = el("i"), kBook = { left: (20 / sx) + "px", width: (15 / sx) + "px" }, kCard = { left: "0px", width: "5px" };
          pb.style.cssText = "position:absolute;top:0;bottom:0;background:" + (bkn.classList.contains("irrel") ? "#8c8e93" : "#d54400"); g.style.overflow = "hidden"; g.appendChild(pb);
          var pk = from.shelf ? [kBook, kCard] : [kCard, kBook];
          pb.animate([{ left: pk[0].left, width: pk[0].width, offset: 0 }, { left: pk[1].left, width: pk[1].width, offset: .88 }, { left: pk[1].left, width: pk[1].width, offset: 1 }], { duration: 720, delay: Math.min(i, 12) * 28, easing: "cubic-bezier(.45,0,.2,1)", fill: "both" });
        }
        var r0 = from.items[id].rib, r1 = to.items[id].rib, rm = null;   /* llegit: la marca no desapareix a mig camí; va a part de la còpia perquè no es giri ni s’estiri */
        if (r0 && r1) {
          rm = el("i"); rm.style.cssText = "position:absolute;left:0;top:0;width:" + r1.w + ";height:" + r1.h + ";background:" + "no-repeat center / 100% 100%"; rm.style.backgroundImage = r1.img; layer.appendChild(rm);
          /* segueix el mateix camí que la còpia que gira (centre, angle i escala interpolats igual): la marca queda enganxada al seu llibre tot el recorregut */
          var rk = from.shelf ? r0 : r1, rc0 = from.shelf ? r1 : r0, mw = parseFloat(r1.w) / 2, mh = parseFloat(r1.h) / 2;   /* rk: marca al llibre; rc0: marca a la fitxa */
          var kx = -(rk.y + mh - (bk.r.top + bh / 2)) / (bh / cw), ky = (rk.x + mw - (bk.r.left + bw / 2)) / (bw / ch);   /* punt del llibre dins l'espai de la còpia */
          var cx = rc0.x + mw - (cd.r.left + cw / 2), cy = rc0.y + mh - (cd.r.top + ch / 2), kf = [];
          for (var k = 0; k <= 24; k++) {
            var t = k / 24, u = from.shelf ? t : 1 - t;   /* u: 0 = llibre, 1 = fitxa */
            var ang = -Math.PI / 2 * (1 - u), sx = (bh / cw) * (1 - u) + u, sy = (bw / ch) * (1 - u) + u;
            var x = (kx * (1 - u) + cx * u) * sx, y = (ky * (1 - u) + cy * u) * sy;
            var px = cx0 * (1 - u) + cx1 * u + x * Math.cos(ang) - y * Math.sin(ang), py = cy0 * (1 - u) + cy1 * u + x * Math.sin(ang) + y * Math.cos(ang);
            kf.push({ transform: "translate(" + (px - mw) + "px," + (py - mh) + "px)", offset: t * .88 });
          }
          kf.push({ transform: kf[24].transform, offset: 1 });
          rm.animate(kf, { duration: 720, delay: Math.min(i, 12) * 28, easing: "cubic-bezier(.45,0,.2,1)", fill: "both" });
        }
        var real = to.items[id].node; real.style.visibility = "hidden"; hidden.push(real);
        var anim = g.animate([
          { transform: a[0], offset: 0 },
          { transform: a[1], offset: .88 },
          { transform: a[1], offset: 1 }
        ], { duration: 720, delay: Math.min(i, 12) * 28, easing: "cubic-bezier(.45,0,.2,1)", fill: "both" });
        var shown = false, show = function () { if (shown || done) return; shown = true; real.style.visibility = ""; if (rm) rm.style.visibility = "hidden"; g.animate([{ opacity: gOp }, { opacity: 0 }], { duration: from.shelf ? 180 : 140, fill: "forwards" }); };
        /* en tots dos sentits: el nom surt quan el llibre o la fitxa ja és al lloc (amb el frenat de l’animació hi arriba cap als 470 ms), no al final */
        setTimeout(show, Math.min(i, 12) * 28 + 470);
        anim.onfinish = function () { show(); if (--left <= 0) setTimeout(finish, 200); };   /* arriba: es veu el real i la còpia s'esvaeix a sobre */
      });
      setTimeout(finish, 2600);   /* pla B: si alguna animació no acaba, tot torna a la normalitat */
    } catch (er) { var l = document.querySelector(".morph-layer"); if (l && l.parentNode) l.parentNode.removeChild(l); Array.prototype.forEach.call(document.querySelectorAll(".bk, .card"), function (n) { n.style.visibility = ""; }); }
  }
  function card(item) {
    var c = el("article", "card " + (item.level === "Grau" ? "lvl-grau" : "lvl-master") + (isSolo(item.team) ? " team-solo" : " team-group") + (irrel[item.id] ? " irrel" : "") + (item.ongoing ? " ongoing" : ""));
    if (isFeatured(item.id)) { c.classList.add("fav"); c.appendChild(el("span", "card-star", "★")); }
    var meta = el("p", "meta");
    meta.appendChild(levelTag(item.prac && pracPhase(item.id) === "grau" ? "Grau" : item.level)); meta.appendChild(yearTag(item.year));
    if (item.team != null) meta.appendChild(teamTag(item.team));
    c.appendChild(meta);
    c.appendChild(res(el("h3"), item.title));
    if (item.context) c.appendChild(el("p", "context", T(item.context)));
    if (item.role) c.appendChild(el("p", "role", U("role") + T(item.role)));
    c.appendChild(res(el("p", "summary"), item.summary));
    if (item.tools && item.tools.length) {
      /* una sola línia, en l'ordre de la contraportada: primer les eines i després els mètodes (amb una ratlla fina entremig) */
      var eines = item.tools.filter(function (t) { return !isMet(t); });
      var tl = el("ul", "tools");
      eines.concat(item.tools.filter(isMet)).forEach(function (t, i) { tl.appendChild(el("li", eines.length && i === eines.length ? "met-first" : null, T(t))); });
      c.appendChild(tl);
    }
    // doble clic (o Enter) obre el llibre; en pantalles tàctils, un toc
    if (seen[item.id]) c.classList.add("seen");
    c.dataset.id = item.id; c.tabIndex = 0; c.setAttribute("role", "button"); c.setAttribute("aria-label", T(item.title) + " · " + U("open"));
    var touch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    c.addEventListener("click", function () { var s = window.getSelection && window.getSelection(); if (s) s.removeAllRanges(); openBook(item.id); });
    c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openBook(item.id); } });
    c.dataset.id = item.id; return c;
  }
  function press(box, val) {
    Array.prototype.forEach.call(box.children, function (b) { b.setAttribute("aria-pressed", String(b.dataset.v === val)); });
    if (box === pc) { var pt = $("pf-toggle-txt"); if (pt) pt.textContent = profile === "all" ? U("all") : T(D.profiles[profile].label); }   // mòbil: el desplegable mostra el perfil triat
  }
  /* teranyina de cantonada (SVG): fils radials des de la cantonada superior dreta i anells una mica caiguts; l'aranya penja d'un fil i puja i baixa */
  /* aranya de silueta negra: de front quan penja del fil (cos rodó i potes gruixudes i corbes) i de perfil quan cau i camina; les potes es belluguen una mica */
  function spNode(tag, at, par) { var e = document.createElementNS("http://www.w3.org/2000/svg", tag); Object.keys(at).forEach(function (k) { e.setAttribute(k, at[k]); }); if (par) par.appendChild(e); return e; }
  function spLeg(par, d, ox, oy, alt) {
    var g = spNode("g", { "class": "sp-leg" }, par); spNode("path", { d: d }, g);
    g.style.transformOrigin = ox + "px " + oy + "px"; if (alt) g.style.animationDirection = "alternate-reverse"; return g;
  }
  function frontSpider() {
    var g = spNode("g", { "class": "sp-front" });
    var R = [[3, 5, 12, -8, 15, 2], [4, 7, 15, -3, 19, 9], [4, 9, 15, 5, 18, 16], [3, 11, 11, 11, 13, 21]];   /* [arrel x, arrel y, control x, control y, peu x, peu y] */
    [1, -1].forEach(function (s) { R.forEach(function (l, i) {
      spLeg(g, "M" + (s * l[0]) + "," + l[1] + " Q" + (s * l[2]) + "," + l[3] + " " + (s * l[4]) + "," + l[5], s * l[0], l[1], (i + (s > 0 ? 1 : 0)) % 2);
    }); });
    spNode("circle", { cx: 0, cy: 8, r: 5.6, "class": "sp-b" }, g);   /* abdomen */
    spNode("circle", { cx: 0, cy: 15.2, r: 3.7, "class": "sp-b" }, g);   /* cap */
    return g;
  }
  function sideSpider() {
    var g = spNode("g", {});
    var R = [[26, 38, -4, 39], [24, 31, -7, 34], [20, 12, -7, 6], [18, 7, -4, 1.5]];   /* [arrel x, control x, control y, peu x]: potes en arc, arrel y = 21, peu y = 35 */
    [1, 0].forEach(function (far) { R.forEach(function (l, i) {
      var o = far ? 2 : 0, d = "M" + (l[0] + o) + ",21 Q" + (l[1] + o) + "," + l[2] + " " + Math.min(39, l[3] + o) + ",35";
      var lg = spLeg(g, d, l[0] + o, 21, (i + far) % 2); if (far) lg.style.opacity = ".85";
    }); });
    spNode("ellipse", { cx: 13, cy: 19.5, rx: 8.5, ry: 7, "class": "sp-b" }, g);
    spNode("ellipse", { cx: 23.5, cy: 20.5, rx: 5, ry: 4.2, "class": "sp-b" }, g);
    return g;
  }
  function cobweb() {
    var NS = "http://www.w3.org/2000/svg", W = 170, H = 230, cx = W, R = [22, 44, 68, 94, 122], N = 7, d = "";
    function sv(tag, at) { var n = document.createElementNS(NS, tag); Object.keys(at).forEach(function (k) { n.setAttribute(k, at[k]); }); return n; }
    var svg = sv("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, "aria-hidden": "true", focusable: "false" });
    var ang = []; for (var i = 0; i < N; i++) ang.push(Math.PI / 2 + (Math.PI / 2) * i / (N - 1));   /* de baix (vora dreta) a l'esquerra (vora de dalt) */
    function pt(a, r) { return [cx + Math.cos(a) * r, Math.sin(a) * r]; }
    ang.forEach(function (a) { var p = pt(a, 140); d += "M" + cx + ",0L" + p[0].toFixed(1) + "," + p[1].toFixed(1); });
    R.forEach(function (r, j) {
      for (var i = 0; i < N - 1; i++) {
        var rr = r * (1 + ((i * 7 + j * 3) % 5 - 2) * 0.025);   /* petites irregularitats: no és un dibuix perfecte */
        var p1 = pt(ang[i], rr), p2 = pt(ang[i + 1], rr), m = pt((ang[i] + ang[i + 1]) / 2, rr * 0.86);   /* el fil cau cap a la cantonada */
        d += (i ? "" : "M" + p1[0].toFixed(1) + "," + p1[1].toFixed(1)) + "Q" + m[0].toFixed(1) + "," + m[1].toFixed(1) + " " + p2[0].toFixed(1) + "," + p2[1].toFixed(1);
      }
    });
    svg.appendChild(sv("path", { d: d, class: "cw-web" }));
    var g = sv("g", { class: "cw-spider" });
    g.appendChild(sv("line", { x1: 0, y1: -400, x2: 0, y2: 3, class: "cw-thread" }));
    var hit = sv("circle", { cx: 0, cy: 12, r: 20, fill: "transparent", class: "cw-hit" }); g.appendChild(hit);
    g.appendChild(frontSpider());
    var hang = sv("g", { transform: "translate(112 0)" }); hang.appendChild(g); svg.appendChild(hang);
    /* interacció: amb el ratolí per sobre fuig pel fil i torna; en tocar-la (clic o toc) cau d'espant i s'enfila de pressa */
    var scared = false;
    function ty() { try { return new DOMMatrixReadOnly(getComputedStyle(g).transform).m42; } catch (er) { return 58; } }
    function flee(scare) {
      if (scared || !g.animate || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
      scared = true; var y = ty(), kf = [{ transform: "translateY(" + y + "px)", offset: 0 }];
      if (scare) kf.push({ transform: "translateY(" + (y + 35) + "px)", offset: .1 });
      kf.push({ transform: "translateY(-40px)", offset: scare ? .3 : .2 }, { transform: "translateY(-40px)", offset: .8 }, { transform: "translateY(58px)", offset: 1 });
      var a = g.animate(kf, { duration: scare ? 2000 : 1600, easing: "ease-in-out" });
      a.onfinish = a.oncancel = function () { g.style.animation = "none"; void g.getBoundingClientRect(); g.style.animation = ""; scared = false; };
    }
    hit.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") flee(false); });
    hit.addEventListener("pointerdown", function () { flee(true); });
    var box = el("div", "cobweb"); box.id = "cobweb"; box.appendChild(svg);
    return box;
  }
  /* tornen els llibres: l'aranya s'enfila de pressa pel fil, cap amunt, i desapareix amb la teranyina */
  function spiderExit() {
    var cw = $("cobweb"), sp = cw && cw.querySelector(".cw-spider");
    if (!sp || !sp.animate || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    var y = 58; try { y = new DOMMatrixReadOnly(getComputedStyle(sp).transform).m42; } catch (er) {}
    var a = sp.animate([{ transform: "translateY(" + y + "px)" }, { transform: "translateY(-70px)" }], { duration: 650, easing: "ease-in" });
    a.onfinish = a.oncancel = function () { sp.style.animation = "none"; void sp.getBoundingClientRect(); sp.style.animation = ""; };
  }
  /* ============ FILTRE PER COMPETÈNCIA (maqueta): Competències → Projectes ============ */
  var skillSel = null;
  var SKM = {
    "Claude · Gemini": ["tfm"],
    "Anàlisi i optimització de processos": ["vrp", "tfm"], "Anàlisi de dades": ["stats-ts", "stats-pca", "markov", "iiot", "tfm"],
    "Planificació de la producció (MRP)": ["dcs-lighting"], "Qualitat (MSA, SPC, PPAP)": ["tfg-msa"], "Gestió de projectes": ["dip", "cultius", "creativity"],
    "Organització i planificació": ["dip", "cultius"], "Rigor i atenció al detall": ["tfg-msa"]
  };
  var SKPR = {   /* pràctiques on hi surt la competència (etiquetes dels rols + el que has confirmat) */
    "Claude · Gemini": ["proc", "qual"],
    "Resolució analítica de problemes": ["proc"],
    "Excel": ["proc", "qual"], "PowerPoint": ["proc"], "SolidWorks": ["proc"], "SAP": ["proc", "qual"], "VBA": ["qual"], "Lean manufacturing": ["proc"], "Millora contínua (Kaizen)": ["proc"],
    "Anàlisi i optimització de processos": ["proc"], "Qualitat (MSA, SPC, PPAP)": ["qual"], "Comunicació entre equips": ["proc", "qual"], "Organització i planificació": ["qual"], "Rigor i atenció al detall": ["qual"]
  };
  var SKTXT = {
    ca: { c: "Competència", of: " de ", pr: "projectes", also: "També a les pràctiques: ", proc: "Processos", qual: "Qualitat", back: "← Competències", rm: "Treure el filtre" },
    es: { c: "Competencia", of: " de ", pr: "proyectos", also: "También en las prácticas: ", proc: "Procesos", qual: "Calidad", back: "← Competencias", rm: "Quitar el filtro" },
    en: { c: "Skill", of: " of ", pr: "projects", also: "Also in the internship: ", proc: "Process", qual: "Quality", back: "← Skills", rm: "Remove filter" }
  };
  var MET = ["Clarke & Wright", "Heurístiques", "Regressió", "Components principals", "MSA", "OEE", "Valor tècnic ponderat", "GRAFCET", "Diagrama de contactes", "Gantt", "Diagrama de xarxa", "Project charter", "Pla de gestió", "ISO 9001", "IATF 16949", "Normativa d'incendis", "Prototip interactiu", "Lean", "Kaizen", "ROI", "APQP", "PPAP", "SPC"];
  function isMet(t) { return MET.indexOf(typeof t === "string" ? t : t.ca) >= 0; }
  function skProjects(k) {
    if (k === "Treball en equip") return D.projects.filter(function (p) { return !p.hidden && p.team > 1; }).map(function (p) { return p.id; });
    if (SKM[k]) return SKM[k];
    return D.projects.filter(function (p) { return !p.hidden && (p.tools || []).some(function (t) { return t === k; }); }).map(function (p) { return p.id; });
  }
  function pickSkill(k) { bookSel = null; var i = skSel.indexOf(k); if (i >= 0) skSel.splice(i, 1); else skSel.push(k); renderSkShelf(); markSel(); }
  function skLink(li, k) {
    var n = skProjects(k).length + (SKPR[k] ? SKPR[k].length : 0); if (!n) return;
    li.classList.add("sk-link"); li.dataset.k = k; li.tabIndex = 0; li.setAttribute("role", "button"); if (n) li.appendChild(el("em", "sk-n", String(n)));
    li.addEventListener("click", function () { if (li.classList.contains("sk-off")) return; pickSkill(k); });
    li.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pickSkill(k); } });
  }
  function renderStrip() {
    var s = $("skill-strip"); if (!skillSel) { s.hidden = true; return; }
    var X = SKTXT[lang], ids = skProjects(skillSel); clear(s); s.hidden = false;
    var chip = el("button", "sk-chip", X.c + ": " + skillSel + " ×"); chip.type = "button"; chip.title = X.rm;
    chip.addEventListener("click", function () { skillSel = null; renderProjects(); }); s.appendChild(chip);
    s.appendChild(el("span", "sk-cnt", ids.length + X.of + visible.length + " " + X.pr));
    var pr = SKPR[skillSel];
    if (pr) { var w = el("span", "sk-also", X.also); pr.forEach(function (r) { var b = el("button", "sk-pr", X[r] + " →"); b.type = "button"; b.addEventListener("click", function () { go("experiencia"); }); w.appendChild(b); }); s.appendChild(w); }
    var bk = el("button", "sk-back", X.back); bk.type = "button"; bk.addEventListener("click", function () { go("competencies"); }); s.appendChild(bk);
  }
  function applySkill() {
    var ids = skillSel ? skProjects(skillSel) : null;
    document.querySelectorAll("#shelf .bk").forEach(function (b) { var on = !!ids && ids.indexOf(b.dataset.id) >= 0; b.classList.toggle("sk-hit", on); b.classList.toggle("sk-dim", !!ids && !on); });
    renderStrip();
  }
  /* ===== maqueta: prestatgeria dins de Competències ===== */
  var FUS = !/[?&]fus=0/.test(location.search);   /* PROVA: a Competències la prestatgeria obeeix els filtres de Projectes */
  function fusOK(id) { var p = byId(id); if (!p) return true; if (p.prac) return (profile === "all" || (id === "qual" && profile === "qual") || (id === "proc" && profile === "ops")) && (F.year === "all" || String(p.year) === F.year) && F.level === "all" && F.team === "all" && !F.fav;   /* pràctiques: Qualitat → perfil Qualitat, Processos → perfil Operacions; l any, per la data final */
    return (profile === "all" || (p.types || []).indexOf(profile) >= 0) && (F.level === "all" || p.level === F.level) && (F.year === "all" || p.year === F.year) && (F.team === "all" || (F.team === "solo") === isSolo(p.team)) && (!F.fav || isFeatured(p.id)); }
  function fusActive() { return FUS && (profile !== "all" || F.level !== "all" || F.year !== "all" || F.team !== "all" || F.fav); }
  function skOrder() {
    var L = D.projects.filter(function (p) { return !p.hidden; }).map(function (p) { return { id: p.id, p: p, k: p.year * 12 + (p.month || 0) }; });
    L.push({ id: "proc", prac: PRAC[0], k: 2026 * 12 + 5 }, { id: "qual", prac: PRAC[1], k: 2025 * 12 + 1 });
    return L.sort(function (a, b) { return b.k - a.k; });
  }
  /* fase d acord amb les dates: pràctiques acabades dins del grau (fins a la data final del grau) = grau; si no, màster */
  function pracPhase(id) { var r = ((D.experience && D.experience.roles) || []).filter(function (x) { return x.id === id; })[0], g = (D.education || []).filter(function (e) { return e.kind === "grau"; })[0]; return r && g && r.end <= g.end ? "grau" : "master"; }
  var PRAC = [{ id: "proc", ca: "Pràctiques · Processos", es: "Prácticas · Procesos", en: "Internship · Process" }, { id: "qual", ca: "Pràctiques · Qualitat", es: "Prácticas · Calidad", en: "Internship · Quality" }];
  var skOpenList = null;
  $("book").addEventListener("close", function () { skOpenList = null; });
  var bookSel = null, skSel = [];
  function skTxt(li) { var c = li.cloneNode(true); [].forEach.call(c.querySelectorAll(".sk-n"), function (e) { e.remove(); }); return c.textContent.trim(); }
  function skKeys() { return [].map.call(document.querySelectorAll("#skills-list .sk-link"), function (li) { return li.dataset.k; }).filter(function (k, i, all) { return all.indexOf(k) === i; }); }   /* sense repetits: durant la transició hi ha una còpia de Competències i el comptador deia «+5» en lloc de «+2» */
  function skillBooks(k) { return skProjects(k).concat(SKPR[k] || []); }
  function skillsOfBook(id) { return skKeys().filter(function (k) { return skillBooks(k).indexOf(id) >= 0; }); }
  function litSet() { var s = litSet0(); if (FUS && s) Object.keys(s).forEach(function (id) { if (!fusOK(id)) delete s[id]; }); else if (FUS && !s && fusActive()) { s = {}; skOrder().forEach(function (o) { if (fusOK(o.id)) s[o.id] = 1; }); } return s; }
  function litSet0() {
    var s = {};
    if (bookSel) { s[bookSel] = 1; return s; }
    if (skSel.length) { skillBooks(skSel[0]).forEach(function (i) { if (skSel.every(function (k) { return skillBooks(k).indexOf(i) >= 0; })) s[i] = 1; }); return s; }
    return null;
  }
  var skView = mobile ? "list" : (stored("portfoli-sk-view") === "list" ? "list" : "shelf");   /* Competències: mòbil = llista per defecte */
  var skAnimT = 0;
  function skRows(ord, lit, click, host) {
    ord.forEach(function (o) {
      var id = o.prac ? o.prac.id : o.p.id, it = o.prac ? byId(id) : o.p; if (!it) return;
      var irr = !!lit && !lit[id]; if (irr) { delete irrel[id]; return; }   /* a la llista, amb filtre només es veuen els llibres que toquen */
      delete irrel[id];
      var c = card(it); if (irr) c.classList.add("irrel");
      if (o.prac) c.classList.add("prac", "ph-" + pracPhase(id));
      c.addEventListener("click", function (e) { e.stopImmediatePropagation(); click(id, function (multi) { openBook(id, !multi); }); }, true);
      c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopImmediatePropagation(); click(id, function (multi) { openBook(id, !multi); }); } }, true);
      host.appendChild(c);
    });
  }
  function twoRows(row) {   /* mòbil: les competències del projecte triat ocupen dues files; la resta s'obre amb «+N» */
    if (!window.matchMedia("(max-width: 760px)").matches) return;
    var more = el("button", "sk-ac-chip sk-ac-ro sk-ac-more"), open = false, W = -1; more.type = "button"; row.appendChild(more);
    var chips = [].slice.call(row.children, 0, -1);
    function fit() {
      chips.forEach(function (c) { c.hidden = false; }); more.hidden = true;
      function rows() { var t = []; [].forEach.call(row.children, function (c) { if (!c.hidden && t.indexOf(c.offsetTop) < 0) t.push(c.offsetTop); }); return t.length; }
      if (rows() <= 2) return;
      more.hidden = false; more.setAttribute("aria-expanded", String(open));
      if (open) { more.textContent = "−"; return; }
      var n = 0; more.textContent = "+0";
      for (var k = chips.length - 1; k > 0 && rows() > 2; k--) { chips[k].hidden = true; more.textContent = "+" + (++n); }
    }
    more.addEventListener("click", function () { open = !open; fit(); });
    fit();
    if (window.ResizeObserver) new ResizeObserver(function () { if (row.offsetWidth !== W) { W = row.offsetWidth; fit(); } }).observe(row);
  }
  function renderSkShelf() {
    if (FUS && !mobile) skView = viewMode;   /* PROVA: la mateixa vista (prestatgeria/llista) a Projectes i a Competències */
    var host = $("sk-shelf"); if (!host) return;
    var oldR = {}; host.querySelectorAll(".bk").forEach(function (b) { oldR[b.dataset.id] = b.getBoundingClientRect(); }); clearTimeout(skAnimT);
    var pane = host.closest(".view"), before = FUS && mobile && window.fusCardCapture && pane && host.offsetParent && !pane.dataset.fusDir && host.querySelector(".card") ? window.fusCardCapture(pane) : null;
    clear(host);
    var lit = litSet(); renderSkLegend();
    var firstIrr = true;
    function slotFor(b, id) { var irr = !!lit && !lit[id]; if (irr) b.classList.add("irrel"); var s = el("div", "slot" + (irr && firstIrr ? " irrel-first" : "")); if (irr) firstIrr = false; s.appendChild(b); host.appendChild(s); }
    function click(id, open) {
      var up = !!lit && !!lit[id] && (skSel.length || bookSel === id);
      if (up) { var ks = skOrder().map(function (o) { return o.id; }).filter(function (i) { return lit[i]; }); skOpenList = ks.length > 1 ? ks : null; open(ks.length > 1); return; }
      if (FUS && !fusOK(id) && fusActive()) { F.level = F.year = F.team = "all"; F.fav = false; profile = "all"; try { var u0 = new URL(location.href); u0.searchParams.delete("p"); history.replaceState(null, "", u0); } catch (e) {} }   /* PROVA: un llibre descartat pels filtres de Projectes els esborra en seleccionar-lo */
      bookSel = id; skSel = []; if (FUS) { inSync = true; try { renderProjects1(); } finally { inSync = false; } fusChips(); fusSkChips(); } renderSkShelf(); markSel();
    }
    function hookPrev(b, id) {   /* PROVA: la mateixa targeta que a Projectes en passar per sobre */
      var pp = byId(id); if (!pp) return;
      function pv() { var lt = litSet(); showPreview(pp, b, !(lt && lt[id] && (skSel.length || bookSel === id))); }   /* si el clic filtra (1r clic) el botó és lila; si obre, verd */
      b.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") pv(); });
      b.addEventListener("pointerleave", hidePreview);
      b.addEventListener("focus", pv);
      b.addEventListener("blur", hidePreview);
    }
    function mkPrac(q) {
      var b = el("button", "bk prac ph-" + pracPhase(q.id)); b.type = "button"; b.dataset.id = q.id; if (seen[q.id]) b.classList.add("seen");
      b.style.setProperty("--w", "52px"); b.style.setProperty("--h", "240px");
      b.appendChild(el("span", "prac-band")); b.appendChild(el("span", "bk-title", T(q))); b.appendChild(el("span", "bk-year", ""));
      if (FUS) hookPrev(b, q.id);
      b.addEventListener("click", function () { hidePreview(); click(q.id, function (multi) { openBook(q.id, !multi); }); });
      slotFor(b, q.id);
    }
    var ord = skOrder(); if (lit) ord = ord.filter(function (o) { return lit[o.id]; }).concat(ord.filter(function (o) { return !lit[o.id]; }));
    host.classList.toggle("sk-list", skView === "list"); host.classList.toggle("rows", skView === "list"); $("sk-legend") && ($("sk-legend").hidden = skView === "list");
    if (skView === "list") skRows(ord, lit, click, host);
    else ord.forEach(function (o) {
      if (o.prac) { mkPrac(o.prac); return; }
      var p = o.p, b = el("button", "bk " + lv(p) + (p.ongoing ? " ongoing" : "")); b.type = "button"; b.dataset.id = p.id; b.dataset.ft = (p.types || [])[0] || ""; if (seen[p.id]) b.classList.add("seen");
      b.style.setProperty("--w", bookWidth(p.team) + "px"); b.style.setProperty("--h", (p.level === "Grau" ? 256 : 296) + "px");
      b.setAttribute("aria-label", T(p.title));
      if (isFeatured(p.id)) { b.classList.add("fav"); var st = el("span", "bk-star", "★"); st.setAttribute("aria-hidden", "true"); b.appendChild(st); }
      b.appendChild(decos(p.types));
      b.appendChild(el("span", "bk-title", T(p.spine || p.title))); b.appendChild(el("span", "bk-year", yl(p.year)));
      if (FUS) hookPrev(b, p.id);
      b.addEventListener("click", function () { hidePreview(); click(p.id, function (multi) { openBook(p.id, !multi); }); });
      slotFor(b, p.id);
    });
    var s = $("sk-strip2"); clear(s);
    var act = $("sk-active"); if (!act) { act = el("div", "sk-active"); act.id = "sk-active"; s.parentNode.insertBefore(act, s); } clear(act); act.hidden = !(skSel.length || bookSel) || (FUS && skSel.length > 0);   /* els filtres triats es veuen sota «Projectes destacats», com a Projectes */
    if (bookSel && !skSel.length && window.matchMedia("(max-width: 700px)").matches) act.hidden = true;   /* mòbil: ja surten a la capçalera de cada apartat */
    else if (bookSel && !skSel.length) {
      act.appendChild(el("span", "sk-active-l", lang === "en" ? "Skills in this project" : lang === "es" ? "Competencias de este proyecto" : "Competències d'aquest projecte"));
      var rowb = el("div", "sk-active-c"); act.appendChild(rowb);
      skillsOfBook(bookSel).forEach(function (k) {
        var li = document.querySelector("#skills-list .sk-link[data-k=\"" + k + "\"]"), nb = li && li.querySelector("b");
        rowb.appendChild(el("span", "sk-ac-chip sk-ac-ro", nb ? nb.textContent.trim() : (li ? skTxt(li) : k)));
      });
      twoRows(rowb);
    } else if (skSel.length) {
      act.appendChild(el("span", "sk-active-l", lang === "en" ? "Active filters" : lang === "es" ? "Filtros activos" : "Filtres actius"));
      var rowc = el("div", "sk-active-c"); act.appendChild(rowc);
    skKeys().filter(function (k) { return skSel.indexOf(k) >= 0; }).forEach(function (k) {
        var li = document.querySelector("#skills-list .sk-link[data-k=\"" + k + "\"]"), nb = li && li.querySelector("b"), nm = nb ? nb.textContent.trim() : (li ? skTxt(li) : k);
        var ch = el("button", "sk-ac-chip", nm + " "); ch.type = "button"; ch.appendChild(el("span", null, "×")); ch.setAttribute("aria-label", (lang === "en" ? "Remove " : lang === "es" ? "Quitar " : "Treure ") + nm);
        ch.addEventListener("click", function () { skSel = skSel.filter(function (x) { return x !== k; }); renderSkShelf(); markSel(); });
        rowc.appendChild(ch);
      });
    }
    var vmb = el("span", "seg sk-vm"); [["shelf", U("shelf")], ["list", U("list")]].forEach(function (m) { var bb = el("button", null, m[1]); bb.type = "button"; bb.setAttribute("aria-pressed", String(skView === m[0])); bb.addEventListener("click", function () { if (skView === m[0]) return; morphSk = true; var snap = morphSnap(); morphSk = false; skView = m[0]; store("portfoli-sk-view", skView); viewMode = mobile ? "list" : skView; store("portfoli-view", viewMode); renderSkShelf(); markSel(); renderProjects(); if (snap && window.fusAlignNow) window.fusAlignNow(); if (snap) { morphSk = true; morphRun(snap); morphSk = false; } }); vmb.appendChild(bb); }); s.appendChild(vmb);
    { s.appendChild(el("span", "sk-hint" + (lit ? " sk-hint-off" : ""), lang === "en" ? "Pick one or more skills, or a book, to see how they connect." : lang === "es" ? "Elige una o varias competencias, o un libro, para ver cómo se relacionan." : "Clica una o més competències, o un llibre, per veure com es relacionen.")); }
    var n = lit ? Object.keys(lit).length : 0;
    if (lit && !FUS) s.appendChild(el("span", "sk-cnt", n + " " + (lang === "en" ? (n === 1 ? "project" : "projects") : lang === "es" ? (n === 1 ? "proyecto" : "proyectos") : (n === 1 ? "projecte" : "projectes"))));
    var clr = el("button", "sk-clear", FUS ? U("clear") : (lang === "en" ? "Clear filters" : lang === "es" ? "Borrar filtros" : "Esborrar filtres") + " ×"); clr.type = "button"; clr.disabled = !lit && !fusActive();
    clr.addEventListener("click", function () { skSel = []; bookSel = null; if (fusActive()) { F.level = F.year = F.team = "all"; F.fav = false; setProfile("all"); } renderSkShelf(); markSel(); }); s.appendChild(clr); fusChips();
    if (FUS) fusEmpty(host);
    var tap = window.fusTap; if (tap && tap.view === pane) before = tap.snap; else tap = null;
    if (before) Promise.resolve().then(function () {
      if (window.fusAlignNow) window.fusAlignNow();
      if (!tap) { window.fusCardMorph(pane, before); return; }
      /* mòbil, projecte triat: sense morph (les altres s'esvaïen per sobre) ni espai reservat (deixava un buit): la pàgina s'ajusta i el contingut entra amb un fos curt */
      pane.style.minHeight = "";
      var c = pane.querySelector('.card[data-id="' + tap.id + '"]'), anim = document.body.animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      /* targeta de la primera pantalla: sense fos ni salt, només llisca al seu lloc i les altres desapareixen */
      if (c && c.offsetParent && tap.y + tap.top < window.innerHeight - 80) {
        c.style.animation = "none";
        var dy = tap.top - c.getBoundingClientRect().top;
        if (anim && Math.abs(dy) > 1) c.animate([{ transform: "translateY(" + dy + "px)" }, { transform: "none" }], { duration: 380, easing: "cubic-bezier(.45,.05,.2,1)" });
        return;
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });   /* a dalt de tot: es veuen els apartats amb el que hi ha triat i la targeta, sigui on sigui que s'hagi tocat */
      if (document.body.animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) [].forEach.call(pane.children, function (ch) { if (!ch.classList.contains("ct-head")) ch.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: "ease-out" }); });
    });   /* abans del primer pintat (amb un fotograma de retard la targeta parpellejava al lloc final) i amb els marges ja posats */   /* quan els xips de filtres ja són al seu lloc: si no, la llista començava 44px més avall */
    if (Object.keys(oldR).length && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      var mv = [];
      host.querySelectorAll(".bk").forEach(function (b) {
        var r0 = oldR[b.dataset.id]; if (!r0) return; var r1 = b.getBoundingClientRect(), dx = r0.left - r1.left, dy = r0.top - r1.top;
        if (Math.abs(dx) + Math.abs(dy) > 1) { b.style.transition = "none"; b.style.translate = dx + "px " + dy + "px"; mv.push(b); }
      });
      void host.offsetWidth;
      mv.forEach(function (b) { b.style.transition = "translate .7s cubic-bezier(.45,0,.2,1)"; b.style.translate = "0px 0px"; });
      skAnimT = setTimeout(function () { mv.forEach(function (b) { b.style.transition = ""; b.style.translate = ""; }); }, 780);
    }
  }
  function fusBuild() {   /* PROVA: estructura per files demanada (dissenyador) */
    var mt=document.querySelector(".sk-meta"), ab=$("about-text"); if(mt&&ab&&mt.parentNode.id!=="sobre-mi"&&mt.parentNode.id!=="about-side") ab.parentNode.appendChild(mt);
    var ib0=$("interests-block"); if(mt&&ib0&&!$("about-side")){ var sd=el("aside","about-side"); sd.id="about-side"; mt.parentNode.appendChild(sd); sd.appendChild(mt); sd.appendChild(ib0); }   /* idiomes i interessos, al costat de «Sobre mi» (al mòbil, a sota) */
    if ($("fus-r9")) return;
    var pf = $("pf-panel"), f = $("filters"), h = $("headline"), k = $("keywords");
    var desc = el("div", "fus-desc"); desc.appendChild(h); desc.appendChild(k); f.parentNode.insertBefore(desc, f);
    var vmN = $("view-mode"), clN = $("clear"), fr = f.querySelector(".fbar-r");
    var r9 = el("div", "fus-r9"); r9.id = "fus-r9";
    var cb = el("div", "fus-chips"); cb.id = "fus-sk-chips"; cb.appendChild(el("span", "fus-cc")); r9.appendChild(cb);
    var ctl = el("div", "fus-ctl"); ctl.id = "fus-ctl"; ctl.appendChild(vmN); ctl.appendChild(clN); r9.appendChild(ctl); if (fr && fr.parentNode) fr.parentNode.removeChild(fr);
    $("shelf-wrap").parentNode.insertBefore(r9, $("shelf-wrap"));
    var sl = $("skills-list"), s2 = $("sk-strip2"), rows = el("div", "fus-crows"); rows.id = "fus-crows";
    s2.parentNode.insertBefore(rows, s2); rows.appendChild(s2);
    var r6 = el("div", "fus-r6"), fv = $("f-fav").cloneNode(true); fv.id = "c-fav";
    fv.addEventListener("click", function () { F.fav = !F.fav; renderProjects(); });
    var cn = el("span", "fus-count"); cn.id = "fus-count-c"; var ch6 = el("span", "fus-hint"); ch6.id = "fus-c-hint"; r6.appendChild(fv); r6.appendChild(cn); r6.appendChild(ch6); rows.appendChild(r6);
    var r7 = el("div", "fus-r9"), c7 = el("div", "fus-chips"); c7.id = "fus-chips"; var cc = el("span", "fus-cc"); cc.id = "fus-cc-c"; c7.appendChild(cc); r7.appendChild(c7);
    var cbc = el("div", "fus-chips"); cbc.id = "fus-sk-chips-c"; cbc.appendChild(el("span", "fus-cc")); r7.insertBefore(cbc, c7);
    var ct2 = el("div", "fus-ctl"); ct2.id = "fus-c-ctl"; r7.appendChild(ct2); rows.appendChild(r7);
  }
  function fusChips() {
    if (!FUS) return; fusBuild(); var box = null, cc = $("fus-cc-c"), cn = $("fus-count-c"); clear(cc);
    var fvc = $("c-fav"); if (fvc) { fvc.setAttribute("aria-pressed", String(F.fav)); fvc.lastChild.textContent = U("featFilter"); }
    var c2 = $("fus-c-ctl"), s0 = $("sk-strip2"); if (c2 && s0) { var h6 = $("fus-c-hint"), vm0 = s0.querySelector(".sk-vm") || c2.querySelector(".sk-vm"), cl0 = s0.querySelector(".sk-clear") || c2.querySelector(".sk-clear"), sh0 = s0.querySelector(".sk-hint") || (h6 && h6.querySelector(".sk-hint")); clear(c2); if (vm0) c2.appendChild(vm0); if (cl0) c2.appendChild(cl0); if (h6) { clear(h6); if (sh0) h6.appendChild(sh0); } }   /* si la tira nova ja no els té (fusChips es crida dues vegades en canviar d idioma), es reaprofiten els del contenidor: abans desapareixia el botó Prestatgeria/Llista de Competències */
    var lit0 = litSet(), n0 = lit0 ? Object.keys(lit0).length : skOrder().length, tot0 = D.projects.filter(function (p) { return !p.hidden; }).length + 2, on0 = !!lit0 || fusActive();
    var pr0 = lang === "en" ? " projects and internships" : lang === "es" ? " proyectos y prácticas" : " projectes i pràctiques";
    cn.textContent = on0 ? (lang === "en" ? n0 + " of " + tot0 + pr0 : lang === "es" ? n0 + " de " + tot0 + pr0 : n0 + " de " + tot0 + pr0) : tot0 + pr0;
    box = cc;
    var items = [];
    [["profile-chips", function () { setProfile("all"); }], ["f-level", function () { F.level = "all"; }], ["f-year", function () { F.year = "all"; }], ["f-team", function () { F.team = "all"; }]].forEach(function (g) {
      var c = $(g[0]), on = c && c.querySelector("[aria-pressed=true]"); if (on && on !== c.querySelector("button")) items.push([on.textContent.trim(), g[1]]);
    });
    if (!items.length) return;
    box.appendChild(el("span", "fus-l", lang === "en" ? "Project filters" : lang === "es" ? "Filtros de proyectos" : "Filtres de projectes"));
    function mkp(it) { var b = el("button", "sk-ac-chip", it[0] + " "); b.type = "button"; b.appendChild(el("span", null, "×")); b.addEventListener("click", function (e) { e.stopPropagation(); it[1](); renderProjects(); }); return b; }
    if (window.innerWidth >= 761 || items.length < 2) { items.forEach(function (it) { box.appendChild(mkp(it)); }); requestAnimationFrame(fitProjectChips); return; }
    var wrap = el("span", "sk-more-w"), mb = el("button", "sk-ac-chip sk-more nf", nFilters(items.length)), pop = el("div", "sk-more-pop"); mb.type = "button"; mb.setAttribute("aria-expanded", "false"); pop.hidden = true;
    items.forEach(function (it) { pop.appendChild(mkp(it)); }); pop.appendChild(clearAll());
    mb.addEventListener("click", function (e) { e.stopPropagation(); pop.hidden = !pop.hidden; mb.setAttribute("aria-expanded", String(!pop.hidden)); });
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) { pop.hidden = true; mb.setAttribute("aria-expanded", "false"); } });
    wrap.appendChild(mb); wrap.appendChild(pop); box.appendChild(wrap);
  }
  var renderProjects0 = null;
  /* si la fila encara està amagada no es pot mesurar: s'ajusta en el moment que apareix, abans de pintar-se (si no, les etiquetes saltaven) */
  var fitW = window.WeakMap && new WeakMap(), fitRO = window.ResizeObserver && fitW && new ResizeObserver(function (es) {
    es.forEach(function (en) { var t = en.target, w = Math.round(en.contentRect.width); if (fitW.get(t) === w) return; fitW.set(t, w); if (!w) return; if (t.id === "fus-cc-c") fitProjectChips(); else fusSkChips(undefined, t.parentNode.id); });
  });
  function fitWatch(box) { if (fitRO) fitRO.observe(box); }
  function clearAll() {
    var b = el("button", "sk-more-all", lang === "en" ? "Clear all" : lang === "es" ? "Borrar todo" : "Esborra-ho tot"); b.type = "button";
    b.addEventListener("click", function (e) { e.stopPropagation(); var c = [].filter.call(document.querySelectorAll("#clear, .sk-clear"), function (x) { return x.offsetWidth; })[0]; if (c) c.click(); });
    return b;
  }
  function fitProjectChips() {   /* ordinador: els filtres de projectes, en una sola línia; els que no hi caben van a «+N» */
    var box = $("fus-cc-c"); if (!box || window.innerWidth < 761 || !box.offsetWidth) return;
    var old = box.querySelector(".sk-more-w"); if (old) { [].slice.call(old.querySelectorAll(".sk-more-pop > .sk-ac-chip")).forEach(function (c) { box.insertBefore(c, old); }); box.removeChild(old); }
    var chips = [].slice.call(box.querySelectorAll(":scope > .sk-ac-chip")), first = box.firstElementChild; if (chips.length < 2) return;
    fitWatch(box);
    function wraps() { var l = box.lastElementChild.getBoundingClientRect(), f = first.getBoundingClientRect(); return l.top > f.bottom - 2 || l.right > box.getBoundingClientRect().right + 1; }
    if (!wraps()) return;
    var wrap = el("span", "sk-more-w"), mb = el("button", "sk-ac-chip sk-more", ""), pop = el("div", "sk-more-pop"); mb.type = "button"; mb.setAttribute("aria-expanded", "false"); pop.hidden = true; wrap.appendChild(mb); wrap.appendChild(pop); box.appendChild(wrap);
    while (chips.length) { pop.insertBefore(chips.pop(), pop.firstChild); mb.textContent = chips.length ? "+" + pop.children.length : nFilters(pop.children.length); mb.classList.toggle("nf", !chips.length); if (!wraps()) break; }
    pop.appendChild(clearAll());
    mb.addEventListener("click", function (e) { e.stopPropagation(); pop.hidden = !pop.hidden; mb.setAttribute("aria-expanded", String(!pop.hidden)); });
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) { pop.hidden = true; mb.setAttribute("aria-expanded", "false"); } });
  }
  window.addEventListener("hashchange", function () { setTimeout(fitProjectChips, 150); setTimeout(fitProjectChips, 900); });
  window.addEventListener("resize", function () { clearTimeout(fitProjectChips.t); fitProjectChips.t = setTimeout(fitProjectChips, 150); });
  /* el desplegable no ha de fer créixer la pàgina: si per sota no hi cap, s’obre cap amunt */
  document.addEventListener("click", function (e) {
    var mb = e.target.closest && e.target.closest(".sk-more"); if (!mb) return;
    var root = document.documentElement, pop = mb.parentNode.querySelector(".sk-more-pop"); if (!pop || !pop.hidden) return;
    var before = root.scrollHeight; pop.classList.remove("up");
    setTimeout(function () { if (!pop.hidden && pop.getBoundingClientRect().bottom + window.scrollY > before - 4) pop.classList.add("up"); }, 0);
  }, true);
  function fitHeadline() {   /* mòbil: la frase del perfil cap en una sola línia */
    var h = $("headline"); if (!h) return; h.style.fontSize = ""; h.style.whiteSpace = "";
    if (window.innerWidth > 760 || !h.offsetWidth || !h.textContent) return;
    h.style.whiteSpace = "nowrap"; var fs = parseFloat(getComputedStyle(h).fontSize);
    while (h.scrollWidth > h.clientWidth && fs > 10.5) { fs -= .25; h.style.setProperty("font-size", fs + "px", "important"); }
    if (h.scrollWidth > h.clientWidth) h.style.whiteSpace = "";   /* pantalla molt estreta: millor dues línies que tallada */
  }
  if ($("headline")) { new MutationObserver(function () { requestAnimationFrame(fitHeadline); }).observe($("headline"), { childList: true, characterData: true, subtree: true }); window.addEventListener("resize", fitHeadline); window.addEventListener("hashchange", function () { setTimeout(fitHeadline, 60); }); setTimeout(fitHeadline, 300); }
  function fusEmpty(host) {   /* PROVA: sense cap llibre, Competències mostra també l'avís i la teranyina amb l'aranya */
    var wrap = $("sk-wrap");
    if (!wrap) { wrap = el("div", "shelf-wrap"); wrap.id = "sk-wrap"; host.parentNode.insertBefore(wrap, host); wrap.appendChild(host); }
    var lt = litSet(), empty = lt ? !Object.keys(lt).length : !host.querySelector(".bk, .card");
    wrap.classList.toggle("empty", empty);
    var asList = mobile || skView === "list";
    wrap.classList.toggle("list-empty", empty && asList); wrap.classList.toggle("as-list", asList && !empty);
    if (asList) { var oldW = wrap.querySelector(".cobweb"); if (oldW) oldW.parentNode.removeChild(oldW); }   /* l’aranya és només de la prestatgeria */
    if (empty) {
      if (!host.querySelector(".shelf-msg")) host.insertBefore(el("div", "shelf-msg wipe", U("empty")), host.firstChild);
      if (!asList && !wrap.querySelector(".cobweb")) { var cw = cobweb(); cw.id = "sk-cobweb"; wrap.appendChild(cw); }
    }
  }
  function renderSkLegend() {
    var g = $("sk-legend"); if (!g) return; clear(g);
    function pair(cls, label) { var s = el("span", "lg"); s.appendChild(el("span", "mini " + cls)); s.appendChild(document.createTextNode(label)); return s; }
    g.appendChild(pair("master", U("master"))); g.appendChild(pair("grau", U("grau")));
    g.appendChild(pair("prac", T({ ca: "Pràctiques", es: "Prácticas", en: "Internship" })));
    var st = el("span", "lg"); st.appendChild(el("span", "mini-star", "★")); st.appendChild(document.createTextNode(T({ ca: "Destacat", es: "Destacado", en: "Featured" }))); g.appendChild(st);
  }
  function markSel() {
    var rel = {}, direct = {}, ok = null;
    if (bookSel) skillsOfBook(bookSel).forEach(function (k) { direct[k] = 1; });
    else if (skSel.length) {
      skSel.forEach(function (k) { direct[k] = 1; }); ok = {};
      Object.keys(litSet()).forEach(function (id) { skillsOfBook(id).forEach(function (k) { ok[k] = 1; if (!direct[k]) rel[k] = 1; }); });
    }
    var lit = litSet(), only = null;   /* amb filtres de projectes actius (p. ex. «Projectes destacats») i cap competència/llibre triats: les competències d’aquests projectes es ressalten i la resta queda en gris */
    if (FUS && lit && !bookSel && !skSel.length && fusActive()) { only = {}; Object.keys(lit).forEach(function (id) { skillsOfBook(id).forEach(function (k) { only[k] = 1; }); }); ok = only; Object.keys(only).forEach(function (k) { if (!direct[k]) rel[k] = 1; }); }   /* les altres es posen en gris (com quan es tria una competència), no s’amaguen */
    document.querySelectorAll("#skills-list .sk-link").forEach(function (li) {
      var k = li.dataset.k; li.classList.toggle("on", !!direct[k]); li.classList.toggle("rel", !!rel[k]);
      var off = !!ok && !ok[k];
      var nEl = li.querySelector(".sk-n"); if (nEl) nEl.textContent = String(lit ? skillBooks(k).filter(function (i) { return lit[i]; }).length : skillBooks(k).length);
      li.classList.toggle("sk-soft", !!bookSel && !direct[k]); li.classList.toggle("sk-off", off); li.setAttribute("aria-disabled", String(off));
    });
    $("skills-list").classList.toggle("sk-bybook", !!bookSel && !skSel.length);   /* projecte triat: les seves competències es veuen en blanc, no com a filtres marcats */
    document.querySelectorAll("#skills-list .skill-group").forEach(function (g) { var n = g.querySelectorAll(".sk-link.on").length, b = g.querySelector(".sk-gn"); if (b) { var txt = n ? String(n) : "";
        if (n && window.matchMedia("(max-width: 700px)").matches) { var f1 = g.querySelector(".sk-link.on"), nb = f1.querySelector("b"), t1 = ""; if (nb) t1 = nb.textContent; else [].forEach.call(f1.childNodes, function (c) { if (c.nodeType === 3) t1 += c.textContent; }); txt = (t1.trim() || f1.textContent.trim()) + (n > 1 ? " +" + (n - 1) : ""); }   /* mòbil: a la capçalera es llegeix què hi ha triat, no només quantes */
        b.textContent = txt; b.hidden = !n; }
      /* mòbil: un grup sense res per triar surt en gris i no s’obre */
      if (!window.matchMedia("(max-width: 700px)").matches) { g.classList.remove("sk-dead"); return; }
      var h = g.querySelector("h3"), was = g.classList.contains("sk-dead"), dead = !g.querySelector(".sk-link:not(.sk-off):not(.sk-soft)");
      g.classList.toggle("sk-dead", dead); if (!h) return; h.setAttribute("aria-disabled", String(dead));
      if (dead) { if (!g.classList.contains("shut")) { g.classList.add("shut"); g.dataset.reopen = "1"; } }
      else if (was && g.dataset.reopen) { g.classList.remove("shut"); delete g.dataset.reopen; }
      h.setAttribute("aria-expanded", String(!g.classList.contains("shut"))); });
    if (FUS && !inSync) { inSync = true; renderProjects1(); fusSkChips(); inSync = false; }
  }
  (D.experience.roles || []).forEach(function (r) { if (byId(r.id)) return; D.projects.push({ id: r.id, hidden: true, prac: true, level: "Pràctiques", year: +r.end.slice(0, 4), month: +r.end.slice(5), period: r.period, title: r.title, spine: r.title, context: D.experience.org, summary: r.intro, did: r.did, result: r.main && r.main.result, tools: r.tags, types: [] }); });
  var inSync = false;
  function renderProjects() { renderProjects1(); if (FUS && $("sk-shelf") && !inSync) { inSync = true; renderSkShelf(); markSel(); inSync = false; } fusSkChips(); }
  function nFilters(n) { return n + (lang === "en" ? " filters" : lang === "es" ? " filtros" : " filtres"); }
  function fusSkChips(lim, id) {
    if (id === undefined) { fusSkChips(lim, "fus-sk-chips-c"); id = "fus-sk-chips"; }
    if (lim === undefined) lim = window.innerWidth < 761 ? 1 : 99;   /* ordinador: tots els xips a la vista; «+N» només si no hi caben */
    if (!FUS) return; var box = $(id);
    if (!box) { fusBuild(); box = $(id); }
    if (!box) return;
    box = box.querySelector(".fus-cc"); clear(box); if (!skSel.length && !bookSel) return;
    box.appendChild(el("span", "fus-l", bookSel && !skSel.length ? (lang === "en" ? "Selected book" : lang === "es" ? "Libro elegido" : "Llibre triat") : lang === "en" ? "Skill filters" : lang === "es" ? "Filtros de competencias" : "Filtres de competències"));
    var items = [];   /* PROVA: {nm, rm}: es mostren els 2 primers xips i la resta, dins d'un «+N» desplegable */
    if (bookSel) { var bp = byId(bookSel); items.push({ nm: bp ? T(bp.spine || bp.title) : bookSel, rm: function () { bookSel = null; skSel = []; renderProjects(); } }); }
    skKeys().filter(function (k) { return skSel.indexOf(k) >= 0; }).forEach(function (k) {
      var li = document.querySelector("#skills-list .sk-link[data-k=\"" + k + "\"]"), nb = li && li.querySelector("b"), nm = nb ? nb.textContent.trim() : (li ? skTxt(li) : k);
      items.push({ nm: nm, rm: function () { skSel = skSel.filter(function (x) { return x !== k; }); renderSkShelf(); markSel(); } });
    });
    if (window.innerWidth < 761) lim = items.length > 1 ? 0 : 1;   /* mòbil: amb més d’un filtre, un sol botó «N filtres» que desplega la llista */
    function mk(it, cls) { var b = el("button", cls || "sk-ac-chip", it.nm + " "); b.type = "button"; b.appendChild(el("span", null, "×")); b.addEventListener("click", function (e) { e.stopPropagation(); it.rm(); }); return b; }
    items.slice(0, lim).forEach(function (it) { box.appendChild(mk(it)); });
    if (items.length > lim) {
      var rest = items.slice(lim), wrap = el("span", "sk-more-w"), mb = el("button", "sk-ac-chip sk-more" + (window.innerWidth < 761 ? " nf" : ""), window.innerWidth < 761 ? nFilters(rest.length) : "+" + rest.length); mb.type = "button"; mb.setAttribute("aria-expanded", "false");
      mb.title = lang === "en" ? "Show all skill filters" : lang === "es" ? "Ver todos los filtros de competencias" : "Veure tots els filtres de competències";
      var pop = el("div", "sk-more-pop"); pop.hidden = true; rest.forEach(function (it) { pop.appendChild(mk(it)); }); pop.appendChild(clearAll());
      mb.addEventListener("click", function (e) { e.stopPropagation(); pop.hidden = !pop.hidden; mb.setAttribute("aria-expanded", String(!pop.hidden)); });
      document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) { pop.hidden = true; mb.setAttribute("aria-expanded", "false"); } });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") { pop.hidden = true; mb.setAttribute("aria-expanded", "false"); } });
      wrap.appendChild(mb); wrap.appendChild(pop); box.appendChild(wrap);
    }
    fitWatch(box); if (lim > 0 && items.length > 1) (function () { var cut = [].some.call(box.querySelectorAll(":scope > .sk-ac-chip:not(.sk-more)"), function (c) { return c.scrollWidth > c.clientWidth + 1; }); var last = box.lastElementChild; if (!box.offsetWidth) return; if (cut || (window.innerWidth >= 761 && last && last.getBoundingClientRect().right > box.getBoundingClientRect().right + 1)) fusSkChips(Math.min(lim, items.length) - 1, id); })();   /* si no hi caben sencers, un xip menys a la fila */
  }
  if (FUS) window.addEventListener("hashchange", function () { fusSkChips(); queueMicrotask(fusSkChips.bind(null, undefined, undefined)); setTimeout(function () { fusSkChips(); }, 120); setTimeout(function () { fusSkChips(); }, 900); });
  if (FUS) window.addEventListener("resize", function () { clearTimeout(fusSkChips.t); fusSkChips.t = setTimeout(function () { fusSkChips(); }, 120); });
  if (FUS) new MutationObserver(function () { setTimeout(function () { fusSkChips(); if (typeof fusChips === "function") fusChips(); }, 150); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });   /* PROVA: els xips es tornen a escriure en canviar d idioma */
  function renderProjects1() {
    if (FUS && !mobile) skView = viewMode;
    var P = D.profiles[profile];
    $("f-fav").setAttribute("aria-pressed", String(F.fav)); $("f-fav").lastChild.textContent = U("featFilter"); $("f-fav").title = U("featTip");
    press(pc, profile); press($("f-level"), F.level); press($("f-year"), F.year); press($("f-team"), F.team); press($("view-mode"), viewMode);
    $("headline").textContent = profile === "all" ? "" : T(P.headline);   // amb «Tots» el panell es queda més baix
    var kw = clear($("keywords"));
    if (profile !== "all") P.keywords.forEach(function (k) { kw.appendChild(el("li", null, T(k))); });
    function isRel(p) { return profile === "all" || (p.types || []).indexOf(profile) >= 0; }
    var shelfOn = viewMode === "shelf";
    current = visible.filter(function (p) {
      return (isRel(p) || shelfOn) &&                           // perfil: a la prestatgeria els poc rellevants surten en gris a la dreta; a la llista s'amaguen
             (F.level === "all" || p.level === F.level) &&
             (F.year === "all" || p.year === F.year) &&
             (F.team === "all" || (F.team === "solo") === isSolo(p.team)) &&
             (!F.fav || isFeatured(p.id));
    }).map(function (p, i) { return { p: p, i: i }; })
      .sort(function (a, b) { var ra = isRel(a.p), rb = isRel(b.p); if (ra !== rb) return ra ? -1 : 1;
        return (b.p.year - a.p.year) || ((b.p.month || 0) - (a.p.month || 0)) || (score(b.p) - score(a.p)) || (a.i - b.i); })   /* més recent primer: any i després mes */
      .map(function (x) { return x.p; });
    if (skillSel && !shelfOn) { var skIds = skProjects(skillSel); current = current.filter(function (p) { return skIds.indexOf(p.id) >= 0; }); }
    if (FUS && skSel.length) current = current.filter(function (p) { return skSel.every(function (k) { return skillBooks(k).indexOf(p.id) >= 0; }); });   /* PROVA: les competències triades filtren també Projectes */
    var matchF = isRel;
    if (FUS && shelfOn) {   /* PROVA: a la prestatgeria cap filtre treu llibres: els que no encaixen es posen en gris al seu lloc (com a Competències) */
      matchF = function (p) { return isRel(p) && (F.level === "all" || p.level === F.level) && (F.year === "all" || p.year === F.year) && (F.team === "all" || (F.team === "solo") === isSolo(p.team)) && (!F.fav || isFeatured(p.id)) && (!skSel.length || skSel.every(function (k) { return skillBooks(k).indexOf(p.id) >= 0; })) && (!bookSel || p.id === bookSel); };
      current = visible.slice().sort(function (a, b) { var ma = matchF(a), mb = matchF(b); if (ma !== mb) return ma ? -1 : 1; return (b.year - a.year) || ((b.month || 0) - (a.month || 0)) || (score(b) - score(a)); });
    }
    irrel = {}; current.forEach(function (p) { if (!matchF(p)) irrel[p.id] = 1; });
    var relN = current.length - Object.keys(irrel).length;
    /* sense cap llibre: la prestatgeria es queda buida, amb una teranyina i una aranya a la cantonada dreta */
    $("shelf-wrap").hidden = !shelfOn;
    if (shelfOn && !$("cobweb")) { $("shelf-wrap").appendChild(cobweb());  }
    var exitSpider = shelfOn && (FUS ? relN > 0 : current.length) && $("shelf-wrap").classList.contains("empty");   /* tornen els llibres: l'aranya cau i marxa pel forat */
    $("shelf-wrap").classList.toggle("empty", FUS && shelfOn ? relN === 0 : !current.length);
    $("legend").hidden = !shelfOn || (FUS ? relN === 0 : !current.length); renderLegend();
    $("projects").hidden = shelfOn;
    if (shelfOn) { renderShelf(); if (exitSpider) spiderExit(); }
    else { var box = clear($("projects")); current.forEach(function (p) { box.appendChild(card(p)); }); }
    $("empty").hidden = relN > 0;
    $("empty").classList.toggle("shelf-mode", shelfOn);   // prestatgeria: en pantalla gran l'avís va dins la lleixa (rebuild) i aquest s'amaga per CSS; en mòbil, a sota
    var active = profile !== "all" || F.level !== "all" || F.year !== "all" || F.team !== "all" || F.fav || !!skillSel || (FUS && (skSel.length > 0 || !!bookSel));
    $("clear").disabled = !active;
    /* opcions que donarien 0 projectes (amb la resta de filtres actius): apagades però clicables, per poder veure la teranyina */
    [[pc, "profile"], [$("f-level"), "level"], [$("f-year"), "year"], [$("f-team"), "team"]].forEach(function (g) {
      Array.prototype.forEach.call(g[0].children, function (b) {
        var v = b.dataset.v, f = { profile: profile, level: F.level, year: F.year, team: F.team }; f[g[1]] = v;
        var only = FUS && bookSel && !skSel.length && visible.some(function (p) { return p.id === bookSel; }) ? bookSel : null;   /* amb un llibre triat, només queden actius els filtres que té */
        var n = v === "all" ? 1 : visible.filter(function (p) {
          return (!only || p.id === only) && (f.profile === "all" || (p.types || []).indexOf(f.profile) >= 0) && (f.level === "all" || p.level === f.level) && (f.year === "all" || String(p.year) === String(f.year)) &&
                 (f.team === "all" || (f.team === "solo") === isSolo(p.team)) && (!F.fav || isFeatured(p.id));
        }).length;
        b.classList.toggle("none", n === 0);
        if (g[1] !== "profile") b.disabled = n === 0 && b.getAttribute("aria-pressed") !== "true" && window.matchMedia("(max-width: 760px)").matches;   /* mòbil: una opció sense cap projecte no es pot triar */
      });
    });
    (function () {   /* «Projectes destacats» també s’apaga quan donaria zero */
      var ok = F.fav || visible.some(function (p) { return isFeatured(p.id) && (profile === "all" || (p.types || []).indexOf(profile) >= 0) && (F.level === "all" || p.level === F.level) && (F.year === "all" || String(p.year) === String(F.year)) && (F.team === "all" || (F.team === "solo") === isSolo(p.team)) && (!FUS || ((!skSel.length || skSel.every(function (k) { return skillBooks(k).indexOf(p.id) >= 0; })) && (!bookSel || skSel.length || p.id === bookSel || !visible.some(function (q) { return q.id === bookSel; })))); });
      [$("f-fav"), $("c-fav")].forEach(function (b) { if (!b) return; b.classList.toggle("none", !ok); b.disabled = !ok && window.matchMedia("(max-width: 760px)").matches; });
    })();
    /* mòbil: el botó «Filtres» diu quants filtres de nivell/any/tipus hi ha posats (amb el plec tancat no es veuen) */
    var nf = (F.level !== "all") + (F.year !== "all") + (F.team !== "all");
    $("f-badge").textContent = nf; $("f-badge").hidden = !nf;
    $("count").textContent = (active ? U("showing")(FUS && shelfOn ? relN : (profile === "all" ? current.length : relN), visible.length) : visible.length + U("nProjects")) +
      "";   /* mòbil: sense l'avís, perquè càpiga en una línia */
    applySkill(); setTimeout(applySkill, 900);
    if (typeof topBtn !== "undefined") updateTop();
  }

  /* ============ LLIBRE OBERT ============ */
  var bookDlg = $("book"), bookEl = $("book-el"), order = [], idx = 0, turning = false;
  var seen = {}; try { seen = JSON.parse(sessionStorage.getItem("pf-seen") || "{}") || {}; } catch (e) { seen = {}; }   // llibres que ja s'han obert (es veuen més apagats a la prestatgeria i a la llista)
  bookDlg.addEventListener("close", function () { clearTimeout(openT); if (finObre) finObre(); senseVol(); senseFulls(); tancant = false; bookDlg.classList.remove("entrant", "sortint"); bookEl.classList.remove("opening", "closing", "rapid", "ns"); bookEl.style.animation = ""; renderProjects(); if (tornat) { var tn = tornat; tornat = null; [].forEach.call(document.querySelectorAll(".bk"), function (b) { if (tn.indexOf(b.dataset.id) < 0) return; b.classList.add("posat"); void b.offsetWidth; requestAnimationFrame(function () { requestAnimationFrame(function () { b.classList.remove("posat"); }); }); }); } });
  /* presentació en l'idioma actual: els camps de d[lang] (video, poster, thumbs, slides) substitueixen els del català */
  function deckFor(d) {
    var o = d[lang]; if (!o) return d;
    var r = {}, k;
    for (k in d) if (k !== "es" && k !== "en") r[k] = d[k];
    for (k in o) r[k] = o[k];
    return r;
  }
  /* precàrrega de la presentació: totes les diapositives i miniatures, una a una i en ordre (la primera arriba abans).
     Es crida en passar per sobre del llibre (o de la targeta destacada) i en obrir-lo. */
  var warmed = {};
  function warmDeck(p) {
    if (!p || !p.deck) return;
    var d = deckFor(p.deck), key = p.id + "-" + lang;
    if (warmed[key] || !d.slides) return;
    warmed[key] = true;
    var n = (d.chapters || []).length, i = 0;
    (function nextImg() {
      if (i >= n) return;
      var k = String(++i).padStart(2, "0"), a = new Image(), done = false;
      a.onload = a.onerror = function () { if (!done) { done = true; nextImg(); } };
      a.src = d.slides + k + ".jpg";
      if (d.thumbs) { var t = new Image(); t.src = d.thumbs + k + ".jpg"; }
    })();
  }
  /* amb l'estalvi de dades activat (mòbil) el vídeo no es baixa fins que es reprodueix */
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  /* ----- presentació com a visor de diapositives; les que tenen animació es reprodueixen soles (només el seu tros del vídeo) ----- */
  /* cada animació és un vídeo curt a part (d.clips); es baixen tots, un darrere l’altre, en obrir el llibre, i així comencen a l’instant */
  var clipBlob = {};
  function baixaClip(u, fi) {
    if (clipBlob[u] || !window.fetch) { if (fi) fi(); return; }
    clipBlob[u] = "baixant";
    fetch(u).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { clipBlob[u] = URL.createObjectURL(b); }).catch(function () { delete clipBlob[u]; }).then(function () { if (fi) fi(); });
  }
  function deckView(d) {
    var chs = d.chapters || [], n = chs.length, cur = 0, clip = null, inVideo = false, fullMode = false;
    var box = el("div", "dv"), stage = el("div", "dv-stage"), img = el("img", "dv-img");
    var v = el("video"); v.preload = "auto"; v.setAttribute("playsinline", ""); v.hidden = true;   /* el vídeo sencer només es baixa si es demana */ /* sense «poster»: mostrava la portada del vídeo sobre la diapositiva mentre el vídeo carregava */
    var prev = el("button", "dv-nav prev", "‹"), next = el("button", "dv-nav next", "›");
    prev.type = next.type = "button"; prev.setAttribute("aria-label", U("prevSl")); next.setAttribute("aria-label", U("nextSl"));
    /* animació curta: sense barra (tapava la diapositiva). Un sol botó rodó que diu l’estat: carregant, en marxa (pausa i anell que avança), aturada (▶) o acabada (↻) */
    var ctl = el("div", "dv-ctl"), pp = el("button", "dv-pp");
    pp.type = "button";
    pp.innerHTML = '<svg viewBox="0 0 36 36" aria-hidden="true"><circle class="pp-a" cx="18" cy="18" r="14.2"/><circle class="pp-b" cx="18" cy="18" r="14.2" pathLength="100"/><path class="pp-play" d="M14.5 11.5v13l10.5-6.5z"/><path class="pp-pause" d="M12.8 12h3.6v12h-3.6zM19.6 12h3.6v12h-3.6z"/><path class="pp-end" d="M23.6 14.2A7 7 0 1 0 25 18.4M24.4 10.6v4.2h-4.2"/></svg>';
    var carrega = false;
    ctl.hidden = true; ctl.appendChild(pp);
    var tag = el("span", "dv-tag"); tag.hidden = true;
    stage.appendChild(img); stage.appendChild(v); stage.appendChild(prev); stage.appendChild(next); stage.appendChild(ctl); stage.appendChild(tag);
    var bar = el("div", "dv-bar"), count = el("span", "dv-count"), act = el("button", "dv-act"), full = el("button", "dv-act ghost"), fs = el("button", "dv-act ghost");
    act.type = full.type = fs.type = "button"; fs.textContent = U("fsBtn"); fs.setAttribute("aria-label", U("fsBtn"));
    bar.appendChild(count); bar.appendChild(act); bar.appendChild(full);
    bar.appendChild(fs);
    var strip = el("div", "chapters"); strip.setAttribute("role", "group"); strip.setAttribute("aria-label", U("slides"));
    function isAnim(i) { return (d.anim || []).indexOf(i + 1) >= 0; }
    var btns = chs.map(function (t, i) {
      var b = el("button", "chap"); b.type = "button"; b.setAttribute("aria-label", U("slide") + " " + (i + 1) + (isAnim(i) ? " · " + U("animTag") : ""));
      var im = el("img"); im.src = d.thumbs + String(i + 1).padStart(2, "0") + ".jpg"; im.alt = ""; im.loading = "lazy";
      b.appendChild(im); b.appendChild(el("span", null, String(i + 1)));
      if (isAnim(i)) b.appendChild(el("i", "chap-anim", "▶"));
      b.addEventListener("click", function () { show(i, true); });
      strip.appendChild(b); return b;
    });
    function two(i) { return String(i + 1).padStart(2, "0"); }
    function font(u, mut) { v.muted = mut; if (v._u !== u) { v._u = u; v.src = u; } }
    function clipDe(i) { return d.clips + two(i) + ".mp4"; }
    function seguent(i) { for (var k = i + 1; k < n; k++) if (isAnim(k)) return k; return -1; }
    if (!saveData) setTimeout(function () { var k = -1; (function mes() { k = seguent(k); if (k >= 0 && box.isConnected) baixaClip(clipDe(k), mes); })(); }, 900);   /* quan el llibre ja s’ha obert */
    function mode(kind) {   // "img" | "clip" | "full"
      inVideo = kind !== "img"; fullMode = kind === "full";
      v.hidden = !inVideo; img.hidden = false;   // la imatge es queda a sota fins que el vídeo té fotograma (així no surt negre)
      v.controls = fullMode; ctl.hidden = kind !== "clip";
      prev.hidden = next.hidden = fullMode;
      if (kind === "img") { seekTok++; v.pause(); clip = null; tag.hidden = true; }
      refresh();
    }
    function refresh() {
      count.textContent = (cur + 1) + " / " + n;
      btns.forEach(function (b, i) { b.classList.toggle("on", i === cur); });
      act.hidden = !isAnim(cur) || inVideo;
      act.textContent = U("playAnim");
      full.textContent = fullMode ? U("backSlides") : U("fullVid");
    }
    function ppIcon() {
      var fi = !carrega && v.ended, s = carrega ? "load" : fi ? "end" : v.paused ? "stop" : "play";
      if (pp.dataset.s !== s) { pp.dataset.s = s; pp.setAttribute("aria-label", T({ load: { ca: "Carregant l'animació", es: "Cargando la animación", en: "Loading animation" }, play: { ca: "Atura l'animació", es: "Pausar la animación", en: "Pause animation" }, stop: { ca: "Reprodueix l'animació", es: "Reproducir la animación", en: "Play animation" }, end: { ca: "Torna a reproduir l'animació", es: "Volver a reproducir la animación", en: "Replay animation" } }[s])); }
      pp.style.setProperty("--p", clip && !carrega ? fi ? 100 : Math.max(0, Math.min(100, v.currentTime / (v.duration || 1) * 100)).toFixed(1) : 0);
    }
    /* al llibre, el botó fa sempre 26 px de pantalla (la pàgina s’encongeix segons el text) */
    function midaPP() { pp.style.removeProperty("--pw"); if (narrow() || stage.classList.contains("fs-fake")) return; var k = pp.getBoundingClientRect().width / 30; if (k > 0) pp.style.setProperty("--pw", (26 / k).toFixed(1) + "px"); }
    v.addEventListener("error", function () { if (clip) { carrega = false; ppIcon(); } });
    function show(i, user) {
      cur = Math.max(0, Math.min(n - 1, i));
      img.src = d.slides + two(cur) + ".jpg"; img.alt = U("slide") + " " + (cur + 1);
      img.classList.remove("swap"); void img.offsetWidth; img.classList.add("swap");
      mode("img");
      var sc = btns[cur]; if (sc && strip.scrollTo) strip.scrollTo({ left: sc.offsetLeft - strip.clientWidth / 2 + sc.offsetWidth / 2, behavior: "smooth" });
      [cur - 1, cur + 1].forEach(function (k) { if (k >= 0 && k < n) { var pl = new Image(); pl.src = d.slides + two(k) + ".jpg"; } });   // precarrega les veïnes
      if (user) { var sg = seguent(cur); if (sg >= 0) baixaClip(clipDe(sg)); }
      if (user && isAnim(cur)) playClip();   // en arribar a una diapositiva amb animació, es reprodueix sola
    }
    function waitFrame() {   // el vídeo no es veu fins que el salt s'ha completat: evita el fotograma negre
      v.classList.add("wait");
      clearTimeout(waitFrame.t); waitFrame.t = setTimeout(function () { v.classList.remove("wait"); }, 1800);
    }
    v.addEventListener("seeked", function () { v.classList.remove("wait"); });
    v.addEventListener("playing", function () { v.classList.remove("wait"); carrega = false; ppIcon(); });
    v.addEventListener("waiting", function () { if (clip && !v.paused) { carrega = true; ppIcon(); } });
    function playClip() {
      var u = clipDe(cur), b = clipBlob[u];
      font(b && b !== "baixant" ? b : u, true); clip = {}; mode("clip"); midaPP();
      tag.textContent = U("animTag"); tag.hidden = false; setTimeout(function () { tag.hidden = true; }, 2200);
      carrega = true; waitFrame(); seekPlay(0); ppIcon();
    }
    /* el salt a un segon només val quan el vídeo ja té les metadades; abans es perdia i la diapositiva s'animava des del principi (imatge que no corresponia) */
    var seekTok = 0;
    function seekPlay(t) {
      var tok = ++seekTok;
      function go() { if (tok !== seekTok) return; if (v.currentTime !== t) v.currentTime = t; var pr = v.play(); if (pr && pr.catch) pr.catch(function () { if (tok === seekTok) { carrega = false; ppIcon(); } }); }   /* si el navegador no la deixa començar sola, surt ▶ */
      if (v.readyState >= 1 || !t) { go(); return; }   /* des del principi no cal esperar res: a l’iPad, play() ha d’anar dins del toc */
      v.addEventListener("loadedmetadata", function f() { v.removeEventListener("loadedmetadata", f); go(); });
      clearTimeout(waitFrame.t); waitFrame.t = setTimeout(function () { v.classList.remove("wait"); if (v.readyState < 1) { carrega = false; ppIcon(); } }, 8000);
      if (v.preload === "none" || v.networkState === 0) v.load();
    }
    function playFull() { clip = null; font(d.video, false); mode("full"); waitFrame(); seekPlay(0); }
    prev.addEventListener("click", function () { show(cur - 1, true); });
    next.addEventListener("click", function () { show(cur + 1, true); });
    act.addEventListener("click", function () { playClip(); });
    full.addEventListener("click", function () { if (fullMode) mode("img"); else playFull(); });
    function ppClic() {
      if (!clip) return;
      if (v.paused) { var q = v.play(); if (q && q.catch) q.catch(function () {}); } else v.pause();   /* si ja ha acabat, play() torna a començar */
    }
    var llisca = false;
    pp.addEventListener("click", ppClic); v.addEventListener("click", function () { if (!llisca) ppClic(); });
    v.addEventListener("play", ppIcon); v.addEventListener("pause", ppIcon);
    v.addEventListener("timeupdate", function () {
      if (!clip) return;
      ppIcon();
    });
    v.addEventListener("ended", function () { if (fullMode) mode("img"); else ppIcon(); });
    /* pantalla completa: primer la del navegador; si no hi és o la rebutja (visor integrat, iPhone...), un diàleg a pantalla sencera */
    var fsDlg = null, stageHome = null, xb = el("button", "dv-x", "✕"); xb.type = "button"; xb.setAttribute("aria-label", U("close")); xb.hidden = true; stage.appendChild(xb);
    function exitFake() {
      if (!fsDlg) return;
      var d = fsDlg; fsDlg = null; stage.classList.remove("fs-fake"); xb.hidden = true;
      if (stageHome && stageHome.parentNode) { stageHome.parentNode.insertBefore(stage, stageHome); stageHome.parentNode.removeChild(stageHome); }
      if (d.open) d.close();
      if (d.parentNode) d.parentNode.removeChild(d);
    }
    function enterFake() {
      if (fsDlg || !document.createElement("dialog").showModal) return;
      fsDlg = document.createElement("dialog"); fsDlg.className = "dv-fsdlg";
      stageHome = document.createComment("stage"); stage.parentNode.insertBefore(stageHome, stage);
      fsDlg.appendChild(stage); document.body.appendChild(fsDlg); fsDlg.showModal();
      stage.classList.add("fs-fake"); xb.hidden = false;
      fsDlg.addEventListener("close", exitFake);
    }
    xb.addEventListener("click", function (e) { e.stopPropagation(); exitFake(); });
    fs.addEventListener("click", function () {
      var fe = document.fullscreenElement || document.webkitFullscreenElement;
      if (fe) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
      if (fsDlg) { exitFake(); return; }
      var req = stage.requestFullscreen || stage.webkitRequestFullscreen, pr = null;
      if (!req || mobile) { enterFake(); return; }   // al mòbil sempre el diàleg propi: la del navegador falla o no fa res en molts visors
      try { pr = req.call(stage); } catch (e) { enterFake(); return; }
      if (pr && pr.catch) pr.catch(enterFake);
    });
    box.addEventListener("keydown", function (e) {
      if (fullMode) return;
      if (e.key === "ArrowRight") { e.stopPropagation(); e.preventDefault(); show(cur + 1, true); }
      else if (e.key === "ArrowLeft") { e.stopPropagation(); e.preventDefault(); show(cur - 1, true); }
    });
    var x0 = null;   // lliscar amb el dit
    stage.addEventListener("pointerdown", function (e) { x0 = e.clientX; llisca = false; });
    stage.addEventListener("pointerup", function (e) { if (x0 !== null && !fullMode && Math.abs(e.clientX - x0) > 40) llisca = true; if (llisca && x0 !== null) show(cur + (e.clientX < x0 ? 1 : -1), true); x0 = null; });
    box.appendChild(stage); box.appendChild(bar); box.appendChild(strip);
    show(0, false);
    return box;
  }

  /* codi de barres inventat amb mes i any (p.month si existeix; si no, un mes inventat) */
  function barcode(p) {
    var mo = p.month || (hash(p.id) % 12 + 1), seed = hash(p.id + "bc"), x = 0, NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    for (var i = 0; i < 38; i++) {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      var bw = 1 + ((seed >> 8) % 3);
      if (i % 2 === 0) { var r = document.createElementNS(NS, "rect"); r.setAttribute("x", x); r.setAttribute("y", 0); r.setAttribute("width", bw); r.setAttribute("height", 30); r.setAttribute("fill", "#111"); svg.appendChild(r); }
      x += bw;
    }
    svg.setAttribute("viewBox", "0 0 " + x + " 30"); svg.setAttribute("preserveAspectRatio", "none");
    var w = el("div", "cv-bc"); w.appendChild(svg); w.appendChild(el("span", "cv-bn", (mo < 10 ? "0" : "") + mo + "   " + p.year));
    return w;
  }
  /* centra el llibre en vertical entre la creu de tancar i les piles (només visual: top relatiu) */
  /* pantalles baixes (iPad amb barres de Safari, finestres petites): encongeix el conjunt perquè les fletxes i el llibre càpiguen a la vista */
  function fitDialog() {
    var kids = Array.prototype.filter.call(bookDlg.children, function (k) { return !k.classList.contains("book-top") && !k.classList.contains("bk-vol"); }), z = 1;   /* la creu no s’encongeix */
    kids.forEach(function (k) { k.style.zoom = ""; });
    if (!bookDlg.open || narrow()) return;
    /* mateixa mida sempre (també amb un sol llibre): es mesura amb la fila de fletxes visible, com amb diversos llibres */
    var single = bookDlg.classList.contains("single"), nav = bookDlg.querySelector(".book-nav");
    if (single && matchMedia("(pointer: coarse)").matches) single = false;   /* tauleta amb un sol llibre: no hi ha fletxes, l’alçada és per al text (si no, la lletra quedava massa petita) */
    if (single) bookDlg.classList.remove("single");
    while (nav.getBoundingClientRect().bottom > window.innerHeight - 8 && z > 0.55) { z -= 0.03; kids.forEach(function (k) { k.style.zoom = z; }); }
    var px = z * (window.devicePixelRatio || 1); bookDlg.style.setProperty("--rw", Math.round(16 * px) / px + "px"); bookDlg.style.setProperty("--rt", Math.max(1, Math.round(3 * px)) / px + "px");   /* marcador: píxels sencers, perquè faci el mateix ample a la portada i a la contraportada */
    if (single) bookDlg.classList.add("single");
    /* marge de la tapa i alçada en píxels sencers de pantalla: si cauen a mig píxel, cada peça s'arrodoneix pel seu compte i s'hi veu un graó mentre gira */
    var ph = parseFloat(bookEl.style.getPropertyValue("--ph")), e = z * (window.devicePixelRatio || 1);
    if (ph) { bookEl.style.setProperty("--mg", Math.round(ph * .016 * e) / e + "px"); bookEl.style.setProperty("--ph", Math.round(ph * e) / e + "px"); }
  }
  var ribId = null, ribOn = false;
  var pileMax = 0;   /* alt de la pila més alta possible en aquesta llista: així el llibre no puja ni baixa en passar d'un a l'altre */
  function tapaW() { var t = bookEl.querySelector(".bk-tapa"), o = bookEl.offsetWidth; return t ? o + t.offsetHeight - bookEl.offsetHeight + parseFloat(bookEl.style.getPropertyValue("--sw")) * .64 : o; }   /* amplada del llibre obert amb les tapes, també quan n'hi ha mitja (tancat o girant) */
  function centerBook() {
    fitDialog();
    var bar = bookDlg.querySelector(".book-top");
    if (!bookDlg.open || narrow()) { bookEl.style.top = ""; bar.style.left = bar.style.width = bar.style.transition = ""; return; }
    bookEl.style.top = "0px"; bar.style.transition = bar.style.width ? "width .3s ease" : "none";   /* els llibres no són tots igual d’amples: la creu hi llisca, no salta */
    /* es compta la tapa, que sobresurt dels fulls (mides de disposició: les animacions 3D no hi influeixen) */
    var z = parseFloat(bookEl.style.zoom) || 1, tapa = bookEl.querySelector(".bk-tapa"), r = bookEl.getBoundingClientRect(), k = r.height / bookEl.offsetHeight;
    var padY = tapa ? (tapa.offsetHeight - bookEl.offsetHeight) / 2 * k : 0, w = tapaW() * k, dr = bookDlg.getBoundingClientRect();
    bar.style.left = dr.left + dr.width / 2 + "px"; bar.style.width = w + "px";   /* la creu, arran de la vora dreta de la tapa */
    var cb = $("book-close").getBoundingClientRect().bottom, mid;
    if (bookDlg.classList.contains("single")) mid = window.innerHeight / 2;   /* sense fletxes ni piles: al mig de la finestra */
    else mid = (cb + $("book-next").getBoundingClientRect().bottom - Math.max(pileMax * z, ($("book-pos").textContent ? 76 : 40) * z)) / 2;   /* mateix espai fins a la creu que fins a la pila */
    mid = Math.max(mid, cb + 14 + padY + r.height / 2);   /* mai més a prop de la creu que 14 px (iPad / pantalles baixes) */
    bookEl.style.top = (Math.round(mid - r.height / 2) - r.top) / z + "px";
  }
  window.addEventListener("resize", centerBook);
  function markSeen() {
    var q = order[idx]; if (!q) return;
    seen[q.id] = true; bookEl.classList.add("llegit");
    try { sessionStorage.setItem("pf-seen", JSON.stringify(seen)); } catch (e) {}
    document.querySelectorAll(".feat").forEach(function (x) { if (x.dataset.id === q.id) x.classList.add("seen"); });
    document.querySelectorAll(".bk").forEach(function (x) { if (x.dataset.id === q.id) x.classList.add("seen"); });   /* marca groga al prestatge, en directe */
  }
  function fillBook(p) {
    /* «llegit» només quan s'obre el llibre (markSeen), no en passar-hi la portada */
    bookEl.classList.remove("master", "grau", "prac"); bookEl.classList.add(lv(p));
    bookEl.classList.remove("ph-g", "ph-m"); if (p.level === "Pràctiques") bookEl.classList.add(pracPhase(p.id) === "grau" ? "ph-g" : "ph-m");
    /* mateixa proporció que al prestatge: gruix del llom i alçada segons el llibre */
    var shelfH = (p.level === "Grau" ? 212 : 252);
    bookEl.style.setProperty("--sw", bookWidth(p.team) + "px");   /* llom = mateix ample que al prestatge */
    bookEl.style.setProperty("--ph", Math.round(shelfH / 252 * 620) + "px");
    bookDlg.style.setProperty("--navgap", (Math.round(212 / 252 * 620) - Math.round(shelfH / 252 * 620)) + "px");   /* la fila de fletxes queda sempre a la mateixa alçada, sigui Màster o Grau */
    bookEl.classList.toggle("ongoing", !!p.ongoing);          /* llibre d'un treball en curs: tapes més fluixes */
    if (!bookEl.querySelector(".bk-tapa")) {
      ["bk-tapa soroll", "bk-llom soroll", "bk-pg-l soroll", "bk-pg-r soroll", "bk-plec"].forEach(function (c) {
        var d = el("span", "bk-l " + c); d.setAttribute("aria-hidden", "true"); bookEl.insertBefore(d, bookEl.firstChild);
      });
    }
    /* cinta verda: només si el llibre ja s’havia obert ABANS d’aquesta vegada (es decideix un sol cop, en entrar-hi) */
    if (ribId !== p.id) { ribId = p.id; ribOn = !!seen[p.id]; }
    if (!bookEl.querySelector(".bk-rib")) { var rbn = el("span", "bk-l bk-rib"); rbn.setAttribute("aria-hidden", "true"); bookEl.appendChild(rbn); }
    bookEl.classList.toggle("rib-on", ribOn); bookEl.classList.toggle("llegit", !!seen[p.id]);   /* llegit: cinta a la portada tancada */
    if (!bookEl.querySelector(".bk-cover3d")) {
      var c3 = el("span", "bk-l bk-cover3d"); c3.setAttribute("aria-hidden", "true");
      c3.appendChild(el("span", "bk-cv-f soroll")); c3.appendChild(el("span", "bk-cv-x soroll")); c3.appendChild(el("span", "bk-cv-b soroll")); bookEl.appendChild(c3);
    }
    var fr = bookEl.querySelector(".bk-cv-f");
    bookEl.dataset.ft = (p.types || [])[0] || "";
    if (fr) {
      clear(fr);
      var fc = el("div", "fc");                                   /* portada (davant) */
      fc.appendChild(el("b", "cv-t" + (isFeatured(p.id) ? " cv-fav" : ""), T(p.title))); if (p.context) fc.appendChild(el("i", "cv-s", T(p.context))); fc.appendChild(el("span", "cv-y", p.period ? T(p.period) : yl(p.year)));
      fr.appendChild(fc);
      var bc = el("div", "bcv");                                  /* contraportada: títol, resum i codi de barres */
      bc.appendChild(el("b", "cv-t2", T(p.title)));
      if (p.context) bc.appendChild(el("i", "cv-m", T(p.context)));
      bc.appendChild(el("p", "cv-r", T(p.summary || p.context || "")));
      if (false && p.did && p.did.length) {
        var bs = el("div", "cv-s2"); bs.appendChild(el("span", "cv-h", (p.ongoing ? U("didNow") : p.team != null && !isSolo(p.team) ? U("didTeam") : U("did"))));
        var bl = el("ul", "cv-l"); p.did.slice(0, 2).forEach(function (t) { bl.appendChild(el("li", null, T(t))); }); bs.appendChild(bl); bc.appendChild(bs);
      }
      if (p.tools && p.tools.length) { var tg = el("div", "cv-tg"); var cvE = p.tools.filter(function (t) { return !isMet(t); }); cvE.concat(p.tools.filter(isMet)).slice(0, 6).forEach(function (t, i) { tg.appendChild(el("span", cvE.length && i === cvE.length ? "met-first" : null, T(t))); }); bc.appendChild(tg); }
      var bcd = barcode(p);
      if (isFeatured(p.id)) { var bw = el("div", "cv-bcw"); bw.appendChild(bcd); bw.insertBefore(el("span", "cv-star", "★ " + U("featTxt")), bcd); bc.appendChild(bw); } else bc.appendChild(bcd);
      fr.appendChild(bc); if (p.level === "Pràctiques") fr.appendChild(el("span", "cv-faixa")); fr.appendChild(el("span", "bk-ribc"));
    }
    var L = clear($("page-left")), R = clear($("page-right")), costTb = null;
    if (p.deck) {
      var dk = deckFor(p.deck);   // versió de la presentació en l'idioma actual
      L.appendChild(dk.slides ? deckView(dk) : (function () { var v = el("video"); v.controls = true; v.preload = "none"; v.setAttribute("playsinline", ""); v.src = dk.video; return v; })());
    } else if (p.chain) {
      var cf = el("div", "chainfig"), ci = el("img"); ci.src = p.chain.img; ci.alt = ""; cf.appendChild(ci);
      var co = p.costs, tb = el("table", "chain-cost");
      var hr = el("tr"); hr.appendChild(el("th")); hr.appendChild(el("th", null, T(co.stateHead)));
      co.head.forEach(function (h) { hr.appendChild(el("th", "n", T(h))); }); tb.appendChild(hr);
      p.chain.legend.forEach(function (g, i) {
        var tr = el("tr"); tr.appendChild(el("th", null, g.k)); tr.appendChild(el("td", null, T(g.t)));
        T(co.rows[i].v).forEach(function (v) { tr.appendChild(el("td", "n", v)); }); tb.appendChild(tr);
      });
      cf.appendChild(tb); L.appendChild(cf);
    } else if (p.img) {
      if (p.imgFlow) { var cw = el("div", "cover-img cover-svg"); cw.appendChild(buildGrafcet(false, "gx-st").svg); var zb = el("span", "zoom-cta"); zb.appendChild(el("span", "zc-ic", "▶")); zb.appendChild(document.createTextNode(U("zoomCta"))); cw.appendChild(zb); cw.setAttribute("role", "button"); cw.tabIndex = 0; cw.addEventListener("keydown", function (ev) { if (ev.key === "Enter") cw.click(); }); L.appendChild(cw); }   /* GRAFCET en SVG: s'adapta a l'idioma */
      else if (p.imgTS) { tsw = buildTS(); L.appendChild(tsw); }                  /* sèrie temporal: gràfic amb botons per afegir-hi els models */
      else if (p.imgSim) { var cd =el("div", "cover-img cover-svg cover-sim"), ti = el("img", "dash-th"); ti.src = T(p.img); ti.alt = ""; cd.appendChild(ti); var zd = el("span", "zoom-cta"); zd.appendChild(el("span", "zc-ic", "▶")); zd.appendChild(document.createTextNode((DASH[lang] || DASH.ca).cta)); cd.appendChild(zd); cd.setAttribute("role", "button"); cd.tabIndex = 0; cd.addEventListener("keydown", function (ev) { if (ev.key === "Enter") cd.click(); }); L.appendChild(cd); }   /* miniatura + simulació interactiva */
      else { var im = el("img", "cover-img"); im.src = T(p.img); im.alt = ""; L.appendChild(im); }
      if (p.imgFlow) {                                            /* llegenda curta sota la figura; el detall és a l'ampliació */
        var lg = el("ul", "fig-legend");
        [["cars", "SD", U("cars")], ["ped", "SC", U("peds")]].forEach(function (k) {
          var li = el("li"); li.appendChild(el("span", "lg-tag " + k[0], k[1])); li.appendChild(document.createTextNode(" " + k[2])); lg.appendChild(li);
        });
        lg.appendChild(el("li", "lg-hint", U("zoomHint")));
        L.appendChild(lg);
      }
    } else {
      var cv = el("div", "cover" + (p.ongoing ? " ongoing" : "")); cv.appendChild(decos(p.types));
      cv.appendChild(el("b", null, T(p.spine || p.title)));
      var lvTxt = (p.level === "Pràctiques" ? T({ ca: "Pràctiques", es: "Prácticas", en: "Internship" }) : p.level === "Grau" ? U("grau") : U("master")) + " · ";
      var cvs = el("span", null, (p.ongoing ? lvTxt.replace(" · ", "  ") : lvTxt) + (p.ongoing ? "" : p.period ? T(p.period) : yl(p.year))); if (p.ongoing) { var og = el("em", "og-in"); og.appendChild(el("i", "og-dot")); og.appendChild(document.createTextNode(U("ongoing"))); cvs.appendChild(og); } cv.appendChild(cvs);   /* en curs: s'indica aquí, en taronja */
      if (p.level === "Pràctiques") { cvs.textContent = ""; cvs.appendChild(el("em", "pr-in", T({ ca: "Pràctiques", es: "Prácticas", en: "Internship" }))); cvs.appendChild(document.createTextNode(p.period ? T(p.period) : yl(p.year))); }   /* etiqueta taronja, com a Experiència */
      L.appendChild(cv);
    }
    var h = el("h2", null, T(p.title)); h.id = "book-title"; L.appendChild(h);
    if (p.context) L.appendChild(el("p", "context", T(p.context)));
    if (p.role) L.appendChild(el("p", "role", U("role") + T(p.role)));
    if (p.team != null) { var tp = el("p", "teamline"); tp.appendChild(teamTag(p.team)); L.appendChild(tp); }
    if (p.disclaimer) L.appendChild(el("p", "disclaimer", T(p.disclaimer)));
    if (costTb) L.appendChild(costTb);

    R.appendChild(el("p", "summary", T(p.summary)));
    if (p.prac) { var pg = el("button", "prac-go", T({ ca: "Veure a Experiència →", es: "Ver en Experiencia →", en: "See in Experience →" })); pg.type = "button"; pg.addEventListener("click", function () { bookDlg.close(); go("experiencia"); }); R.appendChild(pg); }
    if (p.did && p.did.length) {
      R.appendChild(el("h3", null, (p.ongoing ? U("didNow") : p.team != null && !isSolo(p.team) ? U("didTeam") : U("did"))));
      var ul = el("ul", "pts"); p.did.forEach(function (t, i) { var li = el("li", null, T(t)); ul.appendChild(li); if (p.imgTS && tsw && tsw.ctl) { var k = { 0: "dec", 1: "cat", 3: "fc" }[i]; if (k) tsLink(li, tsw.ctl, function (o) { return o[k]; }, function (c) { c.toggle(k); }, { dec: "#e8761a", cat: "#7b3fb8", fc: "#d1322f" }[k], k === "fc" ? function (o) { return !o.cat; } : null, k === "fc" ? tsw.ctl.need : null); } }); R.appendChild(ul);
    }
    if (p.result) {   /* resultat en una línia, destacat */
      var rs = el("div", "result"); rs.appendChild(el("b", null, U("result"))); rs.appendChild(el("p", null, T(p.result))); R.appendChild(rs); if (p.imgTS && tsw && tsw.ctl) tsLink(rs, tsw.ctl, function (o) { return o.cat && o.fc && !o.dec; }, function (c) { var all = c.on.cat && c.on.fc && !c.on.dec; c.set("dec", false); c.set("cat", !all); c.set("fc", !all); }, "#7b3fb8");   /* resultat = model triat + previsions, sense la descomposició (no és la solució final) */
    }
    if (p.tools && p.tools.length) {   /* dues files: els programes i plataformes a «Eines»; les tècniques, diagrames i normes a «Mètodes» */
      [[U("tools"), p.tools.filter(function (t) { return !isMet(t); })], [T({ ca: "Mètodes", es: "Métodos", en: "Methods" }), p.tools.filter(isMet)]].forEach(function (g) {
        if (!g[1].length) return;
        R.appendChild(el("h3", null, g[0]));
        var tl = el("ul", "tools"); g[1].forEach(function (t) { tl.appendChild(el("li", null, T(t))); }); R.appendChild(tl);
      });
    }
    var l = p.links || {}, links = el("div", "links"), any = false;
    [["slides", "Slides"], ["report", "PDF"]].forEach(function (k) {
      if (l[k[0]]) { var a = el("a", null, k[1] + " ↗"); a.href = l[k[0]]; a.target = "_blank"; a.rel = "noopener"; links.appendChild(a); any = true; }
    });
    if (any) R.appendChild(links);
    L.scrollTop = 0; R.scrollTop = 0; bookDlg.scrollTop = 0;   /* un llibre nou sempre s'obre des de dalt (el diàleg recorda on t'havies quedat) */
    $("book-count").textContent = (idx + 1) + " / " + order.length;
    $("book-pos").textContent = featMode ? U("featured") : profile === "all" || skOpenList ? "" : T(D.profiles[profile].label);   /* només quan diu per quins projectes passen les fletxes */
    document.querySelectorAll(".bk.pulled").forEach(function (x) { if (!bookDlg.open) x.classList.remove("pulled"); else if (x.dataset.id !== p.id && (narrow() || menysMoviment())) tornaUn(x); });
    if (bookDlg.open) tornenDespres();
    document.querySelectorAll(".bk").forEach(function (x) { if (x.dataset.id === p.id) x.classList.add("pulled"); });   /* el llibre obert està inclinat; els altres, drets */
    renderPiles();
    if (bookDlg.open) { fitPages(); centerBook(); }
    $("book-prev").disabled = idx === 0;
    $("book-next").disabled = idx === order.length - 1;
  }
  /* piles de llibres: els anteriors a l'esquerra i els següents a la dreta (clic = anar-hi) */
  var pileOff = {};
  function renderPiles() {
    function fill(box, list, side) {
      clear(box);
      /* gruix proporcional al prestatge; si la pila és alta es comprimeix per mantenir-la dins d'un alt màxim i que hi càpiguen tots */
      var th = list.map(function (it) { return bookWidth(it.p.team) * 0.31; });
      /* factor de compressió constant per a tota la llista: un llibre no canvia de gruix en passar d'una pila a l'altra */
      var all = visible.map(function (q) { return bookWidth(q.team) * 0.31 + 1; }), avg = all.reduce(function (a, v) { return a + v; }, 0) / Math.max(1, all.length);
      var k = Math.min(1, (narrow() ? 99 : 128) / Math.max(1, Math.max(1, visible.length - 1) * avg));
      var rb = Math.max(2, Math.min(8, Math.min.apply(null, visible.map(function (q) { return Math.max(4, Math.round(bookWidth(q.team) * 0.31 * k)); })) - 2));   /* el llibre més prim de tots fixa la mida de la marca per a tots */
      list.forEach(function (it, ix) {
        var p = it.p, b = el("button", "pb"); b.type = "button";
        b.style.background = irrel[p.id] ? "#a3a5aa" : (p.level === "Grau" ? "#8c2a42" : p.level === "Pràctiques" ? (pracPhase(p.id) === "grau" ? "#8c2a42" : "#2154c5") : "#2154c5");   /* no rellevant (amb filtre): gris */
        b.style.width = (p.level === "Grau" ? 79 : 92) + "px";   /* llargada proporcional a l'alçada al prestatge (256/296) */
        var hh = Math.max(4, Math.round(th[ix] * k)); b.style.height = hh + "px"; b.style.setProperty("--rb", rb + "px");   /* gruix proporcional al llom del prestatge */
        var ok = side + p.id, ox = side === "l" ? "r" + p.id : "l" + p.id; delete pileOff[ox]; if (pileOff[ok] === undefined) pileOff[ok] = Math.round(Math.random() * 9);   /* el desordre es manté; només es sorteja de nou el llibre que canvia de pila */
        b.style[side === "l" ? "marginRight" : "marginLeft"] = pileOff[ok] + "px";   /* desapilat aleatori dins d'uns marges, nou a cada canvi de llibre */
        if (p.level === "Pràctiques") b.classList.add("pr");
        if (seen[p.id]) b.classList.add("seen");   /* marca groga: ja l'has obert */
        b.title = T(p.title); b.setAttribute("aria-label", T(p.title));
        b.addEventListener("click", function () { turn(it.i - idx); });
        box.appendChild(b);
      });
    }
    var L = [], R = [];
    order.forEach(function (p, i) { if (i < idx) L.push({ p: p, i: i }); else if (i > idx) R.push({ p: p, i: i }); });
    var hs = order.map(function (p) { return Math.max(4, Math.round(bookWidth(p.team) * 0.31 * Math.min(1, (narrow() ? 99 : 128) / Math.max(1, Math.max(1, visible.length - 1) * visible.reduce(function (a, q) { return a + bookWidth(q.team) * 0.31 + 1; }, 0) / Math.max(1, visible.length))))) + 1; });
    pileMax = hs.reduce(function (a, v) { return a + v; }, 0) - Math.min.apply(null, hs);
    fill($("pile-l"), L, "l");     /* més pròxim a dalt: s'ordena per CSS (column-reverse) */
    fill($("pile-r"), R, "r");
  }
  /* fitxa d’una pàgina: mòbil i tauleta en vertical (en vertical, dues pàgines deixaven la lletra massa petita) */
  function narrow() { return window.matchMedia && window.matchMedia("(max-width: 700px), (orientation: landscape) and (max-height: 520px), (orientation:portrait) and (min-width:701px) and (max-width:1024px) and (pointer:coarse)").matches; }
  function playOpen() {
    if (narrow()) return;
    bookEl.classList.remove("closing", "mir", "ns", "shut"); fulls(false); void bookEl.offsetWidth; bookEl.classList.add("opening"); doblega(false, true); turning = true;
    enAcabar(OBRE, function () { bookEl.classList.remove("opening"); turning = false; senseFulls(); });
  }
  /* ---- obertura creïble: el llibre surt del prestatge, s'obre la tapa i ja hi porta la pàgina escrita per dins ---- */
  var OBRE = 480, openT = 0, vol = null, vol2 = null, tancant = false, tornat = null, ambTeclat = false, finObre = null;
  document.addEventListener("keydown", function () { ambTeclat = true; }, true); document.addEventListener("pointerdown", function () { ambTeclat = false; }, true);
  function fulls(mir) {                          /* la pàgina escrita va enganxada per dins de la tapa i giren juntes, per la vora del llom */
    senseFulls();
    var cb = bookEl.querySelector(".bk-cv-b"); if (!cb || narrow()) return;
    var d = el("span", "bk-dors"), c = $(mir ? "page-right" : "page-left").cloneNode(true);
    c.removeAttribute("id"); c.querySelectorAll("[id]").forEach(function (e) { e.removeAttribute("id"); }); c.inert = true; d.appendChild(c);
    bookEl.appendChild(d);
    var w = tapaW() / 2, h = parseFloat(bookEl.style.getPropertyValue("--sw")) / 2; bookEl.style.setProperty("--rx", ((w - h) / (w + h)).toFixed(4));   /* tancada, la tapa també cobreix el llom; oberta, no: s'ajusta mentre gira i no es nota */
  }
  /* tapa i full són una sola peça plana: giren pel mateix angle i per la mateixa línia. La línia és al plec (el full es veu com un trapezi net); només quan la peça ja és força dreta (de 50° a 90°) es desplaça fins a la vora del llom, i entremig queda a la vista el full de sota, pla (.bk-pg-l / .bk-pg-r) */
  var plecs = [];
  function corba(x1, y1, x2, y2, x) {
    var a = 0, b = 1, u = x; function f(p, q, t) { return 3 * p * t * (1 - t) * (1 - t) + 3 * q * t * t * (1 - t) + t * t * t; }
    for (var i = 0; i < 24; i++) { u = (a + b) / 2; if (f(x1, x2, u) < x) a = u; else b = u; }
    return f(y1, y2, u);
  }
  function doblega(mir, obrint) {
    var dors = bookEl.querySelector(".bk-dors"), tapa = bookEl.querySelector(".bk-cover3d"), vora = bookEl.querySelector(".bk-cv-x"), rib = bookEl.querySelector(".bk-rib"); if (!dors || !dors.animate) return;
    var ob = parseFloat(getComputedStyle(bookEl).getPropertyValue("--ob")) * 1000 || 480, h = parseFloat(bookEl.style.getPropertyValue("--sw")) / 2, L = tapaW() / 2, s = mir ? -1 : 1, F = [], T = [], V = [];
    function gir(p, g, q) { return "translateX(" + s * p + "px) rotateY(" + s * g + "deg) translateX(" + s * q + "px)"; }
    function talla(n, dreta) { return "inset(0px " + (dreta ? n + "px 0px -80px" : "-80px 0px " + n + "px") + ")"; }
    T.push({ offset: 0, transform: gir(0, 0, 0), easing: "cubic-bezier(.42,0,.75,.6)" });   /* tancada: la tapa gira per la vora del llom fins que és dreta */
    for (var i = 0; i <= 60; i++) {              /* de dreta (90°) a oberta (0°) */
      var r = 90 * (1 - corba(.25, .49, .4, 1, i / 60)), q = Math.max(0, (r - 50) / 40), p = h * q * q * (3 - 2 * q), o = .42 + .58 * i / 60;   /* p: distància del plec a la línia de gir */
      T.push({ offset: o, transform: gir(h - p, r - 180, h - p) });
      F.push({ offset: o, transform: gir(-p, r, p), clipPath: talla(Math.max(0, p - 1), !mir) });
      V.push({ offset: o, clipPath: talla(p + 1, mir) });   /* el full munta 2 px sobre la vora: sense fils a la línia de gir */
    }
    [F, V].forEach(function (k) { k.unshift(Object.assign({}, k[0], { offset: 0 })); });
    /* cinta de dins: quieta, plana i del mateix ample sempre, en obrir i en tancar. Quan la tapa ja la cobreix del tot s'amaga (la punta en sobresortiria) */
    var on = 0; for (var t = 0; t <= 1; t += .01) { var g = Math.PI / 2 * corba(.42, 0, .75, .6, t); if ((L - h) * Math.cos(g) > h + (mir ? 24 : 0)) on = t * .42; }
    /* outlineOffset no es veu: obliga el navegador a moure tapa i full al mateix fil. Si no, en Chrome la tapa anava un parell de fotogrames endarrerida i se separaven */
    [F, T, V].forEach(function (k) { k.forEach(function (q, i) { q.outlineOffset = i % 2 + "px"; }); });
    var d = { duration: ob, direction: obrint ? "normal" : "reverse", fill: "both" };
    plecs = [dors.animate(F, d), tapa.animate(T, d)];
    if (vora) plecs.push(vora.animate(V, d));
    var op = function (x, y) { return rib.animate([{ offset: 0, opacity: x, outlineOffset: "0px" }, { offset: on, opacity: x, outlineOffset: "1px" }, { offset: on, opacity: y, outlineOffset: "1px" }, { offset: 1, opacity: y, outlineOffset: "0px" }], d); };   /* al mateix fil que la tapa */
    /* contraportada: el marcador no es mou gens; la tapa li passa per sobre i en queda la punta. Si dins encara no n'hi havia (primera lectura), només surt quan ja és tapat */
    if (rib && !mir) plecs.push(op(0, 1)); else if (rib && !ribOn) { on *= .7; plecs.push(op(1, 0)); }
  }
  function senseFulls() { plecs.forEach(function (p) { p.cancel(); }); plecs = []; bookEl.querySelectorAll(".bk-dors").forEach(function (f) { f.remove(); }); }
  function menysMoviment() { return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function llomDe(id) {                          /* el llibre a la prestatgeria, si es veu a la pantalla */
    var s = [].filter.call(document.querySelectorAll(".bk"), function (b) { return b.dataset.id === id && b.offsetWidth; })[0];
    if (!s || !bookEl.animate) return null;
    var r = s.getBoundingClientRect(); return r.bottom > 40 && r.top < window.innerHeight - 20 && r.right > 0 && r.left < window.innerWidth ? s : null;
  }
  function enAcabar(ms, f) {                     /* quan la tapa ha acabat de girar de debò (en un ordinador lent, el rellotge sol ho tallava abans) */
    var fet = false, c = bookEl.querySelector(".bk-cover3d"), u = function (e) { if (e && e.target !== c) return; if (fet) return; fet = true; clearTimeout(openT); c.removeEventListener("animationend", u); if (bookDlg.open) f(); };
    c.addEventListener("animationend", u); clearTimeout(openT); openT = setTimeout(u, ms + 350);
    finObre = function () { fet = true; c.removeEventListener("animationend", u); };
  }
  function enRepos(s) {                          /* on queda el llibre dret al prestatge, sense la inclinació del ratolí */
    s.classList.add("posat"); var r = s.getBoundingClientRect(); s.classList.remove("posat"); return r;
  }
  /* bloc de dues cares (llom i portada) que viatja entre el prestatge i el centre. "obrint": la portada acaba centrada; si no, surt d'on és ara */
  function vola(s, anada, fi, altre) {     /* altre: el segon llibre tancat, que torna al prestatge una mica després */
    var src = altre || bookEl, tancat = !anada && src.classList.contains("shut"), nv, an;
    var mir = tancat && src.classList.contains("mir");   /* contraportada a la vista (s'ha passat enrere): el llom li queda a la dreta */
    var b = src.getBoundingClientRect(), k = b.height / src.offsetHeight, t = src.querySelector(".bk-tapa").getBoundingClientRect(), r = anada ? s.getBoundingClientRect() : enRepos(s);
    var H = t.height / k, h = parseFloat(src.style.getPropertyValue("--sw")) / 2 * (mir ? -1 : 1), sw = s.offsetWidth, sh = s.offsetHeight, e0 = r.height / H;
    nv = el("div", "bk-vol"); if (altre) vol2 = nv; else vol = nv; nv.setAttribute("aria-hidden", "true");
    var ll = s.cloneNode(true), A = [s].concat([].slice.call(s.querySelectorAll("*"))), B = [ll].concat([].slice.call(ll.querySelectorAll("*")));
    A.forEach(function (n, i) { var c = getComputedStyle(n), o = ""; for (var j = 0; j < c.length; j++) { var q = c[j]; if (i ? q !== "visibility" : !/^(transform|translate|visibility|opacity|transition|animation|perspective)/.test(q)) o += q + ":" + c.getPropertyValue(q) + ";"; } B[i].style.cssText = o; });
    ll.tabIndex = -1; ll.classList.remove("pulled"); ll.classList.add("posat"); if (anada && !ribOn) ll.classList.remove("seen");   /* la primera vegada surt sense cinta */
    var cl = el("span", "vol-llom" + (mir ? " dreta" : "")), cp = el("span", "vol-cara"); cl.style.cssText = "width:" + sw + "px;height:" + sh + "px;left:" + (mir ? 0 : -sw) + "px;top:" + -sh / 2 + "px;--e:" + H / sh;
    ll.style.cssText += ";position:absolute;left:0;top:0;margin:0;visibility:visible;transform:none;opacity:1;transition:none;animation:none;pointer-events:none;box-shadow:inset 0 0 0 1px rgba(0,0,0,.18)"; ll.inert = true; cl.appendChild(ll);
    var g = src.cloneNode(false); g.removeAttribute("id"); g.className = g.className.replace(new RegExp("\\b(opening|closing|book-ghost|keep|" + (mir ? "" : "mir|") + "ns|shut-in|shut|volant" + (anada && !ribOn ? "|llegit" : "") + ")\\b", "g"), "") + " shut"; g.appendChild(src.querySelector(".bk-cover3d").cloneNode(true));
    g.style.cssText += ";animation:none;translate:none;transform:none;display:block;position:absolute;margin:0;zoom:1;width:" + src.offsetWidth + "px;height:" + src.offsetHeight + "px;left:" + (h - src.offsetWidth / 2) + "px;top:" + -src.offsetHeight / 2 + "px";
    cp.appendChild(g); bookDlg.appendChild(nv); nv.appendChild(cl); nv.appendChild(cp); if (tancat) cp.classList.add("amb-cinta");   /* el marcador de la portada s'esvaeix en sortir */
    var T3 = function (x, y, e, g) { return "translate(" + x + "px," + y + "px) perspective(2200px) scale(" + e + ") rotateY(" + g + "deg)"; };
    var sx = mir ? r.left : r.right, sy = r.top + r.height / 2, fx = b.left + b.width / 2 - h * k - (anada ? b.width * .25 : 0), fy = t.top + t.height / 2;
    var K = [{ transform: T3(sx, sy, e0, 89.8), easing: "cubic-bezier(.3,0,.6,1)" }, { transform: T3(sx, sy - r.height * .22, e0, 89.8), offset: .24, easing: "cubic-bezier(.4,0,.2,1)" }, { transform: T3(fx, fy, k, 0) }];
    if (!anada) {                                /* tornada: una sola corba. Es posa de llom mentre s'acosta i baixa al seu lloc frenant, sense aturar-se a l'aire */
      var suau = function (v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }; K = [];
      for (var i = 0; i <= 30; i++) { var u = i / 30, m = suau(u / .94), alt = r.height * .09 * suau(u / .6) * (1 - suau((u - .55) / .45)); K.push({ transform: T3(fx + (sx - fx) * m, fy + (sy - fy) * m - alt, k + (e0 - k) * m, (mir ? -1 : 1) * (.2 + 89.6 * suau(u / .88))) }); }
    }
    /* cap cara no comença del tot de cantell (0,2°) i el viatge va al fil principal (outlineOffset, que no es veu): si no, amb l'ordinador ocupat Chrome feia volar el llom sense la portada */
    K.forEach(function (q, i) { q.outlineOffset = i % 2 + "px"; });
    an = nv.animate(K, { duration: anada ? 360 : 550, delay: altre ? 100 : 0, fill: "both" });
    if (anada) (function (v, an) {                /* surt quan el navegador ja ha dibuixat el llibre: dos fotogrames seguits sense encallar-se (com a molt, mig segon) */
      an.pause(); var t0 = performance.now(), t = t0, bons = 0;
      requestAnimationFrame(function f() { if (vol !== v) return; var n = performance.now(); bons = n - t < 40 ? bons + 1 : 0; t = n; if (bons > 2 || n - t0 > 500) an.play(); else requestAnimationFrame(f); });
    })(nv, an);
    an.onfinish = function () { if (nv.isConnected) fi(); };
  }
  function senseVol() { if (vol) { vol.remove(); vol = null; } if (vol2) { vol2.remove(); vol2 = null; } bookEl.classList.remove("volant"); }
  function surtDelPrestatge(s) {
    turning = true; bookEl.classList.add("volant"); bookDlg.classList.add("entrant");
    vola(s, true, function () { playOpen(); senseVol(); bookDlg.classList.remove("entrant"); });
  }
  function tancaLlibre() {                       /* es tanca i torna al seu lloc; un segon clic (o Esc) el tanca de cop */
    var q = order[idx], s = q && !narrow() && !menysMoviment() && !turning && !tancant && llomDe(q.id);
    if (!s) { bookDlg.close(); return; }
    tancant = true; turning = true; closeZoom(); bookEl.querySelectorAll("video").forEach(function (v) { v.pause(); });
    var torna = function () { if (!bookDlg.open) return; vola(s, false, function () { tornat = [q.id]; s.classList.add("posat"); s.classList.remove("pulled"); bookDlg.close(); }); bookEl.classList.add("volant"); };
    bookDlg.classList.add("sortint");
    if (bookEl.classList.contains("shut")) {
      var g = document.querySelector(".book-ghost.keep[data-i]"), q2 = g && order[parseInt(g.dataset.i, 10)], s2 = q2 && llomDe(q2.id);
      if (!s2) { fadeGhosts(); torna(); return; }
      /* dos llibres tancats a la vista: tornen tots dos volant, l'un una mica després de l'altre */
      var falten = 2, fi = function () { if (--falten || !bookDlg.open) return; tornat = [q.id, q2.id]; [s, s2].forEach(function (x) { x.classList.add("posat"); x.classList.remove("pulled"); }); g.remove(); bookDlg.close(); };
      vola(s, false, fi); vola(s2, false, fi, g); bookEl.classList.add("volant"); g.classList.add("volant"); return;
    }
    fulls(false); bookEl.classList.remove("mir", "ns", "shut-in"); bookEl.style.animation = ""; void bookEl.offsetWidth; bookEl.classList.add("closing", "rapid"); doblega(false, false);
    enAcabar(260, torna);
  }
  /* si el text no hi cap, l'encongeix una mica perquè no calgui lliscar */
  /* mentre el llibre vola o s’obre no es torna a mesurar res (a l’iPad encallava l’animació): s’espera que acabi */
  var reposT = 0;
  function quanReposi() {
    clearTimeout(reposT);
    if (!bookDlg.open) return;
    if (turning) { reposT = setTimeout(quanReposi, 80); return; }
    if (narrow() && bookEl.classList.contains("shut")) { document.querySelectorAll(".book-ghost").forEach(function (g) { g.remove(); }); bookEl.classList.remove("shut", "mir", "shut-in"); bookEl.style.marginBottom = bookEl.style.translate = ""; markSeen(); }   /* s’ha girat la tauleta amb el llibre tancat: la fitxa no té tapes */
    fitPages(); centerBook();
  }
  function fitPages() {
    ["page-left", "page-right"].forEach(function (id) {
      var pg = $(id), kids = Array.prototype.slice.call(pg.children), z = 1;
      var mida = function () { return [pg.clientWidth, pg.clientHeight, pg.scrollHeight, kids.map(function (k) { return k.offsetHeight + "/" + k.style.zoom; })].join(); };
      if (kids.length && pg._k0 === kids[0] && pg._mida === mida()) return;   /* res no ha canviat des de l’últim ajust */
      var posa = function (n) { z = n ? 1 - n * 0.02 : 1; kids.forEach(function (k) { k.style.zoom = n ? z : ""; }); return pg.scrollHeight <= pg.clientHeight + 1; };
      if (!posa(0)) { var lo = 1, hi = 25; while (lo < hi) { var mig = (lo + hi) >> 1; if (posa(mig)) hi = mig; else lo = mig + 1; } posa(lo); }   /* la lletra més gran que hi cap, en 5 passos i no en 25 */
      pg._k0 = kids[0]; pg._mida = mida();
      var c = bookEl.querySelector(".bk-dors > .page." + (id === "page-left" ? "left" : "right")); if (c) [].forEach.call(c.children, function (k) { k.style.zoom = z === 1 ? "" : z; });   /* la pàgina que gira amb la tapa, igual */
    });
  }
  /* Safari/iPad: imatges, vídeo i tipus de lletra arriben després del primer ajust; es torna a ajustar quan carreguen */
  (function () {
    var t = 0; function later() { clearTimeout(t); t = setTimeout(quanReposi, 60); }
    bookEl.addEventListener("load", later, true); bookEl.addEventListener("loadedmetadata", later, true);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
    window.addEventListener("orientationchange", later); window.addEventListener("resize", later);
  })();
  var featMode = false;
  /* doble clic a un llibre: el segon clic, al mateix punt i de seguida, no l’ha de tancar */
  var ultClic = { x: -99, y: -99, t: -1e4 }, obertA = { x: -99, y: -99, t: -1e4 };
  document.addEventListener("click", function (e) { ultClic = { x: e.clientX, y: e.clientY, t: e.timeStamp }; }, true);
  function openBook(id, solo) {
    warmDeck(byId(id));
    order = current.length ? current.slice() : visible.slice();
    if (skOpenList) order = skOpenList.map(byId).filter(Boolean);
    featMode = solo === "feat";   /* des dels destacats d'Inici: es navega només entre els destacats */
    if (featMode) order = (D.person.featured || []).map(function (f) { return byId(f.id); }).filter(function (q) { return q && !q.hidden; });
    var listNav = !featMode && !solo && !skOpenList && viewMode === "list" && current.length > 1 && current.length < visible.length && current.some(function (q) { return q.id === id; });   /* llista amb filtre: es navega només entre els llibres del filtre */
    var single = !featMode && !listNav && (viewMode === "list" || !!solo);   /* des de la llista: només aquest llibre, sense piles ni fletxes */
    if (single && byId(id)) order = [byId(id)];
    if (listNav) order = current.slice();
    bookDlg.classList.toggle("single", single); bookDlg.classList.toggle("solo", !!solo && !featMode);
    idx = Math.max(0, order.map(function (p) { return p.id; }).indexOf(id));
    if (order[idx].id !== id) { var p0 = byId(id); if (p0) { order.unshift(p0); idx = 0; } }
    fillBook(order[idx]);
    markSeen();
    var wasOpen = bookDlg.open;
    if (!wasOpen) { bookDlg.querySelector(".book-top").style.width = ""; document.documentElement.style.setProperty("--sbw", Math.max(0, window.innerWidth - document.body.getBoundingClientRect().width) + "px"); }   /* amplada de la barra de desplaçament: el fons fosc la tapa i la pàgina no es mou */
    if (!wasOpen) { obertA = ultClic; if (bookDlg.showModal) bookDlg.showModal(); else bookDlg.setAttribute("open", ""); }
    bookDlg.scrollTop = 0;
    fitPages(); centerBook(); fitPages(); centerBook();   /* dues vegades: el text s’ajusta amb el llibre ja a la seva mida (si no, canviava a mig obrir) */
    setTimeout(quanReposi, 150); setTimeout(quanReposi, 1500); setTimeout(quanReposi, 3000);
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!wasOpen && !reduce) { var sll = !narrow() && !single && llomDe(order[idx].id); if (sll) surtDelPrestatge(sll); else playOpen(); }
  }
  function alignTo(g) {                          /* el llibre nou queda centrat amb el centre de l'antic */
    if (narrow()) return;
    var cur = parseFloat(bookEl.style.top) || 0, st = bookEl.offsetTop - cur;
    bookEl.style.top = Math.round(g.offsetTop + g.offsetHeight / 2 - bookEl.offsetHeight / 2 - st) + "px";
  }
  function cloneGhost() {                        /* còpia estàtica del llibre tancat actual */
    var g = bookEl.cloneNode(true);
    g.querySelectorAll("[id]").forEach(function (e) { e.removeAttribute("id"); });
    g.removeAttribute("id"); g.setAttribute("aria-hidden", "true");
    g.querySelectorAll("video").forEach(function (v) { v.pause(); });
    g.className = bookEl.className.replace(/\b(opening|closing|ns|shut|shut-in)\b/g, "") + " book-ghost shut";
    g.style.cssText += ";animation:none;position:absolute;margin:0;pointer-events:none;left:" + bookEl.offsetLeft + "px;top:" + bookEl.offsetTop + "px;width:" + bookEl.offsetWidth + "px;height:" + bookEl.offsetHeight + "px";
    return g;
  }
  function reopenGhost(g) {                      /* clic al llibre antic: torna a ser el llibre actual i s'obre */
    if (turning || !bookEl.classList.contains("shut")) return;
    var cur = cloneGhost(), ci = order[idx].id; cur.classList.add("keep"); bookEl.parentNode.insertBefore(cur, bookEl);   /* la portada actual s'esvaeix */
    var gm = g.classList.contains("mir"), oi = parseInt(g.dataset.i, 10);
    if (g.parentNode) g.parentNode.removeChild(g);
    idx = oi; fillBook(order[idx]); foraDelPrestatge(ci);
    var oh2 = cur.offsetHeight, nh2 = bookEl.offsetHeight; bookEl.style.marginBottom = oh2 > nh2 ? (oh2 - nh2) + "px" : ""; alignTo(cur);
    bookEl.classList.remove("mir", "shut-in", "opening", "closing", "ns"); bookEl.classList.add("shut"); if (gm) bookEl.classList.add("mir");
    openShut();
  }
  /* el llibre que s'acaba de deixar encara és tancat al davant: el seu lloc continua buit fins que marxa, i llavors hi torna a poc a poc */
  function foraDelPrestatge(id) { document.querySelectorAll(".bk").forEach(function (x) { if (x.dataset.id === id) x.classList.add("pulled"); }); }
  function tornaUn(x) {                          /* el llibre que deixes torna al seu buit entrant recte, de davant cap al fons: curt i discret, perquè el fons no distregui */
    x.classList.add("posat"); x.classList.remove("pulled");
    if (x.animate && !menysMoviment()) { var op = getComputedStyle(x).opacity; x.animate([{ opacity: 0, scale: "1.04", transformOrigin: "50% 50%", zIndex: 5 }, { opacity: op, offset: .45, zIndex: 5 }, { opacity: op, scale: "1", transformOrigin: "50% 50%", zIndex: 5 }], { duration: 220, easing: "ease-out" }); }
    void x.offsetWidth; requestAnimationFrame(function () { x.classList.remove("posat"); });
  }
  function tornenAlPrestatge() {
    if (!bookDlg.open) return;
    var ara = order[idx] && order[idx].id, g = document.querySelector(".book-ghost.keep[data-i]"), q = g && order[parseInt(g.dataset.i, 10)];   /* ni el que es mira ni el que encara és tancat al costat */
    document.querySelectorAll(".bk.pulled").forEach(function (x) { if (x.dataset.id === ara || (q && x.dataset.id === q.id)) return; tornaUn(x); });
  }
  var MARXA = 170, tornenT = 0;                  /* ms que triga a desaparèixer el llibre que es deixa; fins llavors no surt al prestatge */
  function tornenDespres() { clearTimeout(tornenT); tornenT = setTimeout(tornenAlPrestatge, MARXA + 20); }
  function fadeGhosts() {
    tornenDespres();
    document.querySelectorAll(".book-ghost.keep").forEach(function (g) { g.classList.remove("keep"); g.classList.add("marxa"); g.style.zIndex = 0; marxa(g, 0); });
  }
  function marxa(g, dx) {                        /* s'esvaeix apartant-se una mica, i es treu */
    var treu = function () { if (g.parentNode) g.parentNode.removeChild(g); };
    if (!g.animate) { treu(); return; }
    g.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateX(" + dx + "px)" }], { duration: MARXA, easing: "ease-in", fill: "forwards" }).onfinish = treu; setTimeout(treu, MARXA + 200);
  }
  function turn(dir, arrow) {
    var n = idx + dir;
    /* amb els dos llibres tancats a la vista (el llegit i el següent), la fletxa cap al llegit passa al d'abans d'aquest: el llegit ja es veu */
    var old = arrow && bookEl.classList.contains("shut") && document.querySelector(".book-ghost.keep[data-i]");
    if (old) { var oi = parseInt(old.dataset.i, 10); if ((oi - idx) * dir > 0 && oi + dir >= 0 && oi + dir < order.length) n = oi + dir; }
    if (turning || n < 0 || n >= order.length) return;
    var vids = bookEl.querySelectorAll("video"); vids.forEach(function (v) { v.pause(); });
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || narrow()) { idx = n; fillBook(order[idx]); markSeen(); return; }
    turning = true;
    var wasShut = bookEl.classList.contains("shut"), closeMir = dir > 0;                         /* següent: es tanca cap a l'esquerra */
    var shutMir = dir < 0;                                                                       /* fletxa dreta: portada a la dreta; fletxa esquerra: contraportada a l'esquerra (sempre, també amb fletxes seguides) */
    function showCover() { senseFulls();        /* surt la portada del llibre nou, amb una transició suau */
      var was = idx;
      var oldMir = wasShut ? bookEl.classList.contains("mir") : closeMir;
      var ghost = bookEl.cloneNode(true);        /* còpia del llibre antic, tancat, que s'esvaeix */
      ghost.querySelectorAll("[id]").forEach(function (e) { e.removeAttribute("id"); });
      ghost.removeAttribute("id"); ghost.setAttribute("aria-hidden", "true");
      ghost.querySelectorAll("video").forEach(function (v) { v.pause(); });
      ghost.className = bookEl.className.replace(/\b(opening|closing|mir|ns|shut|shut-in)\b/g, "") + " book-ghost shut" + (oldMir ? " mir" : "");
      ghost.style.cssText += ";animation:none;position:absolute;margin:0;pointer-events:none;left:" + bookEl.offsetLeft + "px;top:" + bookEl.offsetTop + "px;width:" + bookEl.offsetWidth + "px;height:" + bookEl.offsetHeight + "px";
      bookEl.parentNode.insertBefore(ghost, bookEl);
      idx = n; fillBook(order[idx]);
      var oh = ghost.offsetHeight, nh = bookEl.offsetHeight; bookEl.style.marginBottom = oh > nh ? (oh - nh) + "px" : ""; alignTo(ghost);   /* si el llibre antic és més alt, reserva el seu espai perquè no tapi les fletxes */
      bookEl.style.transition = ""; bookEl.style.translate = "";   /* el fantasma (que ja porta el desplaçament de 12 px) agafa el relleu: no hi ha salt */
      bookEl.classList.remove("opening", "closing", "mir", "ns", "shut-in"); bookEl.style.animation = "";
      bookEl.classList.add("shut"); if (shutMir) bookEl.classList.add("mir"); if (!wasShut) { void bookEl.offsetWidth; bookEl.classList.add("shut-in"); }
      if (wasShut) {                             /* de tancat a tancat, un darrere l'altre: marxa l'antic, entra el nou i, mentrestant, l'antic baixa al prestatge */
        fadeGhosts(); ghost.classList.add("marxa"); ghost.style.zIndex = 0; marxa(ghost, -28 * dir);
        if (bookEl.animate) bookEl.animate([{ opacity: 0, transform: "translateX(" + 44 * dir + "px)" }, { opacity: 1, transform: "none" }], { duration: 280, delay: MARXA, easing: "cubic-bezier(.2,.7,.3,1)", fill: "backwards" });
      }
      else {
        fadeGhosts(); ghost.classList.add("keep"); ghost.dataset.i = String(was); foraDelPrestatge(order[was].id); ghost.style.pointerEvents = "auto";
        /* el fantasma ocupa tota l'àrea del llibre: només la seva meitat visible reobre l'antic; l'altra meitat és la portada nova */
        var onOld = function (e) { var r = ghost.getBoundingClientRect(), s = 12 + parseFloat(ghost.style.getPropertyValue("--sw")) / 2; return (e.clientX < r.left + r.width / 2 + (oldMir ? s : -s)) === oldMir; };
        ghost.addEventListener("mousemove", function (e) { ghost.style.cursor = "pointer"; });
        ghost.addEventListener("click", function (e) { if (onOld(e)) reopenGhost(ghost); else openShut(); });   /* clic al llibre tancat = torna a aquest */
      }
      setTimeout(function () { if (!ghost.classList.contains("keep") && ghost.parentNode) ghost.parentNode.removeChild(ghost); bookEl.classList.remove("shut-in"); turning = false; }, wasShut ? MARXA + 290 : 560);
    }
    if (bookEl.classList.contains("shut")) { showCover(); return; }
    bookEl.classList.remove("opening", "mir", "shut-in"); bookEl.classList.add("ns"); if (closeMir) bookEl.classList.add("mir"); bookEl.style.animation = "none"; fulls(closeMir); void bookEl.offsetWidth; bookEl.classList.add("closing"); doblega(closeMir, false);
    bookEl.style.transition = "translate .6s ease-in-out"; bookEl.style.translate = (closeMir ? "calc(-12px - var(--h))" : "calc(12px + var(--h))") + " 0";   /* el llibre tancat ja es separa 12 px durant el tancament (si no, saltava en acabar) */
    setTimeout(showCover, 620);                  /* es tanca i després surt la portada del següent */
  }
  function openShut() {                          /* clic a la portada: s'obre el llibre */
    if (turning || !bookEl.classList.contains("shut")) return;
    turning = true;
    markSeen();     fadeGhosts(); bookEl.style.marginBottom = ""; bookEl.style.transition = "translate .4s cubic-bezier(.3,0,.3,1)";   /* la portada és una mica apartada: torna al centre lliscant, no de cop */
    bookEl.classList.remove("shut", "shut-in"); bookEl.classList.add("ns"); bookEl.style.animation = "none"; fulls(bookEl.classList.contains("mir")); void bookEl.offsetWidth; bookEl.classList.add("opening"); doblega(bookEl.classList.contains("mir"), true);
    enAcabar(OBRE, function () { bookEl.classList.remove("opening", "ns", "mir"); bookEl.style.animation = ""; bookEl.style.transition = ""; turning = false; senseFulls(); });
  }
  bookEl.addEventListener("click", openShut);
  /* clic a la figura de la pàgina: s'amplia (clic al fons, × o Esc per tancar).
     Si el projecte té imgFlow, l'ampliació és un GRAFCET interactiu: prem el semàfor dels vianants i els quadres s'il·luminen com els semàfors. */
  var zoomEl = null, zoomTimers = [], SVGNS = "http://www.w3.org/2000/svg";
  function closeZoom() { if (dashStop) { dashStop(); dashStop = null; } zoomTimers.forEach(clearTimeout); zoomTimers = []; if (zoomEl && zoomEl.parentNode) zoomEl.parentNode.removeChild(zoomEl); zoomEl = null; }
  function sv(tag, attrs, parent, text) { var n = document.createElementNS(SVGNS, tag); for (var k in attrs) n.setAttribute(k, attrs[k]); if (text != null) n.textContent = text; if (parent) parent.appendChild(n); return n; }
  /* GRAFCET dibuixat en SVG (genèric d'un semàfor o sistema complet de tres). Les etiquetes es tradueixen segons l'idioma. */
  var GW = { ca: { g: "Verd", a: "Àmbar", r: "Vermell" }, es: { g: "Verde", a: "Ámbar", r: "Rojo" }, en: { g: "Green", a: "Amber", r: "Red" } };
  function buildGrafcet(full, cls) {
    var W = GW[lang] || GW.ca, VB = full ? "0 0 900 900" : "0 0 320 900";
    var s = sv("svg", { viewBox: VB, "class": cls || "gx" }), boxes = {};
    var defs = sv("defs", {}, s), mk = sv("marker", { id: "gxa", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto" }, defs);
    sv("path", { d: "M0 0L10 5L0 10z", fill: "#111" }, mk);
    var gr = sv("linearGradient", { id: "gx01", x1: "0", x2: "1", y1: "0", y2: "0" }, defs);
    sv("stop", { offset: "50%", "stop-color": "#5fcf80" }, gr); sv("stop", { offset: "50%", "stop-color": "#ef6b6b" }, gr);
    function line(x1, y1, x2, y2) { sv("line", { x1: x1, y1: y1, x2: x2, y2: y2, "class": "gx-l" }, s); }
    function bar(x1, x2, y) { line(x1, y, x2, y); line(x1, y + 3, x2, y + 3); }
    function step(id, x, y, init) {
      if (init) sv("rect", { x: x - 4, y: y - 4, width: 48, height: 48, "class": "gx-s2" }, s);
      boxes[id] = sv("rect", { x: x, y: y, width: 40, height: 40, "class": "gx-s" }, s);
      sv("text", { x: x + 20, y: y + 25, "class": "gx-n", "text-anchor": "middle" }, s, id);
    }
    function out(sx, sy, w, lines) {
      var h = lines.length > 1 ? 36 : 22, oy = sy + 20 - h / 2;
      line(sx + 40, sy + 20, sx + 49, sy + 20);
      sv("rect", { x: sx + 49, y: oy, width: w, height: h, "class": "gx-o" }, s);
      lines.forEach(function (t, i) { sv("text", { x: sx + 49 + w / 2, y: oy + 15 + i * 14, "class": "gx-t", "text-anchor": "middle" }, s, t); });
    }
    function tr(x, y, label, lx) { line(x - 9, y, x + 9, y); sv("text", { x: lx || x + 14, y: y + 4, "class": "gx-t" }, s, label); }
    function cond(x, y, parts) {                   /* condició amb 101/102 negats (barra a sobre) */
      line(x - 9, y, x + 9, y);
      var t = sv("text", { x: x + 14, y: y + 4, "class": "gx-t" }, s);
      parts.forEach(function (p) { var ts = sv("tspan", {}, t, p.t); if (p.o) ts.setAttribute("text-decoration", "overline"); });
    }
    /* una columna = un semàfor. n = número de semàfor (en ids i sortides); c = centre x; steps = [inici, cotxes verd, àmbar, vianants verd, intermitent, vermell vianants, vermell cotxes] */
    function column(c, n, st, T, xaux) {
      var xl = c - 77, xr = c + 63, sd = full ? "SD" + n : "SDx", sc = full ? "SC" + n : "SCx";
      step(st[0], c - 20, 50, true); out(c - 20, 50, 74, [sd + " " + W.g, sc + " " + W.r]);
      bar(c - 100, c + 93, 138);
      line(xl, 141, xl, 165); step(st[1], xl - 20, 165); out(xl - 20, 165, 70, [sd + " " + W.g]);
      line(xl, 205, xl, 262); tr(xl, 235, T[0], xl + 10);
      step(st[2], xl - 20, 262); out(xl - 20, 262, 70, [sd + " " + W.a]); line(xl, 302, xl, 316);
      line(xr, 141, xr, 165); step(st[5], xr - 20, 165); out(xr - 20, 165, 74, [sc + " " + W.r]); line(xr, 205, xr, 316);
      bar(c - 100, c + 93, 316);
      line(c, 319, c, 366); tr(c, 347, T[1]);
      bar(c - 100, c + 93, 366);
      line(xl, 369, xl, 398); step(st[3], xl - 20, 398); out(xl - 20, 398, 70, [sc + " " + W.g]);
      line(xl, 438, xl, 495); tr(xl, 468, T[2], xl + 10);
      step(st[4], xl - 20, 495); out(xl - 20, 495, 70, [sc + " " + W.g]);
      sv("text", { x: c + 5, y: 490, "class": "gx-t", "text-anchor": "middle" }, s, xaux[0]); line(c + 5, 494, c + 5, 504);
      line(xl, 535, xl, 548);
      line(xr, 369, xr, 398); step(st[6], xr - 20, 398); out(xr - 20, 398, 74, [sd + " " + W.r]); line(xr, 438, xr, 548);
      bar(c - 100, c + 93, 548);
      line(c, 551, c, 598); tr(c, 577, T[3], c + 10);
      /* GRAFCET auxiliar de la intermitència */
      var ax = c + 2;
      step(xaux[1], ax - 20, 710, true); line(ax, 750, ax, 815); tr(ax, 785, xaux[3], ax + 10);
      step(xaux[2], ax - 20, 815); tr(ax, 872, xaux[4], ax + 10);
      sv("polyline", { points: ax + ",855 " + ax + ",885 " + (ax - 59) + ",885 " + (ax - 59) + ",692 " + (ax - 2) + ",692 " + (ax - 2) + ",704", "class": "gx-l", fill: "none", "marker-end": "url(#gxa)" }, s);
    }
    if (!full) {
      column(145, 1, ["01", "1", "2", "3", "4", "101", "102"], ["T0/x1", "T1/x2", "T2/x3", "T3/x4"], ["x121", "120", "121", "T4/x120", "T5/x121"]);
      line(145, 90, 145, 138); tr(145, 120, "Cx");
      sv("polyline", { points: "145,598 145,626 8,626 8,36 143,36 143,46", "class": "gx-l", fill: "none", "marker-end": "url(#gxa)" }, s);
    } else {
      column(145, 1, ["01", "1", "2", "3", "4", "101", "102"], ["T0/x1", "T1/x2", "T2/x3", "T3/x4"], ["x121", "120", "121", "T4/x120", "T5/x121"]);
      column(425, 2, ["02", "5", "6", "7", "8", "201", "202"], ["T7/x5", "T8/x6", "T9/x7", "T10/x8"], ["x221", "220", "221", "T11/x220", "T12/x221"]);
      column(705, 3, ["03", "9", "10", "11", "12", "301", "302"], ["T13/x9", "T14/x10", "T15/x11", "T16/x12"], ["x321", "320", "321", "T17/x320", "T18/x321"]);
      [145, 425, 705].forEach(function (c) { line(c, 90, c, 138); line(c, 28, c, 50); });
      line(145, 28, 705, 28);
      line(145, 598, 705, 598);
      cond(145, 120, [{ t: "C1 + C2 + C3" }]);
      cond(425, 120, [{ t: "(C2 + C3) * (" }, { t: "101", o: 1 }, { t: " ∩ " }, { t: "102", o: 1 }, { t: ")" }]);
      cond(705, 120, [{ t: "C3 * (" }, { t: "101", o: 1 }, { t: " ∩ " }, { t: "102", o: 1 }, { t: ") * (" }, { t: "201", o: 1 }, { t: " ∩ " }, { t: "202", o: 1 }, { t: ")" }]);
      sv("polyline", { points: "425,598 425,626 8,626 8,16 423,16 423,28", "class": "gx-l", fill: "none", "marker-end": "url(#gxa)" }, s);
    }
    return { svg: s, boxes: boxes };
  }
  /* ============ SIMULACIÓ INTERACTIVA DEL QUADRE DE COMANDAMENT (projecte IIoT) ============
     Dades sintètiques amb valors semblants als del projecte (mateix to i estructura que el Grafana real).
     Clic: el temps avança i els gràfics s'omplen; també es pot pausar, reiniciar o moure amb el lliscador. */
  var DASH = {
    ca: { t1: "PC1 en el temps", t2: "PC2 en el temps", pct: "Estat de la màquina (%)", st: "Estat de la màquina", pc: "PC1 vs PC2", avg: "Estat mitjà de la màquina", ok: "Sa", bad: "Fallada de coixinet", known: "Dades conegudes", unk: "Dades desconegudes", state: "Estat", hint: "Clica per simular el pas del temps", again: "Torna-ho a veure", play: "Reprodueix", pause: "Pausa", restart: "Torna a l’inici i neteja el gràfic", clr: "Neteja", speed: "Velocitat", note: "Dades reals del projecte (15/10/2026, 16:13–22:04), reproduïdes sobre la marxa.", cta: "Prova el quadre de comandament", live: "Pas a pas", liveC: "Veure com es classifica", liveT: "Mostra pas a pas com es classifica cada mesura", stop: "Atura", zin: "Zoom", zout: "Tot", zinT: "Amplia el gràfic: mostra només els últims minuts i les dades es mouen amb el temps", zoutT: "Mostra tot l’interval", mn: "min", tip: "" },
    es: { t1: "PC1 en el tiempo", t2: "PC2 en el tiempo", pct: "Estado de la máquina (%)", st: "Estado de la máquina", pc: "PC1 vs PC2", avg: "Estado medio de la máquina", ok: "Sano", bad: "Fallo de rodamiento", known: "Datos conocidos", unk: "Datos desconocidos", state: "Estado", hint: "Pulsa para simular el paso del tiempo", again: "Volver a verlo", play: "Reproducir", pause: "Pausa", restart: "Vuelve al inicio y limpia el gráfico", clr: "Limpiar", speed: "Velocidad", note: "Datos reales del proyecto (15/10/2026, 16:13–22:04), reproducidos sobre la marcha.", cta: "Prueba el cuadro de mando", live: "Paso a paso", liveC: "Ver cómo se clasifica", liveT: "Muestra paso a paso cómo se clasifica cada medida", stop: "Parar", zin: "Zoom", zout: "Todo", zinT: "Amplía el gráfico: muestra solo los últimos minutos y los datos se mueven con el tiempo", zoutT: "Muestra todo el intervalo", mn: "min", tip: "Prueba «● En directo»: verás cómo cada medida recorre el esquema y aparece en el gráfico." },
    en: { t1: "PC1 over time", t2: "PC2 over time", pct: "State of the machine (%)", st: "State of the machine", pc: "PC1 vs PC2", avg: "Average machine state", ok: "Healthy", bad: "Bearing failure", known: "Known data", unk: "Unknown data", state: "State", hint: "Click to simulate time passing", again: "Watch again", play: "Play", pause: "Pause", restart: "Back to the start and clear the chart", clr: "Clear", speed: "Speed", note: "Real project data (15/10/2026, 16:13–22:04), replayed on the fly.", cta: "Try the dashboard", live: "Step by step", liveC: "See how it is classified", liveT: "Shows step by step how each measurement is classified", stop: "Stop", zin: "Zoom", zout: "All", zinT: "Zoom in: shows only the last few minutes and the data moves with time", zoutT: "Show the whole range", mn: "min", tip: "Try “● Live”: watch each measurement travel the diagram and appear on the chart." }
  };
  var dashStop = null;
  function dashReal() {                                            /* dades REALES de la base de dades InfluxDB (15/10/2026, 16:13–22:04 hora local) */
    var R = window.IIOT_REAL, N = 1404, d = { N: N, TOT: R.tot, real: 1, s1: [], s2: [], p: [], px: [], py: [], st: [], kb: R.kb, kx: R.kx, ky: R.ky, pok: R.kp, ub: R.ub, ux: R.ux, uy: R.uy }, i, j;
    var sx = [], sy = [], c = [], ps = [], pn = [], lx = [], ly = [], kc = []; d.kd = [];
    for (i = 0; i < N; i++) { kc.push(0); sx.push(0); sy.push(0); c.push(0); ps.push(0); pn.push(0); lx.push(NaN); ly.push(NaN); }
    for (j = 0; j < R.kb.length; j++) { i = R.kb[j]; if (i >= N) continue; sx[i] += R.kx[j]; sy[i] += R.ky[j]; c[i]++; kc[i]++; ps[i] += R.kp[j]; pn[i]++; lx[i] = R.kx[j]; ly[i] = R.ky[j]; }
    for (j = 0; j < R.ub.length; j++) { i = R.ub[j]; if (i >= N) continue; sx[i] += R.ux[j]; sy[i] += R.uy[j]; c[i]++; lx[i] = R.ux[j]; ly[i] = R.uy[j]; }
    for (i = 0; i < N; i++) {
      var p = pn[i] ? ps[i] / pn[i] / 100 : NaN;
      d.s1.push(c[i] ? sx[i] / c[i] : NaN); d.s2.push(c[i] ? sy[i] / c[i] : NaN); d.p.push(p); d.px.push(lx[i]); d.py.push(ly[i]);
      d.st.push(pn[i] ? (p >= 0.5 ? 1 : 0) : -1); d.kd.push(c[i] && kc[i] * 2 >= c[i] ? 1 : 0);
    }
    return d;
  }
  function dashData() {
    if (dashData.c) return dashData.c;
    if (window.IIOT_REAL) { dashData.c = dashReal(); return dashData.c; }
    var seed = 20261015;
    function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    function nrm() { return Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd()); }
    function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
    function pt(bad) {                                              /* punt PC1-PC2: correcte = dins/al voltant del núvol blau; fallada = es desplaça cap a la dreta */
      var x, y, r = rnd();
      if (!bad) { x = 3.15 + 0.45 * nrm(); y = -0.07 + 0.09 * nrm(); return [cl(x, 2.5, 5), cl(y, -0.35, 0.25)]; }
      if (r < 0.6) { x = 3.5 + 0.5 * Math.abs(nrm()) + 0.3 * nrm(); y = -0.07 + 0.1 * nrm(); }
      else { do { x = 3.8 + -Math.log(1 - rnd()) * 0.85; } while (x > 7.7); y = -0.08 + 0.11 * nrm() * (0.8 + 0.3 * (x - 3.5)); }
      return [cl(x, 2.5, 7.7), cl(y, -0.43, 0.29)];
    }
    var N = 1404, TOT = 351, d = { N: N, TOT: TOT, s1: [], s2: [], p: [], px: [], py: [], st: [], kx: [], ky: [], ex: [], ey: [], ei: [] }, pl = 0.05, i, m, k, bad, s1, s2, tgt, x, y;
    for (i = 0; i < N; i++) {
      m = i * TOT / N; k = m < 80 ? 0 : m < 89 ? 1 : m < 188 ? 2 : m < 287 ? 3 : 4;   /* 0 fallada, 1 sense dades, 2 correcte, 3 fallada, 4 correcte */
      if (k === 1) { d.s1.push(NaN); d.s2.push(NaN); d.p.push(NaN); d.px.push(NaN); d.py.push(NaN); d.st.push(-1); continue; }
      bad = k === 0 || k === 3;
      if (k === 0) s1 = 4.8 + 1.0 * nrm();
      else if (k === 3) s1 = rnd() < 0.12 ? 2.8 + 0.15 * nrm() : 4.4 + 0.85 * nrm();
      else s1 = 2.8 + 0.13 * nrm() + (rnd() < 0.01 ? 0.8 * rnd() : 0);
      s2 = (bad ? 0.11 : 0.085) * nrm() + (rnd() < 0.012 ? (rnd() - 0.5) * 0.5 : 0);
      tgt = bad ? cl(0.04 + 0.05 * Math.abs(nrm()) + (k === 3 && rnd() < 0.06 ? 0.15 : 0), 0, 0.35) : cl(0.78 + 0.07 * nrm(), 0.55, 0.95);
      pl = 0.6 * pl + 0.4 * tgt;
      var q = pt(bad), j; x = q[0]; y = q[1];
      d.s1.push(cl(s1, 2.3, 8.2)); d.s2.push(cl(s2, -0.43, 0.27)); d.p.push(pl); d.px.push(x); d.py.push(y); d.st.push(bad ? 0 : 1);
      for (j = 0; j < 2; j++) { q = pt(bad); d.ex.push(q[0]); d.ey.push(q[1]); d.ei.push(i); }   /* punts addicionals perquè el núvol sigui dens com el real */
    }
    for (i = 0; i < 2600; i++) { do { x = 3.5 + 0.4 * nrm(); y = -0.05 + 0.065 * nrm(); } while (Math.pow((x - 3.5) / 0.85, 2) + Math.pow((y + 0.05) / 0.19, 2) > 1); d.kx.push(x); d.ky.push(y); }
    dashData.c = d; return d;
  }
  function dashBuild(ex) {
    var D = dashData(), W = DASH[lang] || DASH.ca, N = D.N, TOT = D.TOT, D0 = 16 * 60 + 13.6;
    var B0 = D.real ? Math.min(D.kb[0], D.ub[0]) : 0;                /* primer tram amb dades: la vista comença aquí, sense marge buit */
    var root = el("div", "dash"), bar = el("div", "dash-bar"), grid = el("div", "dash-grid");
    root.addEventListener("click", function (ev) { ev.stopPropagation(); });
    function panel(cls, title) { var p = el("div", "dp " + cls), c = el("canvas"); p.appendChild(c); if (title) p.appendChild(el("h5", null, title)); return { p: p, c: c }; }
    var pa = panel("dp-a", W.t1), pb = panel("dp-b", W.t2), pc = panel("dp-c", W.pct), pd = panel("dp-d", W.st), pe = panel("dp-e", W.pc);
    var colL = el("div", "dash-col"), colR = el("div", "dash-col");
    colL.appendChild(pc.p); colL.appendChild(pd.p);
    var tiles = el("div", "dp-tiles"), tOk = el("div", "tile ok"), tBad = el("div", "tile bad"), vOk = el("b", null, "–"), vBad = el("b", null, "–");
    tOk.appendChild(el("span", null, W.ok)); tOk.appendChild(vOk); tBad.appendChild(el("span", null, W.bad)); tBad.appendChild(vBad);
    tiles.appendChild(tOk); tiles.appendChild(tBad);
    colR.appendChild(pe.p); colR.appendChild(el("div", "dp-avgt", W.avg)); colR.appendChild(tiles);
    grid.appendChild(pa.p); grid.appendChild(pb.p); grid.appendChild(colL); grid.appendChild(colR);
    /* barra de control */
    var bPlay = el("button", "dash-btn dash-play", "▶ " + W.play), bRe = el("button", "dash-btn dash-clr", W.clr), rng = el("input"), clk = el("span", "dash-clk", "16:13:36"), spd = el("select", "dash-spd");
    bPlay.type = "button"; bRe.type = "button"; bRe.insertAdjacentHTML("afterbegin", '<svg class="clr-ic" viewBox="64 15 600 620" width="17" height="18" aria-hidden="true"><g fill="currentColor" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="M484 206 L568 44 Q578 28 596 32 Q622 42 612 66 L548 230 Z" stroke-width="30"/><path transform="translate(362 266) rotate(23.8)" d="M0 0 L238 0 C238 -38 226 -72 176 -72 L62 -72 C28 -72 -4 -38 0 0 Z" stroke-width="22"/><path d="M366 316 C322 392 240 430 118 434 C166 520 292 586 448 606 C482 552 520 470 546 396" fill="none" stroke-width="68" stroke-linecap="butt"/><path d="M318 470 Q300 520 262 552 L236 526 Q290 506 318 470 Z" stroke-width="22"/></g></svg>'); bRe.title = W.restart; bRe.setAttribute("aria-label", W.restart);
    rng.type = "range"; rng.min = B0; rng.max = N; rng.step = 1; rng.value = 0; rng.className = "dash-rng"; rng.setAttribute("aria-label", "t");
    spd.setAttribute("aria-label", W.speed); [1, 2, 4, 8].forEach(function (v) { var o = el("option", null, "×" + v); o.value = v; spd.appendChild(o); }); spd.value = 2;
    var bLive = el("button", "dash-btn dash-live", "▶ " + W.live); bLive.type = "button"; bLive.title = W.liveT; bLive.setAttribute("aria-label", W.liveT);
    var zsel = el("select", "dash-spd dash-zsel"), ZS = [0, 120, 60, 30, 15, 6];                       /* zoom en llista: Tot + finestres de minuts */
    zsel.title = W.zinT; zsel.setAttribute("aria-label", W.zinT);
    ZS.forEach(function (m) { var o = el("option", null, m ? m + " " + W.mn : W.zout); o.value = m; zsel.appendChild(o); });
    zsel.addEventListener("change", function () { var m = +zsel.value; zW = m ? m * N / TOT : 0; draw(); });
    var zwrap = el("label", "dash-zwrap"), zic = el("span", "zi"); zic.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="6.3" stroke-width="2.6"/><path d="M14.8 14.8L21 21" stroke-width="3"/></svg>'; zwrap.title = W.zinT; zwrap.appendChild(zic); zwrap.appendChild(el("span", null, W.zin)); zwrap.appendChild(zsel);
    var bLive2 = null, fig = ex && ex.querySelector(".dex-fig");
    if (fig) { bLive2 = el("button", "dash-btn dash-live dex-live", "▶ " + W.liveC); bLive2.type = "button"; bLive2.title = W.liveT; fig.parentNode.insertBefore(bLive2, fig.nextSibling); bLive2.addEventListener("click", function () { bLive.click(); }); }
    bar.appendChild(bPlay); bar.appendChild(bRe); bar.appendChild(bLive); bar.appendChild(zwrap); bar.appendChild(rng); bar.appendChild(clk); bar.appendChild(spd);
    var ov = el("button", "dash-ov"), ovi = el("span", "dash-ovi", "▶"), ovt = el("span", "dash-ovt", W.hint); ov.type = "button"; ov.appendChild(ovi); ov.appendChild(ovt);
    root.appendChild(bar); root.appendChild(grid); root.appendChild(el("p", "dash-note", W.note)); root.appendChild(ov);

    function ctxOf(c) {
      var r = c.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      var x = c.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
      return { x: x, w: w, h: h };
    }
    function hm(min) { var h = Math.floor(min / 60), m = Math.round(min % 60); return h + ":" + (m < 10 ? "0" : "") + m; }
    function axes(g, ml, mt, mr, mb, y0, y1, yt, fmt, xt, vt) {
      var x = g.x, pw = g.w - ml - mr, ph = g.h - mt - mb;
      x.font = "10px system-ui, sans-serif"; x.fillStyle = "#9aa3af"; x.strokeStyle = "rgba(255,255,255,.08)"; x.lineWidth = 1;
      x.textAlign = "right"; x.textBaseline = "middle";
      (yt || []).forEach(function (v) { var y = Math.round(mt + ph * (1 - (v - y0) / (y1 - y0))) + .5; x.beginPath(); x.moveTo(ml, y); x.lineTo(ml + pw, y); x.stroke(); x.fillText(fmt ? fmt(v) : String(v), ml - 5, y); });
      if (xt) {
        x.textAlign = "center"; x.textBaseline = "top";
        var spanM = (V1 - V0) * TOT / N, stp = spanM > 150 ? 30 : spanM > 70 ? 15 : spanM > 35 ? 10 : spanM > 15 ? 5 : 2, t0 = D0 + V0 * TOT / N, t1 = D0 + V1 * TOT / N;
        [2, 5, 10, 15, 30, 60, 120, 240].forEach(function (s) { if (s > stp && (t1 - t0) / stp > pw / 44) stp = s; });   /* mòbil: com a màxim una etiqueta cada ~44 px, perquè no se superposin */
        for (var tm = Math.ceil(t0 / stp) * stp; tm <= t1; tm += stp) { var xp = Math.round(ml + pw * (tm - t0) / (t1 - t0)) + .5; if (vt) { x.beginPath(); x.moveTo(xp, mt); x.lineTo(xp, mt + ph); x.stroke(); } x.fillText(hm(tm), xp, mt + ph + 4); }
      }
      return { ml: ml, mt: mt, pw: pw, ph: ph };
    }
    var V0 = B0, V1 = N, zW = 0;
    function zf() { return zW > 0 ? Math.pow(zW / N, 0.75) : 1; }          /* amb zoom, la reproducció va més a poc a poc perquè es vegi bé */                                  /* vista de temps: tros de la sèrie que es veu (zW = 0: tot) */
    function px(a, i) { return a.ml + a.pw * (i - V0) / (V1 - V0); }
    function playhead(g, a, n) { var X = Math.round(px(a, n)) + .5; g.x.strokeStyle = "rgba(255,255,255,.55)"; g.x.lineWidth = 1; g.x.setLineDash([4, 3]); g.x.beginPath(); g.x.moveTo(X, a.mt); g.x.lineTo(X, a.mt + a.ph); g.x.stroke(); g.x.setLineDash([]); }
    function series(g, a, arr, n, y0, y1, col, kd) {
      var x = g.x, pen = false, i, v, PX = 0, PY = 0;
      x.save(); x.beginPath(); x.rect(a.ml, a.mt, a.pw, a.ph); x.clip();
      x.strokeStyle = col; x.lineWidth = 1; x.beginPath();
      /* amb kd, cada tros de línia es pinta segons si la mesura és coneguda (blau) o desconeguda (taronja) */
      for (i = Math.max(0, Math.floor(V0) - 1); i < n; i++) { v = arr[i]; if (v !== v) { pen = false; continue; } var X = px(a, i), Y = a.mt + a.ph * (1 - (v - y0) / (y1 - y0)); if (pen) { if (kd) { x.stroke(); x.strokeStyle = kd[i] ? "#5794f2" : "#ff7f0e"; x.beginPath(); x.moveTo(PX, PY); } x.lineTo(X, Y); } else x.moveTo(X, Y); PX = X; PY = Y; pen = true; }
      x.stroke(); x.restore();
    }
    function legend(g, items, y) { var x = g.x, px = 40; x.font = "10px system-ui, sans-serif"; x.textAlign = "left"; x.textBaseline = "middle"; items.forEach(function (it) { x.fillStyle = it[1]; x.fillRect(px, y - 2, 10, 4); x.fillStyle = "#c7ced8"; x.fillText(it[0], px + 14, y); px += 24 + x.measureText(it[0]).width; }); }
    var n = B0, playing = false, last = 0, raf = 0, speed = 2, RATE = 130;
    var recent = [], froz = false, sk = 0, su = 0, live = false, liveS = 0, lk = -1, lu = -1, hl = null, liveT = 0;   /* mode "en directe": mesures una a una amb la bolla a l'esquema */
    function draw() {
      var cnt = Math.floor(n), g, a, i, x;
      if (zW > 0) { V1 = Math.max(B0 + zW, Math.min(N, cnt + zW * 0.12)); V0 = V1 - zW; } else { V0 = B0; V1 = N; }   /* amb zoom, la finestra segueix el temps actual */
      g = ctxOf(pa.c); a = axes(g, 34, 8, 10, 36, 2, 8.5, [2, 3, 4, 5, 6, 7, 8], null, true, true); series(g, a, D.s1, Math.min(N, cnt + 1), 2, 8.5, "#c4560a", D.kd); legend(g, [[W.known, "#5794f2"], [W.unk, "#ff7f0e"]], g.h - 8); if (cnt > 0) playhead(g, a, cnt);
      g = ctxOf(pb.c); a = axes(g, 34, 8, 10, 36, -0.45, 0.28, [-0.4, -0.2, 0, 0.2], function (v) { return v === 0 ? "0" : v.toFixed(3); }, true, true); series(g, a, D.s2, Math.min(N, cnt + 1), -0.45, 0.28, "#ffb357", D.kd); legend(g, [[W.known, "#5794f2"], [W.unk, "#ff7f0e"]], g.h - 8); if (cnt > 0) playhead(g, a, cnt);
      g = ctxOf(pc.c); a = axes(g, 34, 22, 10, 36, 0, 100, [0, 20, 40, 60, 80, 100], function (v) { return v + "%"; }, true, true); x = g.x;
      x.save(); x.beginPath(); x.rect(a.ml, a.mt, a.pw, a.ph); x.clip();
      for (i = Math.max(0, Math.floor(V0) - 1); i < cnt; i++) { var p = D.p[i]; if (p !== p) continue; var X = Math.floor(px(a, i)), w = Math.ceil(a.pw / (V1 - V0)) + 1, yg = Math.round(a.mt + a.ph * (1 - p)); x.fillStyle = "#8f1d2b"; x.fillRect(X, a.mt, w, yg - a.mt); x.fillStyle = "#2f6a2d"; x.fillRect(X, yg, w, a.mt + a.ph - yg); }
      x.restore();
      legend(g, [[W.ok, "#37a03a"], [W.bad, "#d8283f"]], g.h - 8); if (cnt > 0) playhead(g, a, cnt);
      g = ctxOf(pd.c); a = axes(g, 34, 22, 10, 36, 0, 1, [], null, true, true); x = g.x;
      x.save(); x.beginPath(); x.rect(a.ml, a.mt, a.pw, a.ph); x.clip();
      for (i = Math.max(0, Math.floor(V0) - 1); i < cnt; i++) { var s = D.st[i]; if (s < 0) continue; x.fillStyle = s ? "#2f6a2d" : "#8f1d2b"; x.fillRect(px(a, i), a.mt + 10, a.pw / (V1 - V0) + .7, a.ph - 20); }
      x.restore();
      x.fillStyle = "#9aa3af"; x.font = "10px system-ui, sans-serif"; x.textAlign = "right"; x.textBaseline = "middle"; x.fillText(W.state, 30, a.mt + a.ph / 2);
      legend(g, [[W.ok, "#37a03a"], [W.bad, "#d8283f"]], g.h - 8); if (cnt > 0) playhead(g, a, cnt);
      /* dispersió PC1-PC2 */
      g = ctxOf(pe.c); x = g.x;
      var ml = 38, mt = 24, mr = 104, mb = 34, pw = g.w - ml - mr, ph = g.h - mt - mb, X0 = 2.4, X1 = 8.05, Y0 = -0.45, Y1 = 0.3;
      function sx(v) { return ml + pw * (v - X0) / (X1 - X0); }
      function sy(v) { return mt + ph * (1 - (v - Y0) / (Y1 - Y0)); }
      x.font = "10px system-ui, sans-serif"; x.fillStyle = "#9aa3af"; x.strokeStyle = "rgba(255,255,255,.2)"; x.lineWidth = 1;
      x.textAlign = "right"; x.textBaseline = "middle";
      [-0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2].forEach(function (v) { var y = Math.round(sy(v)) + .5; x.beginPath(); x.moveTo(ml, y); x.lineTo(ml + pw, y); x.stroke(); x.fillText(v.toFixed(1), ml - 5, y); });
      x.textAlign = "center"; x.textBaseline = "top";
      [2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8].forEach(function (v) { var xx = Math.round(sx(v)) + .5; x.beginPath(); x.moveTo(xx, mt); x.lineTo(xx, mt + ph); x.stroke(); x.fillText(v.toFixed(1), xx, mt + ph + 4); });
      x.strokeRect(ml + .5, mt + .5, pw, ph);
      x.save(); x.beginPath(); x.rect(ml, mt, pw, ph); x.clip();
      x.fillStyle = "#ff7f0e"; x.beginPath();
      if (D.real) {                                                /* dades reals: desconegudes (taronja) i conegudes (blau) fins a l'instant actual */
        var lv = live || froz;                                    /* en directe: historial fins a l'inici + només els punts nous, a mesura que arriben (també en aturar-lo) */
        var nk, nu;
        x.globalAlpha = lv ? 0.6 : 0.8;                              /* punts antics semitransparents: es veu la densitat */
        for (i = 0; i < D.ub.length && (lv ? (D.ub[i] < liveS || i <= lu) : D.ub[i] < cnt); i++) { if (D.ub[i] >= V0) { x.moveTo(sx(D.ux[i]) + 1.8, sy(D.uy[i])); x.arc(sx(D.ux[i]), sy(D.uy[i]), 1.8, 0, 6.2832); } }
        nu = i; x.fill(); x.fillStyle = "#5794f2"; x.beginPath();
        for (i = 0; i < D.kb.length && (lv ? (D.kb[i] < liveS || i <= lk) : D.kb[i] < cnt); i++) { if (D.kb[i] >= V0) { x.moveTo(sx(D.kx[i]) + 1.8, sy(D.ky[i])); x.arc(sx(D.kx[i]), sy(D.ky[i]), 1.8, 0, 6.2832); } }
        nk = i; x.fill();
        if (!lv && playing) {                                      /* reproducció normal: els punts de l'últim ~0,8 s reals es veuen més grans i opacs, i s'esvaeixen amb l'edat (la finestra escala amb la velocitat) */
          var Wn = Math.max(10, RATE * speed * zf() * 0.5), c0 = cnt - Wn, s2;
          var dotAge = function (px, py, b, col) { var t = Math.max(0, Math.min(1, (cnt - b) / Wn)); x.globalAlpha = 1 - 0.7 * t; x.fillStyle = col; x.beginPath(); x.arc(sx(px), sy(py), 1.8 + 1.3 * (1 - t), 0, 6.2832); x.fill(); };
          for (s2 = nu; s2 > 0 && D.ub[s2 - 1] >= c0; s2--); for (i = s2; i < nu; i++) dotAge(D.ux[i], D.uy[i], D.ub[i], "#ff7f0e");
          for (s2 = nk; s2 > 0 && D.kb[s2 - 1] >= c0; s2--); for (i = s2; i < nk; i++) dotAge(D.kx[i], D.ky[i], D.kb[i], "#5794f2");
        }
        var rc = [], ra = nk - 1, rb = nu - 1;                     /* els 3 últims punts, del més nou al més antic */
        if (lv) rc = recent.slice();                               /* en reproducció normal van massa ràpid: sense transparències ni destacats */
        else if (false) while (rc.length < 3 && (ra >= 0 || rb >= 0)) {
          if (rb < 0 || (ra >= 0 && D.kb[ra] >= D.ub[rb])) { rc.push({ k: 1, x: D.kx[ra], y: D.ky[ra] }); ra--; } else { rc.push({ k: 0, x: D.ux[rb], y: D.uy[rb] }); rb--; }
        }
        for (var ri = rc.length - 1; ri >= 0; ri--) {              /* l'últim, opac i més gran; els dos anteriors, a mig camí */
          x.globalAlpha = [1, 0.8, 0.5][ri]; x.fillStyle = rc[ri].k ? "#5794f2" : "#ff7f0e"; x.beginPath(); x.arc(sx(rc[ri].x), sy(rc[ri].y), [5.5, 4, 3][ri], 0, 6.2832); x.fill();
        }
        x.globalAlpha = 1;
      } else {
        for (i = 0; i < cnt; i++) { if (D.px[i] !== D.px[i]) continue; x.moveTo(sx(D.px[i]) + 1.8, sy(D.py[i])); x.arc(sx(D.px[i]), sy(D.py[i]), 1.8, 0, 6.2832); }
        for (i = 0; i < D.ei.length && D.ei[i] < cnt; i++) { x.moveTo(sx(D.ex[i]) + 1.8, sy(D.ey[i])); x.arc(sx(D.ex[i]), sy(D.ey[i]), 1.8, 0, 6.2832); }
        x.fill();
        x.fillStyle = "#5794f2"; x.beginPath(); for (i = 0; i < D.kx.length; i++) { x.moveTo(sx(D.kx[i]) + 1.8, sy(D.ky[i])); x.arc(sx(D.kx[i]), sy(D.ky[i]), 1.8, 0, 6.2832); } x.fill();
      }
      if (!D.real) { for (i = cnt - 1; i >= 0 && D.px[i] !== D.px[i]; i--); if (i >= 0) { x.strokeStyle = "#fff"; x.lineWidth = 1.5; x.beginPath(); x.arc(sx(D.px[i]), sy(D.py[i]), 5, 0, 6.2832); x.stroke(); } }
      x.restore();
      x.font = "10px system-ui, sans-serif"; x.textAlign = "left"; x.textBaseline = "middle";
      x.fillStyle = "#5794f2"; x.fillText(W.known, ml + pw + 8, mt + 8); x.fillStyle = "#ff7f0e"; x.fillText(W.unk, ml + pw + 8, mt + 24);
      x.fillStyle = "#c7ced8"; x.textAlign = "center"; x.fillText("PC1", ml + pw / 2, g.h - 7);
      x.save(); x.translate(10, mt + ph / 2); x.rotate(-Math.PI / 2); x.fillText("PC2", 0, 0); x.restore();
      /* percentatges i rellotge */
      var sum = 0, c2 = 0; for (i = Math.max(0, Math.floor(V0)); i < cnt; i++) if (D.p[i] === D.p[i]) { sum += D.p[i]; c2++; }
      vOk.textContent = c2 ? (sum / c2 * 100).toFixed(1) + "%" : "–"; vBad.textContent = c2 ? (100 - sum / c2 * 100).toFixed(1) + "%" : "–";
      var sec = Math.round(D0 * 60 + cnt * TOT * 60 / N), hh = Math.floor(sec / 3600), mm = Math.floor(sec % 3600 / 60), ss = sec % 60;
      clk.textContent = hh + ":" + (mm < 10 ? "0" : "") + mm + ":" + (ss < 10 ? "0" : "") + ss; rng.value = cnt; rng.style.setProperty("--pc", ((cnt - B0) / Math.max(1, N - B0) * 100).toFixed(1) + "%");
      var over = !playing && !live && (cnt >= N || (cnt <= B0 && !touched)); if (btnK !== live) { btnK = live; bLive.classList.toggle("on", live); bLive.innerHTML = lbl(live ? "■" : "▶", live ? W.stop : W.live); bLive.title = live ? W.stop : W.liveT; if (bLive2) { bLive2.classList.toggle("on", live); bLive2.innerHTML = lbl(live ? "■" : "▶", live ? W.stop : W.liveC); } } ov.style.display = over ? "" : "none"; ovi.textContent = cnt >= N ? "↻" : "▶"; ovt.textContent = cnt >= N ? W.again : W.hint;
      if (btnP !== playing) { btnP = playing; bPlay.classList.toggle("on", playing); bPlay.innerHTML = '<span class="pi">' + ico(playing ? "❚❚" : "▶") + '</span><span>' + (playing ? W.pause : W.play) + '</span>'; bPlay.title = playing ? W.pause : W.play; bPlay.setAttribute("aria-label", bPlay.title); }
    }
    function frame(ts) { if (!playing) return; n = Math.min(N, n + (ts - last) / 1000 * RATE * speed * zf()); last = ts; if (n >= N) playing = false; draw(); if (playing) raf = requestAnimationFrame(frame); }
    var touched = false, btnK = null, btnP = null;
    function lbl(ic, t) { return '<span class="pi">' + ico(ic) + '</span><span>' + t + '</span>'; }
    function ico(k) { var b = '<svg viewBox="0 0 12 12" width="11" height="11" fill="currentColor" aria-hidden="true">'; return b + (k === "■" ? '<rect x="1" y="1" width="10" height="10" rx="1.5"/>' : k === "❚❚" ? '<rect x="1.5" y="0.5" width="3" height="11" rx=".8"/><rect x="7.5" y="0.5" width="3" height="11" rx=".8"/>' : '<path d="M2 .6L11 6 2 11.4z" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/>') + '</svg>'; }
    function liveStop() { live = false; froz = false; hl = null; clearTimeout(liveT); if (ex && ex.ballStop) ex.ballStop(); }
    function liveGo() {                                            /* un tros curt (~24 mesures reals) una a una: la bolla recorre l'esquema i després apareix el punt al gràfic */
      if (!D.real || !ex || !ex.ball) return;
      var cont = froz && !playing, keep = { s: liveS, k: lk, u: lu, h: hl };       /* si l'havies aturat, continua on era: els punts ja escrits es mantenen */
      touched = true; pause(); liveStop(); live = true;
      if (cont) { liveS = keep.s; lk = keep.k; lu = keep.u; hl = keep.h; }
      else {
        liveS = Math.floor(n); if (liveS >= N - 12) liveS = B0; if (liveS < B0) liveS = B0; n = liveS; hl = null; recent = [];
        for (sk = 0; sk < D.kb.length && D.kb[sk] < liveS; sk++); for (su = 0; su < D.ub.length && D.ub[su] < liveS; su++);
        lk = sk - 1; lu = su - 1;
      }
      var ev = [], a = lk + 1, b = lu + 1, KB = D.kb, UB = D.ub, e;
      while (ev.length < 24 && (a < KB.length || b < UB.length)) {
        if (b >= UB.length || (a < KB.length && KB[a] <= UB[b])) { if (KB[a] >= liveS) ev.push({ b: KB[a], k: 1, i: a, x: D.kx[a], y: D.ky[a], ok: D.kp ? true : true }); a++; }
        else { if (UB[b] >= liveS) ev.push({ b: UB[b], k: 0, i: b, x: D.ux[b], y: D.uy[b] }); b++; }
      }
      for (var q = 0; q < ev.length; q++) if (ev[q].k) ev[q].ok = D.pok[ev[q].i] >= 50;
      draw();
      (function step(j) {
        if (!live) return;
        if (j >= ev.length) { live = false; froz = true; clearTimeout(liveT); ex.ballStop(); draw(); return; }
        e = ev[j]; n = Math.max(n, e.b + 1); draw();
        var shown = false;
        function reveal() { if (!live || shown) return; shown = true; if (e.k) lk = e.i; else lu = e.i; hl = [e.x, e.y]; recent.unshift({ k: e.k, x: e.x, y: e.y }); if (recent.length > 3) recent.length = 3; draw(); }
        ex.ball(e.k ? "k" : "u", e.ok, speed, function () {
          if (!live) return;
          reveal();
          liveT = setTimeout(function () { step(j + 1); }, 160 / speed);
        }, e.k ? reveal : null);
      })(0);
    }
    function play() { touched = true; liveStop(); if (n >= N) n = B0; playing = true; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); draw(); }
    function pause() { playing = false; cancelAnimationFrame(raf); draw(); }
    function toggle() { if (playing) pause(); else play(); }
    bPlay.addEventListener("click", toggle); ov.addEventListener("click", toggle);
    [pa, pb, pc, pd, pe].forEach(function (q) { q.p.addEventListener("click", toggle); });
    bRe.addEventListener("click", function () { bRe.classList.add("flash"); setTimeout(function () { bRe.classList.remove("flash"); }, 250); setTimeout(function () { touched = true; liveStop(); pause(); n = B0; recent = []; hl = null; draw(); }, 40); });
    bLive.addEventListener("click", function () { if (live) { live = false; froz = true; clearTimeout(liveT); if (ex && ex.ballPause) ex.ballPause(); draw(); } else liveGo(); });
    rng.addEventListener("input", function () { touched = true; liveStop(); n = +rng.value; if (playing) last = performance.now(); draw(); });
    spd.addEventListener("change", function () { speed = +spd.value; });
    var ro = window.ResizeObserver ? new ResizeObserver(function () { draw(); }) : null; if (ro) ro.observe(grid);
    dashStop = function () { playing = false; liveStop(); cancelAnimationFrame(raf); if (ro) ro.disconnect(); };
    setTimeout(draw, 0);
    return root;
  }
  /* targeta explicativa al costat del quadre: contingut segons els enunciats del projecte (parts 2 i 3 d'IIoT i CPS) */
  var DEX = {
    ca: { h: "Què mostra", p: "Un sensor de vibració d'un motor envia 4 indicadors a un PLC. Node-RED els desa, MATLAB els classifica i Grafana ho dibuixa.",
      f: "Com es classifica cada mesura", a1: "Sensor de vibració → PLC → InfluxDB", a2: "RMS · Skewness · Kurtosis · Mean", b: "PCA: 4 indicadors → PC1 i PC2", nd: "Detecció de novetats", q: "És coneguda?", no: "No", yes: "Sí", u1: "Desconeguda", u2: "no es diagnostica", c1: "Coneguda: diagnosi", c2: "(xarxa neuronal)", ok: "Sa", bad: "Fallada coixinet", sum: "p + (1 − p) = 100 %",
      g: "Llegenda", pc: "PC1 i PC2", pcd: "la vibració resumida en 2 valors.", kn: "Conegudes (blau)", knd: "situació ja vista: es diagnostica.", un: "Desconegudes (taronja)", und: "novetat: no es diagnostica.", av: "Sa / Fallada", avd: "estat del coixinet; p = probabilitat de sa." },
    es: { h: "Qué muestra", p: "Un sensor de vibración de un motor envía 4 indicadores a un PLC. Node-RED los guarda, MATLAB los clasifica y Grafana lo dibuja.",
      f: "Cómo se clasifica cada medida", a1: "Sensor de vibración → PLC → InfluxDB", a2: "RMS · Skewness · Kurtosis · Mean", b: "PCA: 4 indicadores → PC1 y PC2", nd: "Detección de novedades", q: "¿Es conocida?", no: "No", yes: "Sí", u1: "Desconocida", u2: "no se diagnostica", c1: "Conocida: diagnosis", c2: "(red neuronal)", ok: "Sano", bad: "Fallo rodamiento", sum: "p + (1 − p) = 100 %",
      g: "Leyenda", pc: "PC1 y PC2", pcd: "la vibración resumida en 2 valores.", kn: "Conocidas (azul)", knd: "situación ya vista: se diagnostica.", un: "Desconocidas (naranja)", und: "novedad: no se diagnostica.", av: "Sano / Fallo", avd: "estado del rodamiento; p = probabilidad de sano." },
    en: { h: "What it shows", p: "A vibration sensor on a motor sends 4 indicators to a PLC. Node-RED stores them, MATLAB classifies them and Grafana plots them.",
      f: "How each measurement is classified", a1: "Vibration sensor → PLC → InfluxDB", a2: "RMS · Skewness · Kurtosis · Mean", b: "PCA: 4 indicators → PC1 and PC2", nd: "Novelty detection", q: "Known?", no: "No", yes: "Yes", u1: "Unknown", u2: "not diagnosed", c1: "Known: diagnosis", c2: "(neural network)", ok: "Healthy", bad: "Bearing failure", sum: "p + (1 − p) = 100 %",
      g: "Legend", pc: "PC1 and PC2", pcd: "the vibration reduced to 2 values.", kn: "Known (blue)", knd: "already-seen situation: diagnosed.", un: "Unknown (orange)", und: "novelty: not diagnosed.", av: "Healthy / Failure", avd: "bearing state; p = probability of healthy." }
  };
  function dashExplain() {
    var W = DEX[lang] || DEX.ca, a = el("aside", "dash-ex");
    a.addEventListener("click", function (ev) { ev.stopPropagation(); });
    a.appendChild(el("h4", null, W.f));
    /* esquema de la classificació */
    var s = sv("svg", { viewBox: "0 0 330 322", "class": "dex-fig", role: "img" });
    var mk = sv("marker", { id: "dxa", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto" }, sv("defs", {}, s)); sv("path", { d: "M0 0L10 5L0 10z", fill: "#444" }, mk);
    function box(x, y, w, h, fill, stroke, lines) { var r = sv("rect", { x: x, y: y, width: w, height: h, rx: 6, fill: fill, stroke: stroke, "stroke-width": 1.4 }, s); lines.forEach(function (t, i) { sv("text", { x: x + w / 2, y: y + h / 2 + 4 + (i - (lines.length - 1) / 2) * 13, "class": "dex-b" + (i && lines.length > 1 ? " sm" : ""), "text-anchor": "middle" }, s, t); }); return r; }
    function arrow(x1, y1, x2, y2) { sv("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: "#444", "stroke-width": 1.3, "marker-end": "url(#dxa)" }, s); }
    box(20, 4, 200, 40, "#eef2fb", "#6b7fb3", [W.a1, W.a2]); arrow(120, 44, 120, 58);
    box(20, 58, 200, 28, "#eef2fb", "#6b7fb3", [W.b]); arrow(120, 86, 120, 100);
    sv("polygon", { points: "120,100 220,136 120,172 20,136", fill: "#fff7e6", stroke: "#d9962b", "stroke-width": 1.4 }, s);
    sv("text", { x: 120, y: 133, "class": "dex-b sm", "text-anchor": "middle" }, s, W.nd); sv("text", { x: 120, y: 147, "class": "dex-b", "text-anchor": "middle" }, s, W.q);
    arrow(220, 136, 238, 136); sv("text", { x: 229, y: 128, "class": "dex-b sm", "text-anchor": "middle" }, s, W.no);
    var bU = box(240, 112, 86, 48, "#ffe9d4", "#e2761b", [W.u1, W.u2]);
    arrow(120, 172, 120, 192); sv("text", { x: 134, y: 185, "class": "dex-b sm" }, s, W.yes);
    var bK = box(20, 192, 200, 36, "#dbe8ff", "#4a7fd4", [W.c1, W.c2]);
    sv("polyline", { points: "120,228 120,238 67,238", stroke: "#444", "stroke-width": 1.3, fill: "none" }, s); sv("polyline", { points: "120,238 172,238", stroke: "#444", "stroke-width": 1.3, fill: "none" }, s);
    arrow(67, 238, 67, 252); arrow(172, 238, 172, 252);
    var bOk = box(20, 252, 94, 40, "#dff3e3", "#2f9a4a", [W.ok, "p"]), bBad = box(125, 252, 94, 40, "#fbdcdf", "#d0303f", [W.bad, "1 − p"]);
    sv("text", { x: 120, y: 311, "class": "dex-b sm", "text-anchor": "middle" }, s, W.sum);
    /* bolla que representa una mesura en temps real recorrent l'esquema */
    var ball = sv("circle", { r: 6.5, cx: 120, cy: 10, fill: "#9b30e8", stroke: "#fff", "stroke-width": 1.6, opacity: 0 }, s), bt = 0, bto = 0;
    var litEl = null, litO = null;
    function unlit() { if (litEl) { litEl.setAttribute("fill", litO.f); litEl.setAttribute("stroke", litO.s); litEl.setAttribute("stroke-width", litO.w); litEl.style.filter = ""; litEl = null; } }
    function lit(r, f, c) { unlit(); litO = { f: r.getAttribute("fill"), s: r.getAttribute("stroke"), w: r.getAttribute("stroke-width") }; litEl = r; r.setAttribute("stroke", c); r.setAttribute("stroke-width", 2.2); r.style.filter = "drop-shadow(0 0 4px " + c + ") drop-shadow(0 0 8px " + c + ")"; }
    a.ballPause = function () { cancelAnimationFrame(bt); clearTimeout(bto); };
    a.ballStop = function () { cancelAnimationFrame(bt); clearTimeout(bto); ball.setAttribute("opacity", 0); unlit(); };
    a.ball = function (kind, ok, spd, done, mid) {
      a.ballStop();
      var pts = [[120, 10], [120, 72], [120, 136]];
      if (kind === "u") pts.push([240, 136]); else { pts.push([120, 192], [120, 228], [120, 238]); pts.push(ok ? [67, 238] : [172, 238]); pts.push(ok ? [67, 252] : [172, 252]); }
      ball.setAttribute("fill", "#9b30e8"); ball.setAttribute("opacity", 1); ball.setAttribute("cx", 120); ball.setAttribute("cy", 10);
      function go(i) {
        if (i >= pts.length - 1) { ball.setAttribute("opacity", 0); if (kind === "u") lit(bU, "#ffc58a", "#e2761b"); else if (ok) lit(bOk, "#a5e3b3", "#2f9a4a"); else lit(bBad, "#f7a9b0", "#d0303f"); bto = setTimeout(function () { if (done) done(); }, 260 / spd); return; }
        var A = pts[i], B = pts[i + 1], dur = Math.hypot(B[0] - A[0], B[1] - A[1]) / (230 * spd) * 1000, st = performance.now();
        (function f() {
          var k = Math.min(1, (performance.now() - st) / dur);
          ball.setAttribute("cx", A[0] + (B[0] - A[0]) * k); ball.setAttribute("cy", A[1] + (B[1] - A[1]) * k);
          if (k < 1) bt = requestAnimationFrame(f);
          else if (i + 1 === 3 && kind !== "u") { lit(bK, "", "#5794f2"); ball.setAttribute("opacity", 0); if (mid) mid(); bto = setTimeout(function () { ball.setAttribute("cx", 120); ball.setAttribute("cy", 228); ball.setAttribute("opacity", 1); go(i + 2); }, 450 / spd); }
          else if (i + 1 === 2) { bto = setTimeout(function () { go(i + 1); }, 260 / spd); }
          else go(i + 1);
        })();
      }
      go(0);
    };
    a.appendChild(s);
    a.appendChild(el("h4", null, W.g));
    var dl = el("dl", "dex-gl"); [["pc", "pcd", "pc"], ["kn", "knd", "kn"], ["un", "und", "un"], ["av", "avd", "av"]].forEach(function (k) { dl.appendChild(el("dt", "dex-" + k[2], W[k[0]])); dl.appendChild(el("dd", null, W[k[1]])); });
    a.appendChild(dl);
    return a;
  }
  $("page-left").addEventListener("click", function (e) {
    var im = e.target.closest ? e.target.closest(".cover-img") : null; if (!im || bookEl.classList.contains("shut")) return;
    closeZoom();
    var zp = order[idx], flow = zp && zp.imgFlow;
    if (zp && zp.imgSim) {                                         /* quadre de comandament simulat */
      zoomEl = el("div", "img-zoom dash-zoom"); var dex = dashExplain(); zoomEl.appendChild(dex); zoomEl.appendChild(dashBuild(dex)); zoomEl.addEventListener("click", closeZoom);
      zoomEl.appendChild(el("p", "rot-hint", U("rotHint")));
      var xd = el("button", "zoom-x", "×"); xd.type = "button"; xd.setAttribute("aria-label", "×"); zoomEl.appendChild(xd);
      bookDlg.appendChild(zoomEl); return;
    }
    zoomEl = el("div", "img-zoom"); var big = el("img"); big.src = im.src || ""; big.alt = "";
    if (flow) zoomEl.appendChild(el("p", "rot-hint", U("rotHint")));
    var gx = null;
    var gxFull = null;
    if (flow) {
      gx = buildGrafcet(false); gxFull = buildGrafcet(true);
      gxFull.wrap = el("div", "gx-fullwrap"); gxFull.wrap.appendChild(gxFull.svg);
      zoomEl.appendChild(gx.svg); zoomEl.appendChild(gxFull.wrap);
      [gx.svg, gxFull.wrap].forEach(function (n) { n.addEventListener("click", function (ev) { ev.stopPropagation(); }); });
      gxFull.wrap.style.display = "none"; big.hidden = true;
    }
    zoomEl.appendChild(big);
    zoomEl.addEventListener("click", closeZoom);
    var xb = el("button", "zoom-x", "×"); xb.type = "button"; xb.setAttribute("aria-label", "×"); zoomEl.appendChild(xb);
    if (flow) {
      var side = el("aside", "zoom-legend"), fl = flow, rows = [];
      /* mini semàfors: el dels vianants és el polsador */
      var scene = el("div", "gx-scene");
      function makeCar() {                                                         /* semàfor de cotxes */
        var n = el("div", "sem"), o = { node: n, b: {} };
        ["r", "a", "g"].forEach(function (c) { o.b[c] = el("span", "bulb " + c); n.appendChild(o.b[c]); }); n.appendChild(el("span", "sem-tag", "SD"));
        return o;
      }
      function makePed() {                                                         /* polsador de vianants, com els reals: placa, pantalla amb el vianant i botó gran */
        var n = el("button", "ped-box"), o = { node: n }; n.type = "button"; n.title = U("pressHint"); n.setAttribute("aria-label", U("pressHint"));
        n.appendChild(el("span", "pb-plate", U("plate")));
        o.screen = el("span", "pb-screen");
        var fig = sv("svg", { viewBox: "0 0 24 40", "class": "pb-fig" }, o.screen);
        sv("circle", { cx: 12, cy: 6, r: 4.5, fill: "currentColor" }, fig);
        sv("path", { d: "M6 14h12l2 13h-3.5l-.5 12h-3.5l-1-9-1 9H7l-.5-12H3z", fill: "currentColor" }, fig);
        n.appendChild(o.screen);
        var pb = el("span", "pb-btn"); pb.appendChild(el("span", "pb-dome")); n.appendChild(pb);
        n.appendChild(el("span", "pb-tag", U("pressShort")));
        return o;
      }
      var carL = makeCar(), pedL = makePed();
      scene.appendChild(carL.node); scene.appendChild(pedL.node);
      var sh = el("div", "gx-hint"); sh.appendChild(el("b", null, U("pressHint"))); sh.appendChild(el("span", null, U("fast"))); scene.appendChild(sh);
      side.appendChild(scene);
      var fullNote = el("div", "gx-hint gx-fullnote"); fullNote.appendChild(el("b", null, U("pressHint"))); fullNote.appendChild(el("span", null, U("fullHint"))); fullNote.style.display = "none"; side.appendChild(fullNote);
      var fullUI = function () {};
      side.appendChild(el("h4", null, U("sequence")));
      function lamp(kind, tag) { return el("span", "lg-tag " + (tag === "SD" ? "cars" : "ped") + " c-" + kind, tag); }
      var ttl = { g: U("lg_g"), a: U("lg_a"), r: U("lg_r"), f: U("lg_f") };
      var ol = el("ol", "flow");
      fl.steps.forEach(function (s, i) {
        var li = el("li", "fs"), row = el("div", "fs-row");
        row.appendChild(el("span", "fs-id", s.id));
        var a = lamp(s.cars, "SD"), b = lamp(s.ped, "SC"); a.title = ttl[s.cars]; b.title = ttl[s.ped];
        var lamps = el("span", "fs-lamps"); lamps.appendChild(a); lamps.appendChild(b); row.appendChild(lamps);
        row.appendChild(el("span", "fs-t", T(s.t)));
        li.appendChild(row); li.appendChild(el("div", "fs-after", "↓ " + s.after + (i === fl.steps.length - 1 ? " → 01" : "")));
        ol.appendChild(li); rows.push(li);
      });
      side.appendChild(ol);
      if (fl.aux) {
        side.appendChild(el("h4", null, U("aux")));
        var ax = el("ol", "flow aux");
        fl.aux.forEach(function (s) { var li = el("li", "fs"), row = el("div", "fs-row"); row.appendChild(el("span", "fs-id", s.id)); row.appendChild(el("span", "fs-t", T(s.t) + " · " + s.after)); li.appendChild(row); ax.appendChild(li); });
        side.appendChild(ax);
      }
      {                                                           /* botó: GRAFCET interactiu ↔ sistema complet (tots dos en SVG, traduïts) */
        var full = false, tg = el("button", "zoom-toggle", U("showFull")); tg.type = "button";
        tg.addEventListener("click", function (ev) {
          ev.stopPropagation(); full = !full; gx.svg.style.display = full ? "none" : ""; gxFull.wrap.style.display = full ? "" : "none"; scene.style.display = full ? "none" : ""; fullNote.style.display = full ? "" : "none"; fullUI(full);
          tg.textContent = full ? U("showGeneric") : U("showFull");
        });
        side.appendChild(tg);
      }
      side.addEventListener("click", function (ev) { ev.stopPropagation(); });
      zoomEl.appendChild(side);
      /* ---- animació: estats actius = quadres de color ---- */
      var K = 0.2, phase = 0, running = false, aux = 0;           /* 5× més ràpid que el temps real; la intermitència va a temps real */
      var PH = [{ on: ["01"], c: "g", p: "r" }, { on: ["1", "101"], c: "g", p: "r", d: 5 }, { on: ["2", "101"], c: "a", p: "r", d: 8 }, { on: ["3", "102"], c: "r", p: "g", d: 25 }, { on: ["4", "102"], c: "r", p: "f", d: 9 }];
      var COL = { "01": "c-01", "1": "c-g", "2": "c-a", "3": "c-g", "4": "c-g", "101": "c-r", "102": "c-r" };
      function paint() {
        var P = PH[phase];
        Object.keys(gx.boxes).forEach(function (id) { gx.boxes[id].setAttribute("class", "gx-s"); });
        P.on.forEach(function (id) { gx.boxes[id].setAttribute("class", "gx-s " + (id === "4" && aux !== 1 ? "c-gd" : COL[id])); });
        gx.boxes[aux === 0 ? "120" : "121"].setAttribute("class", "gx-s c-b");
        ["r", "a", "g"].forEach(function (k) { carL.b[k].classList.toggle("on", P.c === k); });
        var pg = P.p === "g" || (P.p === "f" && aux === 1);
        pedL.screen.className = "pb-screen" + (pg ? " g" : P.p === "r" ? " r" : "");
        rows.forEach(function (r, i) { r.classList.toggle("on", i === phase); });
        pedL.node.classList.toggle("running", running);
      }
      function later(f, ms) { zoomTimers.push(setTimeout(f, ms)); }
      function go(i) { phase = i; paint(); if (i < 4) later(function () { go(i + 1); }, PH[i + 1].d * K * 1000); else later(function () { phase = 0; running = false; paint(); }, PH[4].d * K * 1000); }
      function press() { if (running) return; running = true; go(1); }
      pedL.node.addEventListener("click", function (ev) { ev.stopPropagation(); press(); });
      /* ---- sistema complet (normes de l'informe): C1 → creuament 1; C2 → 1 i 2 alhora; C3 → 1, 2 i 3 alhora.
         Un creuament només arrenca si cap dels anteriors està en seqüència (E101/E102, E201/E202) ---- */
      var IDS = [{ s: ["01", "1", "2", "3", "4"], r: ["101", "102"], a: ["120", "121"] }, { s: ["02", "5", "6", "7", "8"], r: ["201", "202"], a: ["220", "221"] }, { s: ["03", "9", "10", "11", "12"], r: ["301", "302"], a: ["320", "321"] }];
      var fx = [0, 0, 0], fRun = [false, false, false], fWant = -1, fCar = [], fPed = [], fShown = false, crow = el("div", "gx-ctl-row");
      [145, 425, 705].forEach(function (cx, n) {
        var cell = el("div", "gx-ctl"); cell.style.left = (cx / 9) + "%";
        fCar[n] = makeCar(); fPed[n] = makePed(); fCar[n].node.querySelector(".sem-tag").textContent = "SD" + (n + 1);
        fPed[n].node.querySelector(".pb-tag").textContent = "C" + (n + 1);
        cell.appendChild(fCar[n].node); cell.appendChild(fPed[n].node); crow.appendChild(cell);
        fPed[n].node.addEventListener("click", function (ev) {
          ev.stopPropagation();
          for (var q = 0, all = true; q <= n; q++) if (!fRun[q]) all = false;
          if (all) return;                                         /* ja s'està atenent aquest botó */
          fWant = Math.max(fWant, n);                              /* el clic queda registrat: el botó Cn mou els creuaments 1..n alhora, i només quan cap no és en seqüència */
          fKick(); fPaint();
        });
      });
      gxFull.wrap.appendChild(crow);
      function fPaint() {
        IDS.forEach(function (d, n) {
          var ph = fx[n], P = PH[ph], B = gxFull.boxes;
          d.s.concat(d.r, d.a).forEach(function (id) { B[id].setAttribute("class", "gx-s"); });
          if (ph === 0) B[d.s[0]].setAttribute("class", "gx-s c-01");
          else {
            B[d.s[ph]].setAttribute("class", "gx-s " + (ph === 1 ? "c-g" : ph === 2 ? "c-a" : ph === 3 ? "c-g" : (aux === 1 ? "c-g" : "c-gd")));
            B[d.r[ph < 3 ? 0 : 1]].setAttribute("class", "gx-s c-r");
          }
          B[d.a[aux]].setAttribute("class", "gx-s c-b");
          ["r", "a", "g"].forEach(function (k) { fCar[n].b[k].classList.toggle("on", P.c === k); });
          var pg = P.p === "g" || (P.p === "f" && aux === 1);
          fPed[n].screen.className = "pb-screen" + (pg ? " g" : P.p === "r" ? " r" : "");
          fPed[n].node.classList.toggle("running", fRun[n] || fWant === n);
        });
        if (fShown) { var f0 = fRun.indexOf(true); rows.forEach(function (r, i) { r.classList.toggle("on", f0 >= 0 && i === fx[f0]); }); }
      }
      function fKick() {                                          /* si hi ha una petició (Cn) i cap creuament és en seqüència, arrenquen alhora els creuaments 1..n */
        if (fWant < 0 || fRun.some(Boolean)) return;
        var m = fWant; fWant = -1;
        for (var k = 0; k <= m; k++) { fRun[k] = true; fGo(k, 1); }
      }
      function fGo(n, i) { fx[n] = i; fPaint(); if (i < 4) later(function () { fGo(n, i + 1); }, PH[i + 1].d * K * 1000); else later(function () { fx[n] = 0; fRun[n] = false; fKick(); fPaint(); }, PH[4].d * K * 1000); }
      fullUI = function (f) { fShown = f; if (f) fPaint(); else paint(); };
      fPaint();
      (function flash() { later(function () { aux = 1 - aux; paint(); fPaint(); flash(); }, aux === 0 ? 800 : 500); })();
      paint();
    }
    bookDlg.appendChild(zoomEl);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && zoomEl) { e.preventDefault(); e.stopPropagation(); closeZoom(); } }, true);
  bookDlg.addEventListener("close", closeZoom);
  bookEl.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && bookEl.classList.contains("shut")) { openShut(); e.preventDefault(); } });
  $("book-prev").addEventListener("click", function () { turn(-1, true); });
  $("book-next").addEventListener("click", function () { turn(1, true); });
  $("book-close").addEventListener("click", tancaLlibre);
  bookDlg.addEventListener("cancel", function (e) { if (e.target !== bookDlg || tancant) return; e.preventDefault(); tancaLlibre(); });
  bookDlg.addEventListener("click", function (e) { if (e.target !== bookDlg || (!tancant && e.timeStamp - obertA.t < 800 && Math.abs(e.clientX - obertA.x) < 8 && Math.abs(e.clientY - obertA.y) < 8)) return;
    var torna = tancant, x = e.clientX, y = e.clientY; tancaLlibre();
    if (torna) setTimeout(function () { var n = !bookDlg.open && document.elementFromPoint(x, y), l = n && n.closest(".bk"); if (l) l.click(); }, 60);   /* clic a un altre llibre mentre el d’abans encara torna: s’obre directament */
  });
  bookDlg.addEventListener("keydown", function (e) {
    if (e.target.tagName === "VIDEO") return;
    if (e.key === "ArrowRight") { turn(1, true); e.preventDefault(); }
    if (e.key === "ArrowLeft") { turn(-1, true); e.preventDefault(); }
  });
  bookDlg.addEventListener("close", function () {   /* obert amb el teclat: el focus torna al llibre (la prestatgeria s’ha tornat a pintar i el navegador el perdia) */
    ribId = null; var id = order[idx] && order[idx].id; setTimeout(function () {
      if (!ambTeclat || bookDlg.open || (document.activeElement && document.activeElement !== document.body)) return;
      var t = [].filter.call(document.querySelectorAll(".bk, .card"), function (n) { return n.dataset.id === id && n.offsetWidth; })[0]; if (t) t.focus({ preventScroll: true });
    }, 60);
  });
  bookDlg.addEventListener("close", function () { document.querySelectorAll(".bk.pulled").forEach(function (x) { x.classList.remove("pulled"); }); bookEl.classList.remove("shut", "shut-in", "mir"); bookEl.style.marginBottom = ""; bookEl.style.top = ""; turning = false; document.querySelectorAll(".book-ghost").forEach(function (g) { g.parentNode && g.parentNode.removeChild(g); }); bookEl.querySelectorAll("video").forEach(function (v) { v.pause(); }); });

  /* ============ COMPETÈNCIES I IDIOMES ============ */
  var SKL = {
    ca: ["Bàsic", "Mitjà", "Mitjà-alt", "Avançat"],
    es: ["Básico", "Medio", "Medio-alto", "Avanzado"],
    en: ["Basic", "Intermediate", "Upper-intermediate", "Advanced"]
  };
  var SKG = {};   /* mòbil: quins grups de competències estan oberts */
  function fold(dd, shut) {   /* l'apartat es plega amb l'alçada: la ratlla de sota i els apartats següents llisquen, sense salts; les etiquetes no s'encongeixen, es retallen */
    var ul = dd.querySelector("ul"); if (!ul) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (dd._fold) { dd._fold.forEach(function (a) { a.cancel(); }); dd._fold = null; dd.style.overflow = ""; delete dd.dataset.folding; }
    if (reduce || !dd.animate) { dd.classList.toggle("shut", shut); return; }
    dd.classList.remove("shut"); var openH = dd.offsetHeight; dd.classList.add("shut"); var shutH = dd.offsetHeight; dd.classList.remove("shut");
    /* el marge que alinea «Projectes destacats» es calcula ABANS amb l'estat final i llisca alhora: recalculat al final, el botó es passava i tornava */
    var r6 = document.querySelector("#competencies .fus-r6");
    if (r6 && window.fusAlignNow) {
      var m0 = getComputedStyle(r6).marginTop, hold = document.body.style.minHeight, y = window.scrollY;
      r6.style.removeProperty("transition");
      document.body.style.minHeight = document.body.offsetHeight + "px";
      dd.classList.toggle("shut", shut); window.fusAlignNow(); var m1 = getComputedStyle(r6).marginTop; dd.classList.remove("shut");
      r6.style.setProperty("margin-top", m0, "important"); void r6.offsetHeight;
      document.body.style.minHeight = hold; if (Math.abs(window.scrollY - y) > .5) window.scrollTo({ top: y, left: 0, behavior: "instant" });
      r6.style.setProperty("transition", "margin-top .38s cubic-bezier(.45,.05,.2,1)", "important");
      r6.style.setProperty("margin-top", m1, "important");
    }
    dd.dataset.folding = "1";
    dd.style.overflow = "hidden";
    var o = { duration: 380, easing: "cubic-bezier(.45,.05,.2,1)", fill: "forwards" };
    var a = dd.animate([{ height: (shut ? openH : shutH) + "px", minHeight: "0", boxSizing: "border-box" }, { height: (shut ? shutH : openH) + "px", minHeight: "0", boxSizing: "border-box" }], o);
    var b = ul.animate([{ opacity: shut ? 1 : 0 }, { opacity: shut ? 0 : 1 }], o);
    dd._fold = [a, b]; dd.classList.toggle("folding", shut);
    a.onfinish = function () { dd.classList.toggle("shut", shut); dd.classList.remove("folding"); a.cancel(); b.cancel(); dd.style.overflow = ""; dd._fold = null; delete dd.dataset.folding; if (r6) r6.style.removeProperty("transition"); };
  }
  /* mòbil: els apartats de Competències es tanquen en sortir de la pestanya (el que hi ha triat es manté) */
  window.addEventListener("hashchange", function () {
    if (location.hash.slice(1) === "competencies" || !window.matchMedia("(max-width: 700px)").matches) return;
    [].forEach.call(document.querySelectorAll("#skills-list .skill-group"), function (d, i) { if (d._fold) { d._fold.forEach(function (x) { x.cancel(); }); d._fold = null; d.style.overflow = ""; delete d.dataset.folding; } SKG[i] = false; delete d.dataset.reopen; d.classList.remove("folding"); d.classList.add("shut"); var h = d.querySelector("h3"); if (h) h.setAttribute("aria-expanded", "false"); });
  });
  function renderSkills() {
    var box = clear($("skills-list"));
    D.skills.forEach(function (g, i) {
      var d = el("div", "skill-group" + (i === D.skills.length - 1 ? " tools-group" : ""));
      var h3 = el("h3", "sk-acc", T(g.group)); h3.appendChild(el("span", "sk-gn", "")); h3.tabIndex = 0; h3.setAttribute("role", "button");   /* mòbil: capçalera plegable */
      if (mobile && !SKG[i]) d.classList.add("shut"); h3.setAttribute("aria-expanded", String(!d.classList.contains("shut")));
      (function (dd, hh, ii) { function tg() { if (dd.classList.contains("sk-dead")) return; var s = !dd.classList.contains("shut"); fold(dd, s); SKG[ii] = !s; hh.setAttribute("aria-expanded", String(!s)); } hh.addEventListener("click", function () { if (window.matchMedia("(max-width: 700px)").matches) tg(); }); hh.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && window.matchMedia("(max-width: 700px)").matches) { e.preventDefault(); tg(); } }); })(d, h3, i);
      if (i === 0) { var how = el("p", "sk-how"); how.appendChild(sicon("tap")); how.appendChild(el("span", null, T(mobile ? { ca: "Toca una competència o un projecte", es: "Toca una competencia o un proyecto", en: "Tap a skill or a project to see how they connect" } : { ca: "Clica una competència o un projecte per veure com es relacionen", es: "Pulsa una competencia o un proyecto para ver cómo se relacionan", en: "Click a skill or a project to see how they connect" }))); d.appendChild(how); }   /* instruccions: com es navega per Competències */
      d.appendChild(h3);
      var ul = el("ul");
      g.items.forEach(function (it) {
        if (it.lvl) {
          var li = el("li", "sk-tool");
          var ic = el("span", "sk-ic", it.ic || it.n.charAt(0)); ic.style.background = it.c || "var(--accent)"; ic.setAttribute("aria-hidden", "true");
          li.appendChild(ic);
          li.appendChild(el("b", null, it.n));
          li.appendChild(el("span", "lv", SKL[lang][it.lvl - 2]));
          var m = el("div", "meter"); m.setAttribute("aria-hidden", "true");
          if (!/[?&]fus=0/.test(location.search)) { m.classList.add("m3"); var n3 = it.lvl <= 2 ? 1 : it.lvl <= 3 ? 2 : 3; for (var k3 = 1; k3 <= 3; k3++) m.appendChild(el("i", k3 <= n3 ? "on" : "")); } else
          for (var k = 1; k <= 5; k++) m.appendChild(el("i", k <= it.lvl ? "on" : ""));
          li.appendChild(m); skLink(li, it.n); ul.appendChild(li);
        } else { var li2 = el("li", null, T(it)); skLink(li2, typeof it === "object" ? (it.ca || "") : String(it)); ul.appendChild(li2); }
      });
      ul.addEventListener("click", function (e) {   /* mòbil: en triar una competència el grup es plega sol (abans de refer la llista, perquè no es noti el retard) */
        var li = e.target.closest && e.target.closest(".sk-link"); if (!li || li.getAttribute("aria-disabled") === "true" || !window.matchMedia("(max-width: 700px)").matches) return;
        setTimeout(function () { if (d.querySelector(".sk-link:not(.sk-off):not(.on)") || d.classList.contains("shut")) return; SKG[i] = false; h3.setAttribute("aria-expanded", "false"); fold(d, true); }, 320);   /* el grup es queda obert mentre encara s’hi pot triar alguna cosa més */
      }, true);
      d.appendChild(ul); box.appendChild(d);
    });
    var lb = clear($("lang-list"));
    D.languages.forEach(function (x) {
      var d = el("div", "lang-card");
      d.appendChild(el("span", "lvl", x.level >= 7 ? U("native") : CEFR[x.level - 1]));
      d.appendChild(el("b", null, T(x.name)));
      var bar = el("div", "bar"); bar.setAttribute("aria-hidden", "true");
      for (var i = 1; i <= 6; i++) bar.appendChild(el("i", i <= Math.min(x.level, 6) ? "on" : ""));
      d.appendChild(bar);
      var sc = el("div", "scale"); sc.setAttribute("aria-hidden", "true");
      CEFR.forEach(function (c) { sc.appendChild(el("span", null, c)); });
      d.appendChild(sc);
      lb.appendChild(d);
    });
  }

  /* ============ TEXTOS FIXOS ============ */
  function renderStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = U(n.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (n) { n.setAttribute("aria-label", U(n.getAttribute("data-i18n-aria"))); });
    press(langBox, lang); moveLangPill(!langFirst); langFirst = false;
  }
  /* fletxa per tornar a dalt: només a la llista de projectes quan hi ha més de 3 targetes */
  var topBtn = el("button", "to-top"); topBtn.type = "button"; topBtn.setAttribute("aria-label", "Tornar a dalt");
  topBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  topBtn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  document.body.appendChild(topBtn);
  function updateTop() {
    var homeTop = !$("inici").hidden && (window.innerWidth > 700 ? $("hero").getBoundingClientRect().bottom > window.innerHeight * 0.75 : window.scrollY < 30);
    /* el menú només és transparent mentre res de la portada li passa per sota: quan l'etiqueta de dalt el toca, recupera el fons i la línia */
    if (homeTop && $("hero-tag").getBoundingClientRect().top < $("topbar").getBoundingClientRect().bottom + 6) homeTop = false;
    document.body.classList.toggle("hero-top", homeTop);
    var inP = $("projectes").offsetParent !== null && viewMode === "list" && !$("projects").hidden, inC = $("competencies").offsetParent !== null;
    var cards = inP ? document.querySelectorAll("#projects .card").length : inC ? document.querySelectorAll("#competencies #sk-shelf .card").length : 0;
    var on = cards > 3 && window.scrollY > 200 && $("contact-foot").getBoundingClientRect().top > window.innerHeight - 10;   /* mateixa norma a Projectes i a Competències: més de 3 fitxes i ja s’ha baixat */
    topBtn.classList.toggle("on", on);
    var tl = lang === "en" ? "Back to top" : lang === "es" ? "Volver arriba" : "Tornar a dalt"; topBtn.setAttribute("aria-label", tl); topBtn.title = tl;
  }
  window.addEventListener("scroll", updateTop, { passive: true });
  window.addEventListener("resize", updateTop);
  window.addEventListener("hashchange", updateTop);
  var started = false;
  function renderCerts() {
    $("certs-label").textContent = T(D.certificatesTitle);
    $("certs-jump").textContent = T(D.certificatesTitle) + " ↓";
    $("certs-jump").onclick = function () { $("certs-label").scrollIntoView({ behavior: "smooth", block: "center" }); };
    var ul = clear($("certs-list"));
    D.certificates.forEach(function (c) {
      var li = el("li");
      li.appendChild(el("b", "", T(c.title)));
      li.appendChild(el("span", "by", " · " + T(c.by) + " · " + T(c.date)));
      ul.appendChild(li);
    });
  }
  function renderAll() {
    renderCerts();
    renderStatic(); buildTabs(); renderHome(); renderTrajectory();
    buildFilters(); renderProjects(); renderSkills(); renderSkShelf(); markSel();
    measure(); route(started);
    if (bookDlg.open) fillBook(order[idx]);
    started = true; updateTop();
  }
  if (hero === "b") { document.body.classList.add("intro"); setTimeout(function () { document.body.classList.remove("intro"); }, 2200); }
  renderAll();
  /* enllaç directe a un projecte: ?obre=<id> (p. ex. ?l=es&obre=iiot) obre el llibre a Projectes; en tancar-lo, el paràmetre marxa de l’adreça */
  (function () {
    var id = params.get("obre"), p = id && byId(id); if (!p || p.hidden) return;
    var u = new URL(location.href); u.hash = "projectes";
    try { history.replaceState(null, "", u); } catch (e) {}
    route();
    function obre() { setTimeout(function () { if (!bookDlg.open) openBook(id, true); }, 60); }
    if (document.readyState === "complete") obre(); else window.addEventListener("load", obre);
    bookDlg.addEventListener("close", function () { var v = new URL(location.href); v.searchParams.delete("obre"); try { history.replaceState(null, "", v); } catch (e) {} }, { once: true });
  })();
})();
/* maqueta (PROVA, només amb ?fus=1): Projectes i Competències comparteixen capçalera amb 2 pestanyes, com Experiència i Formació */
(function () {
  if (/[?&]fus=0/.test(location.search)) return;
  document.body.classList.add("fus");
  var root = document.documentElement, NAMES = { ca: ["Projectes", "Competències"], es: ["Proyectos", "Competencias"], en: ["Projects", "Skills"] };
  function build() {
    var L = NAMES[(root.lang || "ca").slice(0, 2)] || NAMES.ca;
    [["projectes", "04"], ["competencies", "05"]].forEach(function (s) {
      var head = document.querySelector("#" + s[0] + " .ct-head"); if (!head) return;
      head.classList.add("fus-head");
      head.innerHTML = "";
      [["projectes", "04", L[0]], ["competencies", "05", L[1]]].forEach(function (t) {
        var a = document.createElement("a"); a.className = "ct-tab fus-tab"; a.href = "#" + t[0]; a.dataset.t = t[0];
        var n = document.createElement("span"); n.className = "n"; n.textContent = t[1]; a.appendChild(n); a.appendChild(document.createTextNode(t[2]));
        a.setAttribute("aria-current", String(location.hash.slice(1) === t[0])); head.appendChild(a);
      });
    });
  }
  function mark() { var h = decodeURIComponent(location.hash.slice(1)); document.querySelectorAll(".fus-tab").forEach(function (a) { a.setAttribute("aria-current", String(a.dataset.t === h)); }); }
  build(); window.fusBuildTabs = build;
  window.addEventListener("hashchange", mark);
  new MutationObserver(function () { build(); mark(); }).observe(root, { attributes: true, attributeFilter: ["lang"] });
})();
/* maqueta (PROVA, només amb ?fus=1): subratllat lliscant a les dues parelles de pestanyes, capçalera fixa en canviar Projectes ⇄ Competències i entrada suau del contingut */
(function () {
  if (/[?&]fus=0/.test(location.search)) return;
  var last = null, clickInk = null, topAtClick = null, deep = false, reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function ink(head, animate) {
    var act = head.querySelector('.ct-tab[aria-current="true"]'); if (!act) return;
    var hr = head.getBoundingClientRect(), ar = act.getBoundingClientRect(); if (!hr.width) return;
    var t = { l: Math.round(ar.left - hr.left), w: Math.round(ar.width) };
    var el = head.querySelector(".ct-ink"); var isNew = !el;
    if (isNew) { el = document.createElement("span"); el.className = "ct-ink"; el.setAttribute("aria-hidden", "true"); head.appendChild(el); }
    if (!animate && el.style.left === t.l + "px" && el.style.width === t.w + "px") return;   /* un resize/refresc que arriba enmig d’un lliscament no l’ha de tallar (abans el subratllat saltava de cop) */
    var st0 = clickInk || last;
    if (animate && st0 && !reduce) {
      /* animació Web Animations en comptes de transició CSS: la transició no s’engegava si ja n’hi havia una en marxa o si l’estil s’havia tocat just abans (el subratllat saltava de cop) */
      el.getAnimations().forEach(function (a) { a.cancel(); });
      el.style.left = t.l + "px"; el.style.width = t.w + "px";
      el.animate([{ left: st0.l + "px", width: st0.w + "px" }, { left: t.l + "px", width: t.w + "px" }], { duration: 650, easing: "cubic-bezier(.45,.05,.2,1)" });
    } else { el.getAnimations().forEach(function (a) { a.cancel(); }); el.style.transition = "none"; el.style.left = t.l + "px"; el.style.width = t.w + "px"; void el.offsetWidth; el.style.transition = ""; }
    last = t;
  }
  function visHead() { var v = document.querySelector(".view:not([hidden]) .ct-head"); return v; }
  function update(animate) { var h = visHead(); if (h && h.querySelectorAll(".ct-tab").length > 1) ink(h, animate); }
  var fromIds = [], fromR = {}, fromT = {};
  function fusBookMove(rowsOnly) {   /* PROVA: files compartides llisquen; llibres que es queden lliscant, els que sobren cauen i els nous cauen a lloc */
    var EZ = "cubic-bezier(.45,0,.2,1)";
    (window.innerWidth <= 760 ? [] : [[".shelf-wrap", "wrap"]]).forEach(function (q) {
      var e = document.querySelector(q[0].split(",").map(function (x) { return ".view:not([hidden]) " + x; }).join(",")); if (!e || fromT[q[1]] === undefined) return;
      var dy = fromT[q[1]] - e.getBoundingClientRect().top; if (Math.abs(dy) > 1 && e.animate) e.animate([{ translate: "0 " + dy + "px" }, { translate: "0 0" }], { duration: 520, easing: EZ });
    });
    if (rowsOnly) return;
    var wrapEl = document.querySelector(".view:not([hidden]) .shelf-wrap"), wTop1 = wrapEl ? wrapEl.getBoundingClientRect().top : 0, wTop0 = fromT.wrap !== undefined ? fromT.wrap : wTop1;
    var bks = [].slice.call(document.querySelectorAll(".view:not([hidden]) .shelf .bk")), kept = {}, moved = [], entering = [], ghosts = [];
    var host = document.querySelector(".view:not([hidden]) .shelf");
    bks.forEach(function (b) {
      var o = fromR[b.dataset.id]; if (!o) { b.classList.add("enter"); entering.push(b); return; }
      kept[b.dataset.id] = 1; var r = b.getBoundingClientRect(), dx = o.r.left - r.left, dy = (o.r.top - wTop0) - (r.top - wTop1);
      if (Math.abs(dx) + Math.abs(dy) > 1) { b.style.transition = "none"; b.style.translate = dx + "px " + dy + "px"; moved.push(b); }
    });
    var gSX = window.scrollX, gSY = window.scrollY, gBase = [];   /* els llibres que cauen són fixed: si es fa scroll durant la caiguda, es tornen a col·locar perquè segueixin la pàgina */
    var gFollow = function () { var dx = window.scrollX - gSX, dy = window.scrollY - gSY; gBase.forEach(function (q) { if (q.g.parentNode) { q.g.style.left = (q.l - dx) + "px"; q.g.style.top = (q.t - dy) + "px"; } }); };
    if (host && host.offsetParent) Object.keys(fromR).forEach(function (id, n) {
      if (kept[id]) return; var o = fromR[id], g = o.el; ghosts.push(g); gBase.push({ g: g, l: o.r.left, t: o.r.top });
      g.classList.remove("enter", "put", "fall"); g.style.position = "fixed"; g.style.left = o.r.left + "px"; g.style.top = o.r.top + "px"; g.style.width = o.r.width + "px"; g.style.height = o.r.height + "px"; g.style.margin = "0"; g.style.zIndex = "40"; g.style.pointerEvents = "none"; g.style.transformOrigin = "50% 100%"; g.style.transition = "none";
      host.appendChild(g);
      var H = Math.max(260, (wrapEl ? wrapEl.getBoundingClientRect().bottom : o.r.bottom) - o.r.top + 220), rot = (Math.random() < .5 ? -1 : 1) * (14 + Math.random() * 16);
      var an = g.animate([
        { transform: "translateY(0) rotate(0deg)", opacity: 1, offset: 0, easing: "ease-out" },
        { transform: "translateY(-34px) rotate(" + (rot / 6) + "deg)", opacity: 1, offset: .13, easing: "cubic-bezier(.55,0,.9,.6)" },
        { transform: "translateY(" + H + "px) rotate(" + rot + "deg)", opacity: 1, offset: .86 },
        { transform: "translateY(" + (H + 50) + "px) rotate(" + rot + "deg)", opacity: 0, offset: 1 }
      ], { duration: 520, delay: Math.min(n * 25, 150), fill: "both" });
      an.onfinish = function () { if (g.parentNode) g.parentNode.removeChild(g); };
    });
    if (gBase.length) { window.addEventListener("scroll", gFollow, { passive: true }); setTimeout(function () { window.removeEventListener("scroll", gFollow); }, 1200); }
    var wait = ghosts.length ? 400 : 0;
    setTimeout(function () { moved.forEach(function (b) { b.style.transition = "translate .32s " + EZ; b.style.translate = "0px 0px"; }); }, wait + 20);
    setTimeout(function () { moved.forEach(function (b) { b.style.transition = ""; b.style.translate = ""; }); }, wait + 380);
    setTimeout(function () {
      entering.forEach(function (b, i) { b.style.animationDuration = ".25s"; b.style.animationDelay = Math.min(i * 25, 200) + "ms"; b.classList.remove("enter"); b.classList.add("put", "settle"); });
      setTimeout(function () { entering.forEach(function (b) { b.classList.remove("put", "settle"); b.style.animationDelay = ""; b.style.animationDuration = ""; }); }, 700);
    }, wait + (moved.length ? 380 : 20));   /* els nous cauen quan els veïns ja han acabat de fer-los lloc */
  }
  function fusWipeLine(dir) {   /* PROVA: línia fina que marca la vora de la cortina */
    var v = document.querySelector(".view:not([hidden])"); if (!v) return;
    var els = [].slice.call(v.children).filter(function (c) { return !c.classList.contains("ct-head") && !c.matches("#filters,#fus-crows,.fus-r9,.shelf-wrap,#sk-shelf,#sk-wrap") && c.offsetParent; });
    var f = document.getElementById("filters"); if (f && f.offsetParent) [].forEach.call(f.children, function (c) { if (!c.classList.contains("fbar")) els.push(c); });
    var sl = document.getElementById("skills-list"); if (sl && sl.offsetParent && v.contains(sl)) els.push(sl);
    if (!els.length) return;
    var top = Infinity, bot = -Infinity; els.forEach(function (e) { var r = e.getBoundingClientRect(); if (r.height) { top = Math.min(top, r.top); bot = Math.max(bot, r.bottom); } });
    if (!isFinite(top)) return;
    var vr = v.getBoundingClientRect(), w = vr.width, ln = document.createElement("div"); ln.className = "fus-wipeline"; ln.setAttribute("aria-hidden", "true");
    ln.style.cssText = "left:" + vr.left + "px;top:" + top + "px;height:" + (bot - top) + "px";
    document.body.appendChild(ln);
    var a = dir === "shrink" ? [w * 1.05, -80] : [-w * .05, w + 80];
    var an = ln.animate([{ transform: "translateX(" + a[0] + "px)", opacity: 1 }, { transform: "translateX(" + (a[0] + (a[1] - a[0]) * .8) + "px)", opacity: 1, offset: .8 }, { transform: "translateX(" + a[1] + "px)", opacity: 0 }], { duration: 600, easing: "cubic-bezier(.45,0,.2,1)" });
    an.onfinish = function () { if (ln.parentNode) ln.parentNode.removeChild(ln); };
  }
  /* clic a una pestanya de dins de la pàgina, o al menú de dalt (Projectes <-> Competències): mateixa transició */
  function fusPairLink(e) {
    var a = e.target.closest && e.target.closest(".fus-tab"); if (a) return a;
    var m = e.target.closest && e.target.closest("#tabs a"); if (!m || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return null;
    var cur = document.querySelector(".view:not([hidden])"), to = (m.getAttribute("href") || "").slice(1);
    if (cur && (cur.id === "projectes" || cur.id === "competencies") && (to === "projectes" || to === "competencies") && to !== cur.id && visHead()) return m;
    return null;
  }
  document.addEventListener("click", function (e) { var a = fusPairLink(e); if (a) { topAtClick = a.classList.contains("fus-tab") ? a.parentNode.getBoundingClientRect().top : visHead().getBoundingClientRect().top; fromIds = [].map.call(document.querySelectorAll(".view:not([hidden]) .shelf .bk, .view:not([hidden]) .card[data-id]"), function (b) { return b.dataset.id; }); fromT = {}; [[".fbar,.fus-r6", "r6"], [".fus-r9", "r9"], [".shelf-wrap", "wrap"]].forEach(function (q) { var e = document.querySelector(q[0].split(",").map(function (x) { return ".view:not([hidden]) " + x; }).join(",")); if (e && e.offsetParent) fromT[q[1]] = e.getBoundingClientRect().top; }); fromR = {}; [].forEach.call(document.querySelectorAll(".view:not([hidden]) .shelf .bk"), function (b) { if (!b.offsetParent) return; fromR[b.dataset.id] = { r: b.getBoundingClientRect(), el: b.cloneNode(true) }; }); } }, true);
  /* fantasma de la vista que se’n va: les lletres (filtres, competències) s’esvaeixen en comptes de desaparèixer de cop; la vista nova entra amb la cortina */
  var ghostSrc = null;
  function ghostCapture() {
    ghostSrc = null; if (reduce || window.innerWidth <= 760) return;   /* mòbil: sense cortina */
    var ov = document.querySelector(".view:not([hidden])"), oh = visHead(); if (!ov || !oh) return;
    var cl = ov.cloneNode(true), r = ov.getBoundingClientRect(), hr = oh.getBoundingClientRect();
    cl.removeAttribute("hidden"); cl.removeAttribute("data-fus-dir"); cl.classList.remove("fus-in");
    [].forEach.call(cl.querySelectorAll(".ct-head"), function (n) { n.style.visibility = "hidden"; });
    [].forEach.call(cl.querySelectorAll(".shelf-wrap, #projects, #sk-wrap, #legend, #sk-legend, #empty, .fus-r9, .fus-r6, .fbar, .sk-active, #sk-active"), function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
    ghostSrc = { el: cl, left: r.left + window.scrollX, dy: r.top - hr.top, w: r.width };
  }
  function ghostShow() {
    var g = ghostSrc; ghostSrc = null; if (!g) return; var nh = visHead(); if (!nh) return;
    var el = g.el; el.setAttribute("aria-hidden", "true");   /* es manté l’id: els estils depenen de #competencies / #projectes (sense, sortien els números dels botons) */
    el.style.cssText = "position:absolute;margin:0;pointer-events:none;z-index:6;animation:none;left:" + g.left + "px;top:" + (nh.getBoundingClientRect().top + window.scrollY + g.dy) + "px;width:" + g.w + "px;background:transparent";
    document.body.appendChild(el);
    var toC = location.hash.slice(1) === "competencies";   /* la vista vella s’esborra amb la mateixa cortina que descobreix la nova: mateixa vora, mateix ritme que el subratllat */
    var an = el.animate([{ clipPath: "inset(-80px 0 -80px 0)" }, { clipPath: toC ? "inset(-80px 0 -80px 100%)" : "inset(-80px 100% -80px 0)" }], { duration: 650, easing: "cubic-bezier(.45,.05,.2,1)", fill: "forwards" });
    an.onfinish = function () { if (el.parentNode) el.parentNode.removeChild(el); };
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 1300);
  }
  document.addEventListener("click", function (e) { if (fusPairLink(e)) { deep = window.scrollY > window.innerHeight * .5;   /* lluny de dalt: la secció nova comença per dalt i res no vola des de fora de pantalla */
    var oh = visHead(), oi = oh && oh.querySelector(".ct-ink"); clickInk = oi ? { l: parseFloat(getComputedStyle(oi).left) || 0, w: parseFloat(getComputedStyle(oi).width) || 0 } : null; ghostCapture(); cardFrom = cardCapture(); } }, true);
  /* Llista, Projectes ⇄ Competències: com el «Morph» del PowerPoint. Cada fitxa que és a les dues vistes manté la vora de dalt i passa de l’alçada antiga a la nova, sense esvair-se; dura com la cortina (650 ms) */
  var cardFrom = null;
  /* morph de les targetes de la llista, com el de PowerPoint: les que hi són a totes dues bandes es mouen i canvien de mida, les que marxen s’esvaeixen i les noves apareixen */
  function ghostOf(c) {   /* còpia d’una targeta que marxa, dins d’una còpia buida dels seus contenidors perquè conservi l’estil */
    var g = c.cloneNode(true), top = g, p = c.parentNode;
    g.removeAttribute("data-id");
    while (p && p !== document.body) { var w = p.cloneNode(false); w.style.setProperty("display", "contents", "important"); w.setAttribute("aria-hidden", "true"); w.appendChild(top); top = w; p = p.parentNode; }
    return { card: g, root: top };
  }
  function cardCapture(v) {
    var map = {};
    [].forEach.call((v || document.querySelector(".view:not([hidden])")).querySelectorAll(".card[data-id]"), function (c) {
      if (!c.offsetParent) return;
      var r = c.getBoundingClientRect(), cs = getComputedStyle(c);
      map[c.dataset.id] = { l: r.left, t: r.top, w: r.width, h: r.height, pt: cs.paddingTop, op: cs.opacity, ghost: r.bottom > 0 && r.top < window.innerHeight ? ghostOf(c) : null };
    });
    return map;
  }
  window.fusCardCapture = cardCapture;
  function cardMorph(v, snap) {
    var from = snap || cardFrom; if (!snap) cardFrom = null; if (!from) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; if (reduce || !document.body.animate) return;
    var here = {}, fresh = [];
    [].forEach.call(v.querySelectorAll(".card[data-id]"), function (c) { if (!c.offsetParent) return; here[c.dataset.id] = 1; c.style.animation = "none"; if (!from[c.dataset.id]) fresh.push(c); });
    Object.keys(from).forEach(function (id) {
      var o = from[id]; if (here[id] || !o.ghost) return;
      var g = o.ghost.card, st = g.style; document.body.appendChild(o.ghost.root);
      [["position", "absolute"], ["left", (o.l + window.scrollX) + "px"], ["top", (o.t + window.scrollY) + "px"], ["width", o.w + "px"], ["height", o.h + "px"], ["margin", "0"], ["box-sizing", "border-box"], ["min-height", "0"], ["align-content", "start"], ["pointer-events", "none"], ["z-index", "5"], ["animation", "none"]].forEach(function (p) { st.setProperty(p[0], p[1], "important"); });
      g.animate([{ opacity: o.op, scale: 1 }, { opacity: 0, scale: .94 }], { duration: 380, easing: "ease-out", fill: "forwards" });
      setTimeout(function () { o.ghost.root.remove(); }, 400);
    });
    fresh.forEach(function (c) { c.animate([{ opacity: 0, scale: .94 }, { opacity: getComputedStyle(c).opacity, scale: 1 }], { duration: 400, delay: 250, easing: "ease-out", fill: "backwards" }); });
    var list = [].map.call(v.querySelectorAll(".card[data-id]"), function (c) { var o = from[c.dataset.id]; return o && c.offsetParent && c.animate ? { c: c, o: o, r: c.getBoundingClientRect(), pt: getComputedStyle(c).paddingTop, gr: getComputedStyle(c).gridTemplateRows,
      kids: [].map.call(c.children, function (ch) { return { ch: ch, b: ch.offsetHeight ? ch.getBoundingClientRect().bottom - c.getBoundingClientRect().top : 0 }; }) } : null; }).filter(Boolean);   /* primer es mesuren totes, després s’animen */
    list.forEach(function (m) {
      var c = m.c, dx = m.o.l - m.r.left, k = { boxSizing: "border-box", minHeight: "0" };   /* la targeta no es retalla: es perdien la vora de baix i les cartes apilades d’equip */
      c.style.alignContent = "start"; c.style.gridTemplateRows = m.gr;   /* files fixes: amb la targeta encara petita, la graella les encongia i el text se sobreposava */
         /* el contingut es queda a dalt: la graella repartia l’alçada sobrant i el títol baixava */
      var an = c.animate([Object.assign({ height: m.o.h + "px", paddingTop: m.o.pt, width: m.o.w + "px", translate: dx + "px 0" }, k), Object.assign({ height: m.r.height + "px", paddingTop: m.pt, width: m.r.width + "px", translate: "0 0" }, k)], { duration: 650, easing: "cubic-bezier(.45,.05,.2,1)" });
      m.kids.forEach(function (q) { q.ch.style.flexShrink = "0"; });   /* si no, amb la targeta petita el títol s’aixafava i la descripció hi quedava a sobre */
      an.onfinish = an.oncancel = function () { c.style.alignContent = ""; c.style.gridTemplateRows = ""; m.kids.forEach(function (q) { q.ch.style.flexShrink = ""; }); };
      var grow = m.r.height - m.o.h;   /* quan creix, només el text que encara no hi cap es va descobrint */
      if (grow > 1) m.kids.forEach(function (q) {
        var cut = q.b + (parseFloat(getComputedStyle(c).paddingBottom) || 12) - m.o.h;   /* el text es destapa sense trepitjar el marge de baix de la fitxa */
        if (cut <= 0 || !q.b) return;
        var f = [{ clipPath: "inset(0 0 " + cut + "px 0)", offset: 0 }]; if (cut < grow) f.push({ clipPath: "inset(0 0 0px 0)", offset: cut / grow });
        f.push({ clipPath: "inset(0 0 " + Math.max(0, cut - grow) + "px 0)", offset: 1 });
        q.ch.animate(f, { duration: 650, easing: "cubic-bezier(.45,.05,.2,1)" });
      });
    });
    var dys = list.map(function (m) { return m.o.t - m.c.getBoundingClientRect().top; });   /* amb les alçades ja al fotograma inicial: quant falta per sortir d’on era */
    list.forEach(function (m, n) { if (Math.abs(dys[n]) > 1 && Math.abs(dys[n]) < window.innerHeight * 2) m.c.animate([{ transform: "translateY(" + dys[n] + "px)" }, { transform: "translateY(0)" }], { duration: 650, easing: "cubic-bezier(.45,.05,.2,1)" }); });
  }
  window.fusCardMorph = cardMorph;
  function fusSyncWipe(dir, from) {   /* PROVA: la vora de la cortina segueix el subratllat (mateix progrés), no una animació a part */
    if (window.innerWidth <= 760) return; var head = visHead(); if (!head) return; var ink = head.querySelector(".ct-ink"); var v = head.closest(".view"); if (!ink || !v) return;
    var act = head.querySelector('.ct-tab[aria-current="true"]'); var hr = head.getBoundingClientRect(), ar = act.getBoundingClientRect();
    var to = Math.round(ar.left - hr.left), t0 = performance.now();
    var els = [].slice.call(v.querySelectorAll("#pf-panel, .note, .fus-desc, #skill-strip, #filters > :not(.fbar), #fus-crows > :not(.fus-r9):not(.fus-r6), #skills-list"));
    if (!els.length || to === from.l) return;
    els.forEach(function (e) { e.style.animation = "none"; });
    var lines = [].slice.call(v.querySelectorAll("#filters > .fbar, #fus-crows > .fus-r6"));
    function clip(p) { lines.forEach(function (e) {
      var w = e.getBoundingClientRect().width, d = Math.round(w * (1 - Math.max(0, Math.min(1, p))));
      if (p >= 1) e.style.removeProperty("--wp"); else e.style.setProperty("--wp", dir === "shrink" ? "inset(-4px " + d + "px -4px 0)" : "inset(-4px 0 -4px " + d + "px)");
    }); els.forEach(function (e) {
      var w = e.getBoundingClientRect().width, r = Math.max(0, Math.min(1, p)) * 1.0, d = Math.round(w * (1 - r));
      e.style.clipPath = p >= 1 ? "" : (dir === "shrink" ? "inset(-80px " + d + "px -80px -80px)" : "inset(-80px -80px -80px " + d + "px)");
    }); }
    clip(0);
    (function tick() {
      var cur = parseFloat(getComputedStyle(ink).left); if (isNaN(cur)) cur = from.l; var p = (cur - from.l) / (to - from.l);   /* 0 és una posició vàlida (Projectes): amb «||» els filtres quedaven tapats */
      if (performance.now() - t0 > 1500 || Math.abs(cur - to) < 0.5) { els.forEach(function (e) { e.style.clipPath = ""; e.style.animation = "none"; }); lines.forEach(function (e) { e.style.removeProperty("--wp"); }); return; }   /* animation:none (no ""): si es treu, l’entrada fusIn es torna a engegar des d’opacitat 0 i el text es veia desaparèixer i tornar */
      clip(p); requestAnimationFrame(tick);
    })();
  }
  /* si es fa scroll a mig camí, les fitxes a mig estirar es veien estranyes: la transició salta al final */
  var skipOff = null;
  function skipOnScroll() {
    if (skipOff) skipOff();
    var ev = ["wheel", "touchmove", "keydown"], y0 = null, tm = [];
    function end() { off(); document.getAnimations().forEach(function (a) { if (a.effect && a.effect.getTiming().iterations !== Infinity) { try { a.finish(); } catch (er) {} } }); }
    function onScroll() { if (y0 !== null && Math.abs(window.scrollY - y0) > 24) end(); }
    function off() { ev.forEach(function (e) { window.removeEventListener(e, end, true); }); window.removeEventListener("scroll", onScroll); tm.forEach(clearTimeout); skipOff = null; }
    ev.forEach(function (e) { window.addEventListener(e, end, { capture: true, passive: true }); });
    window.addEventListener("scroll", onScroll, { passive: true });
    tm = [setTimeout(function () { y0 = window.scrollY; }, 90), setTimeout(off, 900)]; skipOff = off;
  }
  var prevHash = location.hash.slice(1);
  window.addEventListener("hashchange", function () {
    var h = location.hash.slice(1), pair = h === "projectes" || h === "competencies", wasPair = prevHash === "projectes" || prevHash === "competencies"; prevHash = h;
    if (pair && topAtClick !== null) {   /* la capçalera es queda on era: la nova secció es col·loca perquè el seu títol quedi a la mateixa alçada */
      var nh = visHead(); if (nh && deep) window.scrollTo({ top: 0, left: 0, behavior: "instant" }); else if (nh) { var want = nh.getBoundingClientRect().top + window.scrollY - topAtClick; window.scrollTo({ top: Math.max(0, Math.round(want)), left: 0, behavior: "instant" });
        var keep = topAtClick, nt = 0, stopRe = false, ev = ["wheel", "touchstart", "keydown", "mousedown"], stopFn = function () { stopRe = true; ev.forEach(function (e) { window.removeEventListener(e, stopFn, true); }); };   /* si la persona fa scroll durant la transició, la recol·locació automàtica s'atura (abans la tornava enrere i anava a batzegades) */
        ev.forEach(function (e) { window.addEventListener(e, stopFn, { capture: true, passive: true }); });
        (function realign() { if (stopRe) return; var hd = visHead(); if (!hd) return; var d = hd.getBoundingClientRect().top - keep; if (Math.abs(d) > .5) window.scrollBy({ top: d, left: 0, behavior: "instant" }); if (++nt < 12) setTimeout(realign, 50); else stopFn(); })(); }
      ghostShow();
      [].forEach.call(document.querySelectorAll(".view[data-fus-list]"), function (x) { delete x.dataset.fusList; });
      var v = document.querySelector(".view:not([hidden])"); if (v && !reduce) { v.classList.remove("fus-in"); void v.offsetWidth; }
      if (v && !reduce) { v.dataset.fusDir = h === "competencies" ? "shrink" : "grow"; var c0 = v.querySelector(".card[data-id]"); if ((c0 && c0.offsetParent) || v.querySelector("#empty:not([hidden]), #sk-wrap.list-empty")) v.dataset.fusList = "1"; if (v.dataset.fusList && !deep) cardMorph(v); setTimeout(function () { delete v.dataset.fusDir; }, 1200)   /* fusList es queda fins al canvi següent: si es treu ara, l esvaïment de la vista tornaria a començar */; }
      if (false) { var cards = [].slice.call(document.querySelectorAll(".view:not([hidden]) .card[data-id]")).filter(function (c) { return fromIds.indexOf(c.dataset.id) < 0; }); cards.forEach(function (c, i) { c.style.animation = "fusCard .5s cubic-bezier(.3,.9,.4,1) " + (280 + i * 90) + "ms both"; }); setTimeout(function () { cards.forEach(function (c) { c.style.animation = ""; }); }, 1000 + cards.length * 90); }
      if (deep) cardFrom = null;
      if (!reduce && !deep) { if (h === "projectes" && window.fusRenderShelf && Object.keys(fromR).length) { fusBookMove(true); window.fusRenderShelf({ r: fromR, wTop: fromT.wrap !== undefined ? fromT.wrap : 0 }); } else fusBookMove(); }
    }
    topAtClick = null;
    var prevInk = clickInk || last;
    update(true); clickInk = null;
    if (pair && wasPair && prevInk && !reduce) { fusSyncWipe(h === "competencies" ? "shrink" : "grow", prevInk); skipOnScroll(); }
  });
  window.addEventListener("resize", function () { update(false); });
  new MutationObserver(function () { setTimeout(function () { update(false); }, 60); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  setTimeout(function () { update(false); }, 80); setTimeout(function () { update(false); }, 700);
})();


/* maqueta: els botons no canvien de mida en canviar d'idioma (ordinador): s'agafa l'amplada més gran dels tres idiomes */
(function () {
  var SEL = ".view .chips .chip, .ct-head .ct-tab, .fav-chip, .seg button, #skills-list .sk-link", W = {}, primed = false, ready = false;
  function wide() { return window.innerWidth > 760; }
  function keyed(fn, noShow) {
    var views = [].slice.call(document.querySelectorAll(".view")), hid = views.map(function (v) { return v.hidden; });
    if (!noShow) views.forEach(function (v) { v.hidden = false; });
    var seen = {};
    [].forEach.call(document.querySelectorAll(SEL), function (e) { var v = e.closest(".view"), g = (v && !(e.closest(".seg") && document.body.classList.contains("fus")) ? v.id : "x") + ":" + (e.closest(".ct-head") ? "t" : e.closest(".seg") ? "s" : e.classList.contains("fav-chip") ? "f" : "c" + (e.parentNode.parentNode.id || e.parentNode.id || "")); if (g === "x:s" && e.closest(".seg")) { fn(e, "x:s" + [].indexOf.call(e.parentNode.children, e)); return; } seen[g] = (seen[g] || 0) + 1; fn(e, g + seen[g]); });
    if (!noShow) views.forEach(function (v, i) { v.hidden = hid[i]; });
  }
  function measure() { keyed(function (e, k) { var s = e.style.minWidth; e.style.minWidth = ""; var w = Math.ceil(e.getBoundingClientRect().width); e.style.minWidth = s; if (w > (W[k] || 0)) W[k] = w; }); }
  function apply() { if (!wide()) { [].forEach.call(document.querySelectorAll(SEL), function (e) { e.style.minWidth = ""; }); return; } var ch = false; keyed(function (e, k) { var v = W[k] ? W[k] + "px" : ""; if (e.style.minWidth !== v) { e.style.minWidth = v; if (e.classList.contains("ct-tab")) ch = true; } }, true); if (ch) window.dispatchEvent(new Event("resize")); }
  function prime() {
    if (primed || !wide()) return; primed = true;
    var btns = {}; [].forEach.call(document.querySelectorAll('[aria-label="Idioma / Language"] button'), function (b) { btns[b.getAttribute("aria-label")] = b; });
    var cur = document.documentElement.lang.slice(0, 2), names = { ca: "Català", es: "Castellano", en: "English" };
    var todo = ["ca", "es", "en"].filter(function (l) { return l !== cur; }), y0 = window.scrollY;
    /* sense pampallugues: es mesura de manera síncrona, abans del primer pintat (no hi ha tipografies externes) */
    window.__priming = true;
    keyed(function (e) { e.style.minWidth = ""; }); measure();
    todo.forEach(function (l) { if (btns[names[l]]) btns[names[l]].click(); if (window.fusBuildTabs) window.fusBuildTabs(); keyed(function (e) { e.style.minWidth = ""; }); measure(); });
    if (todo.length && btns[names[cur]]) btns[names[cur]].click(); if (window.fusBuildTabs) window.fusBuildTabs();
    window.__priming = false; ready = true; apply();
  }
  var T = 0; function later() { clearTimeout(T); T = setTimeout(apply, 40); }
  prime();
  window.addEventListener("hashchange", later); window.addEventListener("resize", function () { if (!wide()) later(); else if (!primed) { clearTimeout(T); T = setTimeout(function () { if (!primed && wide() && !document.querySelector("dialog[open]")) prime(); }, 150); } });   /* carregada estreta i després eixamplada: les amplades es mesuren llavors */
  new MutationObserver(function () { if (ready) apply(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });   /* sense retard: abans de pintar, perquè res no es mogui */
  var m = document.querySelector("main"); if (m) new MutationObserver(function () { if (ready) apply(); }).observe(m, { childList: true, subtree: true });
})();

/* maqueta: la prestatgeria queda a la mateixa alçada a Projectes i a Competències (s'afegeix marge a la que queda més amunt) */
(function () {
  var viewsP = function () { return document.getElementById("projectes"); }, viewsC = function () { return document.getElementById("competencies"); };
  var mo, raf = 0, busy = false;
  var lastSig = "";
  function sigOf(v) { var h = "", ch = v.children; for (var i = 0; i < ch.length; i++) { var c = ch[i]; if (c.matches(".shelf-wrap,#sk-wrap,#projects,#sk-shelf,#empty,.preview,.legend,#sk-legend")) continue; h += hashOf(c.outerHTML) + ","; } return h; }   /* signatura del que hi ha SOBRE la prestatgeria: el seu contingut no canvia on queden les files */
  function hashOf(t) { var h = 5381, n = t.length; for (var i = 0; i < n; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return h + ":" + n; }
  function pick(v, ids) { for (var i = 0; i < ids.length; i++) { var e = document.getElementById(ids[i]); if (e && v.contains(e) && !e.hidden) return e; } return null; }
  /* es mesura SENSE amagar mai la vista visible: amagar-la i tornar-la a mostrar reiniciava la seva animació d'entrada (fadein) = pampallugues. La vista visible, si cal, només es treu del flux (position:absolute) */
  function topOf(v, e, o) {
    if (!v.hidden) return e.getBoundingClientRect().top + window.scrollY;
    var y = window.scrollY, st = null;
    if (!o.hidden) { st = o.style.cssText; var w = o.getBoundingClientRect().width; o.style.position = "absolute"; o.style.width = w + "px"; o.style.visibility = "hidden"; }
    v.hidden = false; var rc = e.getBoundingClientRect().top, r = rc + window.scrollY; v.hidden = true;   /* el scroll es llegeix DESPRÉS de calcular la disposició: si el navegador l ha escurçat, la suma continua sent coherent (abans, amb scroll, sortien ±62 px i la prestatgeria feia salts) */
    if (st !== null) o.style.cssText = st;
    if (window.scrollY !== y) window.scrollTo({ top: y, left: 0, behavior: "instant" });
    return r;
  }
  function align() {
    raf = 0; var P = viewsP(), C = viewsC(); if (!P || !C) return;
    var vis0 = document.querySelector(".view:not([hidden])"); if (!vis0 || (vis0.id !== "projectes" && vis0.id !== "competencies")) return;   /* a Inici/Experiència/Formació no cal alinear res: mesurar mostrant les altres vistes feia trabar la transició */
    if (document.querySelector(".view[data-fus-dir], .morph-layer, .skill-group[data-folding]")) { clearTimeout(tt); tt = setTimeout(later, 400); return; }   /* ni durant la transició de pestanyes ni durant la de prestatgeria/llista: mesurar i fer scrollTo feia anar a batzegades i lluitava amb el scroll de l usuari */   /* durant la transició Projectes ⇄ Competències no es mesura res: feia anar les animacions a batzegades */
    var sig = sigOf(P) + "|" + sigOf(C) + "|" + window.innerWidth + "|" + document.documentElement.lang;
    if (sig === lastSig) return;   /* res no ha canviat des de l última alineació: no cal tornar a mesurar (costava ~100 ms a cada canvi de pestanya) */
    busy = true;
    var wide = window.innerWidth > 760;
    /* mentre es mesura es treuen marges i s’amaga la vista un instant: sense reservar l’alçada, qui és a baix de tot pujava de cop */
    var at0 = window.scrollY, hold = document.body.style.minHeight; document.body.style.minHeight = document.body.offsetHeight + "px";
    var pairs = [[P.querySelector(".fbar"), C.querySelector(".fus-r6")], [document.getElementById("fus-r9"), C.querySelector("#fus-crows .fus-r9")], [pick(P, ["shelf-wrap", "projects"]), pick(C, ["sk-wrap"])]];   /* primer la línia de sobre de "Projectes destacats", després la prestatgeria */
    pairs.forEach(function (pr) { pr.forEach(function (e) { if (e) { e.style.setProperty("transition", "none", "important"); void e.offsetHeight; e.style.removeProperty("margin-top"); } }); });   /* sense transició mentre es mesura: Safari encara animava el marge i tot quedava 5 px més amunt */
    pairs.forEach(function (els, n) {
    var both = els[0] && els[1] && getComputedStyle(els[0]).display !== "none" && getComputedStyle(els[1]).display !== "none";
    if (both && (wide || n === 0)) {   /* al mòbil només el botó «destacats»; els altres marges només a l’ordinador: al mòbil aquests marges arribaven tard i el botó quedava penjat i després saltava */
      /* es mesura amb cada vista oberta un instant; els marges negatius es combinen amb els de l'element anterior, per això s'itera fins que la diferència és 0 */
      var tgt = null, sg = 1;
      for (var k = 0; k < 6; k++) {
        var a = topOf(P, els[0], C), b = topOf(C, els[1], P), d = a - b;
        if (Math.abs(d) < .3) break;
        if (!tgt && !wide && Math.abs(d) > 90) break;   /* mòbil: si la diferència és gran (filtres triats) no s’iguala, que quedava un forat en blanc */
        if (!tgt) { tgt = d > 0 ? els[1] : els[0]; sg = d > 0 ? 1 : -1; }
        var mt = parseFloat(getComputedStyle(tgt).marginTop) || 0;
        tgt.style.setProperty("margin-top", Math.max(-6, mt + sg * d) + "px", "important");   /* mai un marge molt negatiu: la llista s’enfilava sobre els botons */
      }
    }
    });
    pairs.forEach(function (pr) { pr.forEach(function (e) { if (e) { void e.offsetHeight; e.style.removeProperty("transition"); if (!e.getAttribute("style")) e.removeAttribute("style"); } }); });
    document.body.style.minHeight = hold;
    if (Math.abs(window.scrollY - at0) > .5) window.scrollTo({ top: at0, left: 0, behavior: "instant" });
    if (mo) mo.takeRecords();
    lastSig = sigOf(P) + "|" + sigOf(C) + "|" + window.innerWidth + "|" + document.documentElement.lang;
    busy = false;
  }
  var tt = 0; function later() { if (busy) return; if (!raf) raf = requestAnimationFrame(align); clearTimeout(tt); tt = setTimeout(function () { busy = false; align(); setTimeout(align, 700); }, 250); }
  window.fusAlignNow = function () { if (raf) { cancelAnimationFrame(raf); raf = 0; } clearTimeout(tt); align(); };   /* alineació síncrona: la transició Prestatgeria ⇄ Llista la crida abans de mesurar, perquè el disseny no es mogui a mig camí */
  align();   /* ja al primer pintat: abans la prestatgeria feia un salt de ~6 px a mig segon de carregar */
  document.documentElement.classList.remove("pre");   /* ja és al lloc definitiu: es mostra la pàgina */
  window.addEventListener("load", function () { lastSig = ""; setTimeout(later, 400); });
  window.addEventListener("resize", later); window.addEventListener("hashchange", later);
  var m = document.querySelector("main");
  if (m) { mo = new MutationObserver(function () { if (!busy) later(); }); mo.observe(m, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "class"] }); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { lastSig = ""; later(); });
})();

/* mòbil: botons que obren el menú de seccions i el d'idioma (a l'ordinador no es veuen) */
(function () {
  var bar = document.getElementById("topbar"), inner = bar && bar.querySelector(".tb-inner"); if (!inner) return;
  function make(id, ctrl, cls) {
    var b = document.createElement("button"); b.type = "button"; b.id = id; b.setAttribute("aria-controls", ctrl); b.setAttribute("aria-expanded", "false"); inner.appendChild(b);
    b.addEventListener("click", function () { var open = !bar.classList.contains(cls); shut(); if (open) { bar.classList.add(cls); b.setAttribute("aria-expanded", "true"); } });
    return b;
  }
  var lt = make("lang-tg", "lang", "lang-open"), nt = make("nav-tg", "tabs", "nav-open"); nt.appendChild(document.createElement("i"));
  function shut() { bar.classList.remove("nav-open", "lang-open"); lt.setAttribute("aria-expanded", "false"); nt.setAttribute("aria-expanded", "false"); }
  function label() { var l = document.documentElement.lang.slice(0, 2); lt.textContent = l.toUpperCase() + " ▾"; lt.setAttribute("aria-label", "Idioma / Language: " + l.toUpperCase()); nt.setAttribute("aria-label", l === "en" ? "Menu" : l === "es" ? "Menú" : "Menú"); }
  label(); new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("#tabs a, #lang button")) shut(); else if (!bar.contains(e.target)) shut(); });
  document.addEventListener("pointerdown", function (e) { if (!bar.contains(e.target)) shut(); });   /* Safari (iPhone) no envia «click» quan es toca una zona buida */
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") shut(); });
  window.addEventListener("hashchange", shut); window.addEventListener("scroll", shut, { passive: true });
})();

/* Prestatgeria / Llista: el fons lila llisca d'una opció a l'altra, com al botó d'idioma. Els botons es tornen a crear en canviar de vista, per això es fa només durant el canvi */
(function () {
  var SEL = "#view-mode, .seg.sk-vm", from = null, stop = null;
  function pick(e) { var b = e.target.closest && e.target.closest("button"), box = b && b.closest(SEL); return box ? { b: b, box: box } : null; }
  document.addEventListener("click", function (e) {
    from = null; var h = pick(e); if (h && stop) stop(); if (!h || h.b.getAttribute("aria-pressed") === "true" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var on = h.box.querySelector('button[aria-pressed="true"]'); if (!on) return;
    var s = getComputedStyle(on), o = getComputedStyle(h.b);
    from = { id: h.box.id, x: on.offsetLeft, y: on.offsetTop, w: on.offsetWidth, h: on.offsetHeight, bg: s.backgroundColor, radius: s.borderRadius, onColor: s.color, offColor: o.color };
  }, true);
  document.addEventListener("click", function () {
    var f = from; from = null; if (!f) return;
    var box = f.id ? document.getElementById(f.id) : document.querySelector(".seg.sk-vm"); if (!box) return;
    var to = box.querySelector('button[aria-pressed="true"]'); if (!to) return;
    var pill = document.createElement("span"); pill.setAttribute("aria-hidden", "true");
    pill.style.cssText = "position:absolute;left:0;top:" + to.offsetTop + "px;height:" + to.offsetHeight + "px;width:" + to.offsetWidth + "px;transform:translateX(" + to.offsetLeft + "px);border-radius:" + f.radius + ";background:" + f.bg + ";pointer-events:none;z-index:0";
    if (getComputedStyle(box).position === "static") box.style.position = "relative";
    box.insertBefore(pill, box.firstChild); box.style.overflow = "hidden";   /* el lila no surt mai del marc */
    var btns = [].slice.call(box.querySelectorAll("button"));
    btns.forEach(function (b) { var on = b === to; b.style.position = "relative"; b.style.zIndex = "1"; b.style.setProperty("background", "transparent", "important"); b.style.setProperty("transition", "none", "important"); b.style.setProperty("color", on ? f.offColor : f.onColor, "important"); });
    void box.offsetWidth;
    btns.forEach(function (b) { b.style.setProperty("transition", "color .34s", "important"); b.style.setProperty("color", b === to ? f.onColor : f.offColor, "important"); });
    pill.style.transformOrigin = "0 50%"; pill.style.willChange = "transform";
    var anim = pill.animate([{ transform: "translateX(" + f.x + "px) scaleX(" + (f.w / to.offsetWidth) + ")" }, { transform: "translateX(" + to.offsetLeft + "px) scaleX(1)" }], { duration: 340, easing: "cubic-bezier(.33,0,.2,1)" });
    var done = false;
    function end() { if (done) return; done = true; pill.remove(); box.style.removeProperty("overflow"); if (stop === end) stop = null; btns.forEach(function (b) { ["position", "z-index", "background", "transition", "color"].forEach(function (p) { b.style.removeProperty(p); }); }); }
    anim.onfinish = end; stop = end; setTimeout(end, 700);
  });
})();

/* xarxa de seguretat: la llista (o la prestatgeria) no pot quedar mai per sota de la fila de botons; si passa, s'empeny avall */
(function () {
  var tm = [];
  function fix() {
    if (document.querySelector(".morph-layer, .view[data-fus-dir]")) return;
    var v = document.querySelector(".view:not([hidden])"); if (!v) return;
    var seg = [].filter.call(v.querySelectorAll("#view-mode, .seg.sk-vm"), function (e) { return e.offsetWidth; })[0]; if (!seg) return;
    var list = [].filter.call(v.querySelectorAll(".shelf-wrap, #projects, #sk-wrap"), function (e) { return e.offsetWidth && e.offsetHeight; })[0]; if (!list) return;
    var first = [].filter.call(list.querySelectorAll(".card, .bk"), function (e) { return e.offsetWidth; })[0] || list;
    var gap = first.getBoundingClientRect().top - seg.getBoundingClientRect().bottom;
    if (gap < 8) list.style.setProperty("margin-top", ((parseFloat(getComputedStyle(list).marginTop) || 0) + 16 - gap) + "px", "important");
  }
  function soon() { tm.forEach(clearTimeout); tm = [setTimeout(fix, 900), setTimeout(fix, 2600)]; }
  ["click", "keyup"].forEach(function (e) { document.addEventListener(e, soon, true); });
  window.addEventListener("hashchange", soon); window.addEventListener("resize", soon); window.addEventListener("scroll", soon, { passive: true }); soon();
})();

/* el desplaçament suau s’activa quan la pàgina ja és a lloc: durant la càrrega, el salt del navegador a #competencies continuava baixant fins al final */
(function () { function on() { setTimeout(function () { document.documentElement.classList.add("smooth"); }, 1200); } if (document.readyState === "complete") on(); else window.addEventListener("load", on); })();
