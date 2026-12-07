(function () {
"use strict";
const D = window.ARCH_DATA, C = window.ARCH_CONTENT;
const FWS = ["API", "WEB", "MOBILE"];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = n => Number(n).toLocaleString("es-PE");

const LC = { feature: "#f5a623", hooks: "#a970ff", steps: "#4aa3ff", pages: "#34d399", objects: "#2dd4bf", library: "#f472b6", resources: "#94a3b8", config: "#cbd5e1", docs: "#e5e7eb", otros: "#64748b" };
const LN = { feature: "Features", hooks: "Hooks", steps: "Steps", pages: "Pages", objects: "Objects", library: "Library", resources: "Recursos", config: "Config", docs: "Docs", otros: "Otros" };
const FWC = { API: "#4aa3ff", WEB: "#34d399", MOBILE: "#f5a623" };

const byId = {}; D.archivos.forEach(a => byId[a.id] = a);
const outE = {}, inE = {};
D.aristas.forEach(e => { (outE[e.de] = outE[e.de] || []).push({ id: e.a, tipo: e.tipo }); (inE[e.a] = inE[e.a] || []).push({ id: e.de, tipo: e.tipo }); });

const state = { tab: "resumen", archFw: "MOBILE", archCapa: null, graphFw: "WEB", explFw: "WEB", explSel: null, cicloFw: "WEB", cicloIdx: 0, datosFw: "WEB", pipeSel: "excel", guiaModo: "nueva", riesgoSev: "Todas", riesgoFw: "Todos" };

/* ---------- utilidades de UI ---------- */
function seg(valores, actual, onPick, extra) {
  const d = document.createElement("div"); d.className = "seg";
  valores.forEach(v => {
    const b = document.createElement("button"); b.textContent = v; b.dataset.v = v;
    if (v === actual) b.classList.add("on");
    b.onclick = () => { $$("button", d).forEach(x => x.classList.toggle("on", x === b)); onPick(v); };
    d.appendChild(b);
  });
  return d;
}
function copiar(texto, btn) {
  const ok = () => { btn.textContent = "¡Copiado!"; setTimeout(() => btn.textContent = "Copiar", 1200); };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(texto).then(ok, () => fallback());
  else fallback();
  function fallback() { const t = document.createElement("textarea"); t.value = texto; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch (e) {} t.remove(); ok(); }
}
function codigo(texto) {
  const pre = document.createElement("pre"); pre.className = "codigo";
  const b = document.createElement("button"); b.className = "cp"; b.textContent = "Copiar"; b.onclick = () => copiar(texto, b);
  const c = document.createElement("code"); c.textContent = texto;
  pre.append(b, c); return pre;
}
const capaBadge = c => `<span class="badge l-${c}">${LN[c] || c}</span>`;
const fwChip = f => `<span class="chip fw-${f}">${f}</span>`;
const nombreCorto = id => id.split("/").slice(-1)[0];

/* ---------- detalle de archivo (compartido) ---------- */
function renderDetalle(cont, id, nav) {
  const a = byId[id];
  if (!a) { cont.innerHTML = '<div class="vacio">Selecciona un archivo.</div>'; return; }
  let h = `<h3>${esc(a.nombre)}</h3><div class="mini mono">${esc(a.id)}</div><div style="margin:8px 0">${fwChip(a.fw)} ${capaBadge(a.capa)}</div>`;
  h += `<div class="kv"><span>Tamaño</span><span>${fmt(a.bytes)} bytes</span>`;
  if (a.lineas) h += `<span>Líneas</span><span>${fmt(a.lineas)}</span>`;
  h += `</div>`;
  if (a.ext === ".py") {
    if (a.clases && a.clases.length) {
      h += `<h4>Clases (${a.clases.length})</h4>`;
      a.clases.forEach(c => h += `<details class="dd"><summary>${esc(c.nombre)} <span class="muted small">· ${c.metodos.length} métodos · línea ${c.linea}</span></summary><div class="in">${c.metodos.map(m => `<span class="pill">${esc(m)}</span>`).join("")}</div></details>`);
    }
    if (a.funciones && a.funciones.length) {
      h += `<h4>Funciones (${a.funciones.length})</h4><div>${a.funciones.map(f => `<span class="pill" title="línea ${f.linea}">${esc(f.nombre)}</span>`).join("")}</div>`;
    }
    if (a.steps && a.steps.length) {
      h += `<details class="dd" open><summary>Pasos definidos (${a.steps.length})</summary><div class="in">${a.steps.map(s => `<div class="small"><b style="color:var(--steps)">@${s.tipo}</b> ${esc(s.texto)}</div>`).join("")}</div></details>`;
    }
  }
  if (a.ext === ".feature") {
    h += `<h4>Tags</h4><div>${(a.tags || []).slice(0, 40).map(t => `<span class="pill">${esc(t)}</span>`).join("")}</div>`;
    h += `<details class="dd" open><summary>Escenarios (${a.escenarios.length})</summary><div class="in">${a.escenarios.map(e => `<div class="small">• ${esc(e.nombre)}</div>`).join("")}</div></details>`;
    h += `<div class="mini">${a.pasos.length} pasos Gherkin</div>`;
  }
  if (a.ext === ".xlsx") {
    h += `<h4>Hojas (${(a.hojas || []).length})</h4>` + (a.hojas || []).map(s => `<details class="dd"><summary>${esc(s.hoja)} <span class="muted small">· ${s.columnas.length} columnas</span></summary><div class="in">${s.columnas.map(c => `<span class="pill">${esc(c)}</span>`).join("")}</div></details>`).join("");
    h += `<div class="mini">Solo se muestran los encabezados, nunca los valores.</div>`;
  }
  if (a.claves) h += `<h4>Claves de configuración</h4><div>${a.claves.map(c => `<span class="pill">${esc(c)}</span>`).join("")}</div><div class="mini">Los valores no se muestran.</div>`;
  const o = (outE[id] || []), i = (inE[id] || []);
  if (o.length) h += `<h4 style="margin-top:12px">${a.ext === ".feature" ? "Usa steps" : "Importa"} (${o.length})</h4>` + o.map(x => `<span class="lnk" data-go="${esc(x.id)}">→ ${esc(nombreCorto(x.id))} <span class="mini">${LN[byId[x.id].capa] || ""}</span></span>`).join("");
  if (i.length) h += `<h4 style="margin-top:12px">Usado por (${i.length})</h4>` + i.slice(0, 60).map(x => `<span class="lnk" data-go="${esc(x.id)}">← ${esc(nombreCorto(x.id))} <span class="mini">${LN[byId[x.id].capa] || ""}</span></span>`).join("") + (i.length > 60 ? `<div class="mini">… y ${i.length - 60} más</div>` : "");
  cont.innerHTML = h;
  $$("[data-go]", cont).forEach(n => n.onclick = () => nav(n.dataset.go));
}

/* ---------- pestañas ---------- */
const TABS = [["resumen", "Resumen"], ["arquitectura", "Arquitectura"], ["grafo", "Grafo de dependencias"], ["explorador", "Explorador"], ["ciclo", "Ciclo de ejecución"], ["datos", "Datos y reportes"], ["guia", "Nueva plataforma"], ["riesgos", "Riesgos"]];
const renderers = {}, rendered = {};
function mostrar(id) {
  if (!renderers[id]) id = "resumen";
  state.tab = id; history.replaceState(null, "", "#" + id);
  $$("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.t === id));
  $$("section.vista").forEach(s => s.classList.toggle("on", s.id === "v-" + id));
  if (!rendered[id]) { renderers[id]($("#v-" + id)); rendered[id] = true; }
  window.scrollTo({ top: 0 });
}
function initTabs() {
  const nav = $("#tabs");
  TABS.forEach(([id, t]) => { const b = document.createElement("button"); b.textContent = t; b.dataset.t = id; b.onclick = () => mostrar(id); nav.appendChild(b); });
  $("#generado").textContent = "Generado el " + D.generado + " desde " + D.raiz + " · " + fmt(D.archivos.length) + " archivos analizados";
}

/* ======================= RESUMEN ======================= */
renderers.resumen = function (root) {
  const S = D.stats;
  let h = `<div class="intro"><div><h2>Un monorepo, tres frameworks</h2><p>API, WEB y MOBILE comparten el mismo patrón de diseño (BDD + datos en Excel + Page Object + evidencias en Word + reporte TSOFT) pero son proyectos Python <b>independientes</b>. Los números de abajo se calculan leyendo el código real.</p></div></div>`;
  h += `<div class="grid g3">`;
  FWS.forEach(f => {
    const s = S[f], c = C.frameworks[f];
    const total = Object.values(s.por_capa).reduce((x, y) => x + y, 0);
    const orden = ["feature", "hooks", "steps", "pages", "objects", "library", "resources", "config", "docs"].filter(k => s.por_capa[k]);
    h += `<div class="card fwcard ${f}"><h3 style="color:${FWC[f]}">${f}</h3><div class="muted">${esc(c.resumen)}</div>
      <div style="margin-top:8px"><span class="chip">${esc(c.motor)}</span><span class="chip">${esc(c.runner)}</span></div>
      <div class="stats">
        <div class="stat"><b>${s.archivos}</b><span>Archivos</span></div><div class="stat"><b>${s.python}</b><span>.py</span></div>
        <div class="stat"><b>${fmt(s.lineas_py)}</b><span>Líneas</span></div><div class="stat"><b>${s.funciones}</b><span>Funciones</span></div>
        <div class="stat"><b>${s.features}</b><span>Features</span></div><div class="stat"><b>${s.escenarios}</b><span>Escenarios</span></div>
        <div class="stat"><b>${s.pasos_definidos}</b><span>Pasos</span></div><div class="stat"><b>${s.hojas_excel}</b><span>Hojas Excel</span></div>
      </div>
      <h4>Distribución por capa</h4>
      <div class="barra">${orden.map(k => `<i title="${LN[k]}: ${s.por_capa[k]}" style="width:${s.por_capa[k] / total * 100}%;background:${LC[k]}"></i>`).join("")}</div>
      <div class="leyenda">${orden.map(k => `<span style="--c:${LC[k]}">${LN[k]} ${s.por_capa[k]}</span>`).join("")}</div>
      <div style="margin-top:12px"><button class="btn" data-go-arq="${f}">Ver arquitectura</button> <button class="btn" data-go-graf="${f}">Ver grafo</button></div></div>`;
  });
  h += `</div>`;
  h += `<div class="grid g2" style="margin-top:16px">
    <div class="card"><h3>Comparación</h3><table class="t"><thead><tr><th></th>${FWS.map(f => `<th style="color:${FWC[f]}">${f}</th>`).join("")}</tr></thead><tbody>
      ${[["Motor", "motor"], ["Datos de prueba", "datos"], ["Evidencia", "evidencia"], ["Registro de resultados", "log"], ["CI", "ci"], ["Plataforma bajo prueba", "plataforma"]].map(([n, k]) => `<tr><td class="muted">${n}</td>${FWS.map(f => `<td>${esc(C.frameworks[f][k])}</td>`).join("")}</tr>`).join("")}
    </tbody></table></div>
    <div class="card"><h3>Mapa del repositorio</h3><div class="monorepo"><b class="r">E:\\FW</b>
├── <b class="r">ZDOC\\</b>        documentación + este visor
├── <b class="a">API\\</b>         requests · sin Page Objects
├── <b class="w">WEB\\</b>         Playwright · Page Objects
├── <b class="m">MOBILE\\</b>      Appium · 41 Page Objects
├── run-tests.ps1   lanzador único
└── README.md

<b class="a">&lt;PLATAFORMA&gt;\\</b>
├── behave.ini · requirements.txt · *.properties
└── src\\test\\
    ├── features\\   *.feature · environment.py · steps\\
    ├── pages\\      Page Objects (WEB, MOBILE) · Objects\\
    ├── library\\    excel · word · utils · adaptadores · BD
    └── resources\\  data\\excel · template(_html) · log</div>
    <p class="muted small">Ejecución: <span class="mono">.\\run-tests.ps1 -Framework API|WEB|MOBILE [-Tags &lt;tag&gt;]</span></p></div></div>`;
  root.innerHTML = h;
  $$("[data-go-arq]", root).forEach(b => b.onclick = () => { state.archFw = b.dataset.goArq; rendered.arquitectura = false; mostrar("arquitectura"); });
  $$("[data-go-graf]", root).forEach(b => b.onclick = () => { state.graphFw = b.dataset.goGraf; rendered.grafo = false; mostrar("grafo"); });
};

/* ======================= ARQUITECTURA POR CAPAS ======================= */
renderers.arquitectura = function (root) {
  root.innerHTML = `<div class="intro"><div><h2>Arquitectura por capas</h2><p>Regla de oro: <b>cada capa solo conoce a la de abajo</b>. Selecciona un framework y haz clic en una capa para ver sus archivos reales, su responsabilidad y lo que no debe hacer.</p></div><div id="arq-seg"></div></div>
    <div class="capas"><div><div class="stack" id="arq-stack"></div></div><div class="card" id="arq-panel"></div></div>`;
  $("#arq-seg").appendChild(seg(FWS, state.archFw, v => { state.archFw = v; state.archCapa = null; pintar(); }));
  pintar();
  function pintar() {
    const f = state.archFw, files = D.archivos.filter(a => a.fw === f);
    const cuenta = id => files.filter(a => a.capa === id).length;
    const capas = C.capas.filter(c => c.id !== "config" && (cuenta(c.id) > 0 || c.id === "pages"));
    const st = $("#arq-stack"); st.innerHTML = "";
    capas.forEach((c, i) => {
      const n = cuenta(c.id);
      const d = document.createElement("div"); d.className = "capa" + (state.archCapa === c.id ? " on" : ""); d.style.setProperty("--c", LC[c.id]);
      d.innerHTML = `<div class="n">${i + 1}</div><div><div class="tt">${c.titulo}</div><div class="ds">${c.desc}</div></div><div class="ct"><b>${n}</b>archivos</div>`;
      d.onclick = () => { state.archCapa = c.id; pintar(); };
      st.appendChild(d);
      const fl = document.createElement("div"); fl.className = "flecha"; fl.textContent = "▼"; st.appendChild(fl);
    });
    const p = document.createElement("div"); p.className = "capa"; p.style.setProperty("--c", FWC[f]); p.style.cursor = "default";
    p.innerHTML = `<div class="n">⚙</div><div><div class="tt">Plataforma bajo prueba</div><div class="ds">${esc(C.frameworks[f].plataforma)}</div></div><div class="ct"><b style="color:${FWC[f]}">${f}</b>${esc(C.frameworks[f].motor)}</div>`;
    st.appendChild(p);
    const cfg = D.archivos.filter(a => a.fw === f && a.capa === "config");
    const cf = document.createElement("div"); cf.className = "capa"; cf.style.setProperty("--c", LC.config); cf.style.marginTop = "10px";
    cf.innerHTML = `<div class="n">⚙</div><div><div class="tt">Configuración (raíz)</div><div class="ds">${cfg.map(a => a.nombre).join(" · ")}</div></div><div class="ct"><b>${cfg.length}</b>archivos</div>`;
    cf.onclick = () => { state.archCapa = "config"; pintar(); };
    st.appendChild(cf);
    panel();
  }
  function panel() {
    const p = $("#arq-panel"), f = state.archFw, cid = state.archCapa;
    if (!cid) { p.innerHTML = `<div class="vacio muted" style="text-align:center;padding:50px 10px">👈 Haz clic en una capa.<br><br>${f === "API" ? "En <b>API</b> no hay Page Objects: la lógica de interacción vive en los <b>steps</b>." : ""}</div>`; return; }
    const c = C.capas.find(x => x.id === cid), files = D.archivos.filter(a => a.fw === f && a.capa === cid);
    let h = `<h3 style="color:${LC[cid]}">${c.titulo}</h3><p class="muted">${c.desc}</p>
      <div class="regla"><b>Debe:</b> ${c.debe}</div><div class="regla" style="border-color:var(--warn)"><b>No debe:</b> ${c.nodebe}</div>`;
    if (cid === "pages" && !files.length) h += `<p class="muted">API no usa Page Objects: los steps contienen la lógica (requests, validaciones, Word).</p>`;
    h += `<h4>Archivos (${files.length})</h4><ul class="listaarch">${files.map(a => `<li data-id="${esc(a.id)}"><span class="sw" style="--c:${LC[a.capa]}"></span>${esc(a.nombre)}<span class="sub">${a.lineas ? a.lineas + " líneas" : fmt(a.bytes) + " B"}</span></li>`).join("")}</ul><div id="arq-det" style="margin-top:10px"></div>`;
    p.innerHTML = h;
    $$("#arq-panel li").forEach(li => li.onclick = () => { const ir = id => renderDetalle($("#arq-det"), id, ir); ir(li.dataset.id); $("#arq-det").scrollIntoView({ behavior: "smooth", block: "nearest" }); });
  }
};

/* ======================= DIAGRAMA BPM (carriles) ======================= */
const LANES = [["feature", "Feature"], ["hooks", "Hooks"], ["steps", "Steps"], ["pages", "Pages"], ["objects", "Objects"], ["library", "Library"]];
const NW = 196, NH = 40, COLW = 262, ROWH = 54, LPAD = 16, LABW = 46, X0 = LABW + 34;
const trunc = (t, n) => t.length > n ? t.slice(0, n - 1) + "…" : t;

renderers.grafo = function (root) {
  state.grModo = state.grModo || "flujo"; state.grDir = state.grDir || "down"; state.grZoom = state.grZoom || 1; state.grRoot = state.grRoot || null;
  root.innerHTML = `<div class="intro"><div><h2>Diagrama de dependencias (estilo BPM)</h2><p>Cada <b>carril</b> es una capa de la arquitectura y el flujo se lee de <b>izquierda a derecha</b>: el <b>Feature</b> (evento de inicio) invoca <b>Steps</b>, estos llaman a <b>Page Objects</b> y ambos usan la <b>Library</b>. Los conectores son los <span class="mono">import</span> reales del código y el enlace feature → steps detectado por coincidencia de texto.</p></div><div id="gr-seg"></div></div>
    <div class="tools"><div id="gr-modo"></div><div id="gr-dir"></div>
      <select id="gr-root" class="selbox" title="Elemento de partida del flujo"></select>
      <input type="search" id="gr-q" placeholder="Resaltar archivo…">
      <label class="chk-inline"><input type="checkbox" id="gr-hk"> Hooks (environment.py)</label>
      <label class="chk-inline" title="Muestra los conectores hacia utilidades compartidas; si están ocultos aparecen al pasar el mouse sobre un archivo"><input type="checkbox" id="gr-ut"> Conexiones a Library/Objects</label>
      <span class="grupo"><button class="btn" id="gr-zm">−</button><button class="btn" id="gr-z0">100 %</button><button class="btn" id="gr-zp">+</button><button class="btn" id="gr-svg">⬇ SVG</button></span></div>
    <div class="leyenda-bpm"><span><svg width="22" height="16"><circle cx="9" cy="8" r="7" fill="#1f1a0c" stroke="#f5a623" stroke-width="2"/></svg> Evento de inicio = Feature</span><span><svg width="26" height="16"><rect x="1" y="2" width="24" height="12" rx="4" fill="#1e222a" stroke="#4aa3ff" stroke-width="1.5"/></svg> Tarea = archivo Python</span><span><svg width="30" height="12"><path d="M1 6H26" stroke="#8a93a3" stroke-width="2"/><path d="M22 2L28 6L22 10z" fill="#8a93a3"/></svg> import / usa</span><span><svg width="30" height="12"><path d="M1 6H26" stroke="#f5a623" stroke-width="2"/><path d="M22 2L28 6L22 10z" fill="#f5a623"/></svg> feature → steps</span><span><svg width="30" height="12"><path d="M1 6H26" stroke="#a970ff" stroke-width="2" stroke-dasharray="4 3"/><path d="M22 2L28 6L22 10z" fill="#a970ff"/></svg> ciclo de vida (hooks)</span><span class="muted">Pasa el mouse para resaltar · clic = detalle · doble clic = centrar el flujo en ese archivo</span></div>
    <div class="bpm-wrap"><div class="bpm" id="gr-svgwrap"></div><div class="detalle" id="gr-d"><div class="vacio">Haz clic en una tarea para ver clases, funciones, imports y quién la usa.</div></div></div>`;
  $("#gr-seg").appendChild(seg(FWS, state.graphFw, v => { state.graphFw = v; state.grRoot = null; state.grSel = null; pintar(); }));
  $("#gr-modo").appendChild(seg(["Flujo", "Mapa completo"], state.grModo === "flujo" ? "Flujo" : "Mapa completo", v => { state.grModo = v === "Flujo" ? "flujo" : "mapa"; pintar(); }));
  $("#gr-dir").appendChild(seg(["Qué usa →", "← Quién lo usa"], state.grDir === "down" ? "Qué usa →" : "← Quién lo usa", v => { state.grDir = v.startsWith("Qué") ? "down" : "up"; pintar(); }));
  $("#gr-root").onchange = e => { state.grRoot = e.target.value; state.grSel = null; pintar(); };
  $("#gr-hk").onchange = pintar;
  $("#gr-ut").onchange = () => { state.grUtil = $("#gr-ut").checked; pintar(); };
  $("#gr-q").oninput = pintar;
  $("#gr-zm").onclick = () => { state.grZoom = Math.max(.4, state.grZoom - .15); aplicarZoom(); };
  $("#gr-zp").onclick = () => { state.grZoom = Math.min(2.2, state.grZoom + .15); aplicarZoom(); };
  $("#gr-z0").onclick = () => { state.grZoom = 1; aplicarZoom(); };
  $("#gr-svg").onclick = descargarSvg;
  window.__bpmIr = id => { const a = byId[id]; if (!a) return; if (a.fw !== state.graphFw) { state.graphFw = a.fw; $$("#gr-seg button").forEach(b => b.classList.toggle("on", b.dataset.v === a.fw)); } state.grRoot = id; state.grModo = "flujo"; $$("#gr-modo button").forEach(b => b.classList.toggle("on", b.dataset.v === "Flujo")); pintar(); };
  pintar();

  function raizPorDefecto(fw) {
    const fe = D.archivos.filter(a => a.fw === fw && a.capa === "feature").sort((a, b) => a.nombre.localeCompare(b.nombre));
    return (fe.find(a => /Login\.feature$|demoWeb|api_test/.test(a.nombre)) || fe[0] || {}).id;
  }
  function llenarSelect(fw) {
    const sel = $("#gr-root"); sel.innerHTML = "";
    [["feature", "Features"], ["steps", "Steps"], ["pages", "Page Objects"], ["library", "Library"], ["objects", "Objects"]].forEach(([capa, t]) => {
      const l = D.archivos.filter(a => a.fw === fw && a.capa === capa && (a.ext === ".py" || a.ext === ".feature")).sort((a, b) => a.nombre.localeCompare(b.nombre));
      if (!l.length) return; const g = document.createElement("optgroup"); g.label = t;
      l.forEach(a => { const o = document.createElement("option"); o.value = a.id; o.textContent = a.nombre; g.appendChild(o); }); sel.appendChild(g);
    });
    sel.value = state.grRoot;
  }

  function pintar() {
    const fw = state.graphFw;
    if (!state.grRoot || !byId[state.grRoot] || byId[state.grRoot].fw !== fw) state.grRoot = raizPorDefecto(fw);
    llenarSelect(fw);
    const flujo = state.grModo === "flujo";
    $("#gr-root").style.display = $("#gr-dir").style.display = flujo ? "" : "none";
    const q = $("#gr-q").value.trim().toLowerCase();
    const modelo = flujo ? layoutFlujo(fw, state.grRoot, state.grDir, $("#gr-hk").checked) : layoutMapa(fw, $("#gr-svgwrap").clientWidth || 1000, $("#gr-hk").checked);
    $("#gr-ut").checked = state.grUtil === undefined ? modelo.E.length <= 45 : state.grUtil;
    $("#gr-ut").parentElement.style.display = flujo ? "" : "none";
    dibujarBpm(modelo, flujo, q);
    if (state.grSel && modelo.pos[state.grSel]) seleccionar(state.grSel, modelo, flujo, q, true);
  }
  function aplicarZoom() { const s = $("#gr-svgwrap svg"); if (!s) return; s.setAttribute("width", Math.round(s.viewBox.baseVal.width * state.grZoom)); s.setAttribute("height", Math.round(s.viewBox.baseVal.height * state.grZoom)); $("#gr-z0").textContent = Math.round(state.grZoom * 100) + " %"; }
  function descargarSvg() {
    const s = $("#gr-svgwrap svg"); if (!s) return; const c = s.cloneNode(true); c.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const blob = new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(c)], { type: "image/svg+xml" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "dependencias_" + state.graphFw + ".svg"; document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---- Layout: flujo (capas por profundidad, carriles por capa) ---- */
  function layoutFlujo(fw, rootId, dir, conHooks) {
    const ids = new Set(D.archivos.filter(a => a.fw === fw && LANES.some(l => l[0] === a.capa) && (a.ext === ".py" || a.ext === ".feature")).map(a => a.id));
    const hook = D.archivos.find(a => a.fw === fw && a.capa === "hooks");
    const S = new Set([rootId]), cola = [rootId];
    while (cola.length) { const v = cola.shift(); ((dir === "down" ? outE[v] : inE[v]) || []).forEach(x => { if (ids.has(x.id) && !S.has(x.id) && byId[x.id].capa !== "hooks") { S.add(x.id); cola.push(x.id); } }); }
    const E = D.aristas.filter(e => S.has(e.de) && S.has(e.a));
    // quitar aristas de retroceso (ciclos) para poder calcular profundidad
    const adj = {}; S.forEach(i => adj[i] = []); E.forEach(e => adj[e.de].push(e));
    const indeg = {}; S.forEach(i => indeg[i] = 0); E.forEach(e => indeg[e.a]++);
    const estado = {}, back = new Set();
    const dfs = v => { estado[v] = 1; adj[v].forEach(e => { if (estado[e.a] === 1) back.add(e); else if (!estado[e.a]) dfs(e.a); }); estado[v] = 2; };
    [...S].filter(i => indeg[i] === 0).forEach(v => { if (!estado[v]) dfs(v); }); [...S].forEach(v => { if (!estado[v]) dfs(v); });
    const dag = E.filter(e => !back.has(e)), prof = {}, ind2 = {}; S.forEach(i => { prof[i] = 0; ind2[i] = 0; }); dag.forEach(e => ind2[e.a]++);
    const q = [...S].filter(i => ind2[i] === 0); const sal = {}; dag.forEach(e => (sal[e.de] = sal[e.de] || []).push(e.a));
    while (q.length) { const v = q.shift(); (sal[v] || []).forEach(t => { prof[t] = Math.max(prof[t], prof[v] + 1); if (--ind2[t] === 0) q.push(t); }); }
    const nodos = [...S]; let extra = [];
    if (conHooks && hook) { nodos.push(hook.id); prof[hook.id] = 0; (outE[hook.id] || []).forEach(x => { if (S.has(x.id)) extra.push({ de: hook.id, a: x.id, tipo: "hook" }); }); }
    return construirModelo(nodos, prof, E.concat(extra), back);
  }
  /* ---- Layout: mapa completo (cuadrícula por carril) ---- */
  function layoutMapa(fw, ancho, conHooks) {
    const lista = D.archivos.filter(a => a.fw === fw && LANES.some(l => l[0] === a.capa) && (a.ext === ".py" || a.ext === ".feature") && (conHooks || a.capa !== "hooks"));
    const ids = new Set(lista.map(a => a.id)), cols = Math.max(3, Math.floor((Math.max(ancho, 900) - X0 - 30) / (NW + 16)));
    const lanes = LANES.filter(l => lista.some(a => a.capa === l[0])); let y = 8; const pos = {}, laneInfo = [];
    lanes.forEach(([id, nombre], li) => {
      const nn = lista.filter(a => a.capa === id).sort((a, b) => a.nombre.localeCompare(b.nombre)), filas = Math.ceil(nn.length / cols), h = filas * ROWH + LPAD * 2 - (ROWH - NH);
      nn.forEach((a, i) => { pos[a.id] = { id: a.id, a, lane: id, x: X0 + (i % cols) * (NW + 16), y: y + LPAD + Math.floor(i / cols) * ROWH }; });
      laneInfo.push({ id, nombre, y, h }); y += h;
    });
    const E = D.aristas.filter(e => ids.has(e.de) && ids.has(e.a));
    return { pos, laneInfo, E, ancho: X0 + cols * (NW + 16) + 20, alto: y + 12, back: new Set() };
  }
  function construirModelo(nodos, prof, E, back) {
    const lanes = LANES.filter(l => nodos.some(id => byId[id].capa === l[0])), maxD = Math.max(0, ...nodos.map(i => prof[i]));
    const stacks = {}; lanes.forEach(l => stacks[l[0]] = {});
    nodos.forEach(id => { const c = byId[id].capa, d = prof[id]; (stacks[c][d] = stacks[c][d] || []).push(id); });
    let y = 8; const laneInfo = [], pos = {};
    lanes.forEach(([id, nombre]) => {
      const mx = Math.max(1, ...Object.values(stacks[id]).map(s => s.length)), h = mx * ROWH + LPAD * 2 - (ROWH - NH);
      laneInfo.push({ id, nombre, y, h, mx }); y += h;
    });
    const li = {}; laneInfo.forEach(l => li[l.id] = l);
    const colocar = (id, k) => { const c = byId[id].capa; pos[id] = { id, a: byId[id], lane: c, x: X0 + prof[id] * COLW, y: li[c].y + LPAD + k * ROWH }; };
    lanes.forEach(([id]) => Object.keys(stacks[id]).forEach(d => stacks[id][d].sort((a, b) => byId[a].nombre.localeCompare(byId[b].nombre)).forEach((n, k) => colocar(n, k))));
    const preds = {}; E.filter(e => !back.has(e) && e.tipo !== "hook").forEach(e => (preds[e.a] = preds[e.a] || []).push(e.de));
    for (let pasada = 0; pasada < 3; pasada++) for (let d = 0; d <= maxD; d++) lanes.forEach(([id]) => {
      const s = stacks[id][d]; if (!s || s.length < 2) return;
      const clave = n => { const p = (preds[n] || []).filter(x => pos[x]); return p.length ? p.reduce((t, x) => t + pos[x].y, 0) / p.length : pos[n].y; };
      s.sort((a, b) => clave(a) - clave(b)).forEach((n, k) => colocar(n, k));
    });
    return { pos, laneInfo, E, ancho: X0 + (maxD + 1) * COLW + 20, alto: y + 12, back };
  }

  /* ---- Ruteo ortogonal ---- */
  function rutaH(a, b, k, retro) {
    const x1 = a.x + NW, y1 = a.y + NH / 2, x2 = b.x, y2 = b.y + NH / 2;
    if (retro || x2 - x1 < 24) { const yb = Math.min(a.y, b.y) - 14 - (k % 3) * 4; return `M${x1},${y1} C${x1 + 46},${y1} ${x1 + 46},${yb} ${(x1 + x2) / 2},${yb} S${x2 - 46},${y2} ${x2},${y2}`; }
    const dy = y2 - y1; if (Math.abs(dy) < 1) return `M${x1},${y1} H${x2}`;
    const r = Math.min(9, Math.abs(dy) / 2), s = dy > 0 ? 1 : -1, xm = x2 - 30 - (k % 5) * 6;
    return `M${x1},${y1} H${xm - r} Q${xm},${y1} ${xm},${y1 + s * r} V${y2 - s * r} Q${xm},${y2} ${xm + r},${y2} H${x2}`;
  }
  function rutaV(a, b, k) {
    if (a.lane === b.lane) { const xa = a.x + NW / 2, xb = b.x + NW / 2, yt = Math.min(a.y, b.y) - 9 - (k % 4) * 4; return `M${xa},${a.y} V${yt} H${xb} V${b.y}`; }
    const down = b.y > a.y, y1 = down ? a.y + NH : a.y, y2 = down ? b.y : b.y + NH, off = ((k % 5) - 2) * 6;
    const x1 = a.x + NW / 2 + off, x2 = b.x + NW / 2 + off, ym = (y1 + y2) / 2 + ((k % 7) - 3) * 4;
    return `M${x1},${y1} V${ym} H${x2} V${y2}`;
  }
  function subtexto(a) { return a.ext === ".feature" ? `${a.escenarios.length} esc. · ${a.pasos.length} pasos` : a.capa === "steps" ? `${(a.steps || []).length} pasos definidos` : a.capa === "hooks" ? "ciclo de vida de Behave" : (a.clases && a.clases.length ? `${a.clases.reduce((s, c) => s + c.metodos.length, 0)} métodos` : `${(a.funciones || []).length} funciones`) + ` · ${a.lineas} l`; }

  /* ---- Dibujo SVG ---- */
  function dibujarBpm(m, flujo, q) {
    const W = Math.max(m.ancho, 700), H = m.alto, partes = [];
    partes.push(`<svg xmlns="http://www.w3.org/2000/svg" class="${flujo && !$("#gr-ut").checked ? "ocultar-util" : ""}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Segoe UI, Arial, sans-serif"><defs>
      <marker id="fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>
      <style>.lane-t{fill:#cbd0da;font-size:12px;font-weight:700}.n-t{fill:#e9eaee;font-size:12.5px;font-weight:700}.n-s{fill:#8b93a3;font-size:10.5px}.ed{fill:none;stroke-width:1.7;opacity:.55;transition:opacity .12s}.ed.hl{opacity:1;stroke-width:2.6}.ed.dim{opacity:.06}.ocultar-util .ed.util:not(.hl){display:none}.nd{cursor:pointer}.nd.dim{opacity:.22}.nd:hover .box{stroke-width:2.6}.nd.sel .box{stroke:#fff;stroke-width:3}.nd.q .box{stroke:#e10600;stroke-width:3}</style>
      <rect width="${W}" height="${H}" fill="#0a0b0e"/>`);
    m.laneInfo.forEach((l, i) => {
      partes.push(`<g><rect x="0" y="${l.y}" width="${W}" height="${l.h}" fill="${i % 2 ? "#0e1015" : "#11141a"}" stroke="#262a33"/><rect x="0" y="${l.y}" width="${LABW}" height="${l.h}" fill="${LC[l.id]}" opacity=".16"/><rect x="0" y="${l.y}" width="5" height="${l.h}" fill="${LC[l.id]}"/><text class="lane-t" transform="translate(${LABW / 2 + 5},${l.y + l.h / 2}) rotate(-90)" text-anchor="middle">${esc(l.nombre)}</text></g>`);
    });
    const ar = [...m.E];
    let k = 0;
    if (flujo) ar.forEach(e => {
      const a = m.pos[e.de], b = m.pos[e.a]; if (!a || !b) return; const retro = m.back.has(e), col = e.tipo === "feature" ? "#f5a623" : e.tipo === "hook" ? "#a970ff" : "#8a93a3";
      partes.push(`<path class="ed${e.tipo === "import" && (byId[e.a].capa === "library" || byId[e.a].capa === "objects") ? " util" : ""}" data-s="${esc(e.de)}" data-t="${esc(e.a)}" d="${rutaH(a, b, k++, retro)}" stroke="${col}" ${e.tipo === "hook" ? 'stroke-dasharray="5 4"' : ""} ${retro ? 'stroke-dasharray="2 4"' : ""} marker-end="url(#fl)"/>`);
    });
    else partes.push('<g id="aristas"></g>');
    Object.values(m.pos).forEach(p => {
      const a = p.a, c = LC[a.capa], nombre = trunc(a.nombre.replace(/\.(py|feature)$/, ""), 27);
      if (a.ext === ".feature") {
        partes.push(`<g class="nd" data-id="${esc(a.id)}"><title>${esc(a.id)}</title><rect class="box" x="${p.x}" y="${p.y}" width="${NW}" height="${NH}" rx="20" fill="#241b08" stroke="${c}" stroke-width="2"/><circle cx="${p.x + 20}" cy="${p.y + NH / 2}" r="11" fill="none" stroke="${c}" stroke-width="2"/><path d="M${p.x + 17} ${p.y + NH / 2 - 5}L${p.x + 25} ${p.y + NH / 2}L${p.x + 17} ${p.y + NH / 2 + 5}z" fill="${c}"/><text class="n-t" x="${p.x + 38}" y="${p.y + 17}">${esc(trunc(a.nombre.replace(".feature", ""), 22))}</text><text class="n-s" x="${p.x + 38}" y="${p.y + 31}">${esc(subtexto(a))}</text></g>`);
      } else {
        partes.push(`<g class="nd" data-id="${esc(a.id)}"><title>${esc(a.id)}</title><rect class="box" x="${p.x}" y="${p.y}" width="${NW}" height="${NH}" rx="8" fill="#1b1f27" stroke="${c}" stroke-width="1.6" ${a.capa === "hooks" ? 'stroke-dasharray="6 3"' : ""}/><rect x="${p.x}" y="${p.y}" width="7" height="${NH}" rx="3" fill="${c}"/><text class="n-t" x="${p.x + 16}" y="${p.y + 17}">${esc(nombre)}</text><text class="n-s" x="${p.x + 16}" y="${p.y + 31}">${esc(subtexto(a))}</text></g>`);
      }
    });
    partes.push("</svg>");
    const cont = $("#gr-svgwrap"); cont.innerHTML = partes.join(""); aplicarZoom();
    const svg = $("svg", cont);
    $$(".nd", svg).forEach(g => {
      const id = g.dataset.id;
      if (q && byId[id].id.toLowerCase().includes(q)) g.classList.add("q");
      g.onmouseenter = () => resaltar(id, m, flujo, true); g.onmouseleave = () => resaltar(state.grSel, m, flujo, !!state.grSel);
      g.onclick = () => seleccionar(id, m, flujo, q);
      g.ondblclick = () => { state.grRoot = id; state.grModo = "flujo"; $$("#gr-modo button").forEach(b => b.classList.toggle("on", b.dataset.v === "Flujo")); pintar(); };
    });
    if (q) $$(".nd", svg).forEach(g => { if (!g.classList.contains("q")) g.classList.add("dim"); });
    if (state.grSel && m.pos[state.grSel]) resaltar(state.grSel, m, flujo, true);
  }
  function resaltar(id, m, flujo, activo) {
    const svg = $("#gr-svgwrap svg"); if (!svg) return;
    $$(".nd", svg).forEach(g => { g.classList.remove("dim"); });
    const q = $("#gr-q").value.trim().toLowerCase();
    if (q) $$(".nd", svg).forEach(g => { if (!g.classList.contains("q")) g.classList.add("dim"); });
    if (!id || !activo || !m.pos[id]) { if (flujo) $$(".ed", svg).forEach(e => e.classList.remove("hl", "dim")); else { const g = $("#aristas", svg); if (g) g.innerHTML = ""; } return; }
    const vecinos = new Set([id]);
    m.E.forEach(e => { if (e.de === id) vecinos.add(e.a); if (e.a === id) vecinos.add(e.de); });
    if (flujo) $$(".ed", svg).forEach(e => { const on = e.dataset.s === id || e.dataset.t === id; e.classList.toggle("hl", on); e.classList.toggle("dim", !on); });
    else {
      const g = $("#aristas", svg); let k = 0, h = "";
      m.E.forEach(e => { if (e.de !== id && e.a !== id) return; const a = m.pos[e.de], b = m.pos[e.a]; if (!a || !b) return; h += `<path class="ed hl" d="${rutaV(a, b, k++)}" stroke="${e.de === id ? "#4aa3ff" : "#34d399"}" marker-end="url(#fl)"/>`; });
      g.innerHTML = h;
    }
    $$(".nd", svg).forEach(n => { if (!vecinos.has(n.dataset.id)) n.classList.add("dim"); });
  }
  function seleccionar(id, m, flujo, q, silencioso) {
    state.grSel = id; const svg = $("#gr-svgwrap svg");
    $$(".nd", svg).forEach(g => g.classList.toggle("sel", g.dataset.id === id));
    resaltar(id, m, flujo, true);
    const det = $("#gr-d"); renderDetalle(det, id, nav);
    const acc = document.createElement("div"); acc.className = "acciones";
    acc.innerHTML = `<button class="btn p" data-a="down">Flujo: qué usa →</button><button class="btn" data-a="up">← Quién lo usa</button><button class="btn" data-a="ex">Ver en explorador</button>`;
    det.insertBefore(acc, det.children[3] || null);
    $$("[data-a]", acc).forEach(b => b.onclick = () => {
      if (b.dataset.a === "ex") { mostrar("explorador"); window.__exploradorIr(id); return; }
      state.grDir = b.dataset.a; state.grRoot = id; state.grModo = "flujo";
      $$("#gr-dir button").forEach(x => x.classList.toggle("on", (x.dataset.v.startsWith("Qué")) === (b.dataset.a === "down"))); $$("#gr-modo button").forEach(x => x.classList.toggle("on", x.dataset.v === "Flujo")); pintar();
    });
    if (!silencioso) { const g = $(`.nd[data-id="${CSS.escape(id)}"]`, svg), w = $("#gr-svgwrap"); if (g) { const bb = g.getBoundingClientRect(), wr = w.getBoundingClientRect(); if (bb.left < wr.left || bb.right > wr.right || bb.top < wr.top || bb.bottom > wr.bottom) g.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" }); } }
    function nav(otro) { if (m.pos[otro]) seleccionar(otro, m, flujo, q); else { state.grRoot = otro; state.grSel = otro; state.grModo = "flujo"; $$("#gr-modo button").forEach(x => x.classList.toggle("on", x.dataset.v === "Flujo")); pintar(); } }
  }
};

/* ======================= EXPLORADOR ======================= */
renderers.explorador = function (root) {
  root.innerHTML = `<div class="intro"><div><h2>Explorador de archivos</h2><p>Árbol real del repositorio con capa, tamaño, clases, funciones, pasos Gherkin, hojas Excel y relaciones. Haz clic en cualquier archivo.</p></div><div id="ex-seg"></div></div>
    <div class="tools"><input type="search" id="ex-q" placeholder="Buscar por nombre o ruta…" style="min-width:320px"><button class="btn" id="ex-open">Expandir todo</button><button class="btn" id="ex-close">Colapsar</button></div>
    <div class="expl"><div class="arbol" id="ex-tree"></div><div class="detalle" id="ex-det" style="max-height:760px"><div class="vacio">Selecciona un archivo del árbol.</div></div></div>`;
  $("#ex-seg").appendChild(seg(FWS, state.explFw, v => { state.explFw = v; state.explSel = null; pintar(); }));
  $("#ex-q").oninput = pintar;
  $("#ex-open").onclick = () => { abrirTodo = true; pintar(); };
  $("#ex-close").onclick = () => { abrirTodo = false; pintar(); };
  let abrirTodo = null;
  pintar();
  window.__exploradorIr = id => { const a = byId[id]; if (!a) return; state.explFw = a.fw; state.explSel = id; $$("#ex-seg button").forEach(b => b.classList.toggle("on", b.dataset.v === a.fw)); pintar(); };
  function icono(a) { return ({ ".py": "🐍", ".feature": "🥒", ".xlsx": "📊", ".docx": "📝", ".html": "🌐", ".png": "🖼", ".jpg": "🖼", ".ico": "🖼", ".ini": "⚙", ".properties": "⚙", ".yml": "⚙", ".md": "📄", ".css": "🎨", ".js": "📜", ".txt": "📄", ".json": "📄" })[a.ext] || "📄"; }
  function pintar() {
    const q = $("#ex-q").value.trim().toLowerCase(), f = state.explFw;
    const files = D.archivos.filter(a => a.fw === f && (!q || a.id.toLowerCase().includes(q)));
    const raiz = {};
    files.forEach(a => { const partes = a.id.split("/").slice(1); let n = raiz; partes.forEach((p, i) => { if (i === partes.length - 1) (n.__f = n.__f || []).push(a); else n = (n[p] = n[p] || {}); }); });
    const cont = $("#ex-tree"); cont.innerHTML = "";
    const cuenta = n => (n.__f ? n.__f.length : 0) + Object.keys(n).filter(k => k !== "__f").reduce((s, k) => s + cuenta(n[k]), 0);
    function ul(n, prof) {
      const u = document.createElement("ul");
      Object.keys(n).filter(k => k !== "__f").sort().forEach(k => {
        const li = document.createElement("li"); li.className = "carpeta";
        const abierto = abrirTodo === null ? (q ? true : prof < 3) : abrirTodo;
        const h = document.createElement("div"); h.className = "nodo"; h.innerHTML = `<span class="ic">${abierto ? "📂" : "📁"}</span>${esc(k)}<span class="cn">${cuenta(n[k])}</span>`;
        const sub = ul(n[k], prof + 1); sub.style.display = abierto ? "" : "none";
        h.onclick = () => { const v = sub.style.display === "none"; sub.style.display = v ? "" : "none"; h.firstChild.textContent = v ? "📂" : "📁"; };
        li.append(h, sub); u.appendChild(li);
      });
      (n.__f || []).sort((a, b) => a.nombre.localeCompare(b.nombre)).forEach(a => {
        const li = document.createElement("li"); const d = document.createElement("div"); d.className = "nodo" + (state.explSel === a.id ? " sel" : "");
        d.innerHTML = `<span class="sw" style="--c:${LC[a.capa]}"></span><span class="ic">${icono(a)}</span>${esc(a.nombre)}<span class="cn">${a.lineas ? a.lineas + " l" : (a.bytes > 1048576 ? (a.bytes / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(a.bytes / 1024)) + " KB")}</span>`;
        d.onclick = () => { state.explSel = a.id; $$(".nodo.sel", cont).forEach(x => x.classList.remove("sel")); d.classList.add("sel"); renderDetalle($("#ex-det"), a.id, window.__exploradorIr); };
        li.appendChild(d); u.appendChild(li);
      });
      return u;
    }
    cont.appendChild(ul(raiz, 0));
    if (state.explSel && byId[state.explSel] && byId[state.explSel].fw === f) renderDetalle($("#ex-det"), state.explSel, window.__exploradorIr);
    else $("#ex-det").innerHTML = '<div class="vacio">Selecciona un archivo del árbol.</div>';
    abrirTodo = null;
  }
};

/* ======================= CICLO DE EJECUCIÓN ======================= */
renderers.ciclo = function (root) {
  root.innerHTML = `<div class="intro"><div><h2>Ciclo de ejecución</h2><p>Los hooks de <span class="mono">environment.py</span> en el orden en que Behave los invoca. Pulsa <b>Reproducir</b> para recorrerlos o haz clic en cualquier fase para ver qué ocurre en el framework elegido.</p></div><div id="ci-seg"></div></div>
    <div class="tools"><button class="btn p" id="ci-play">▶ Reproducir</button><button class="btn" id="ci-prev">◀ Anterior</button><button class="btn" id="ci-next">Siguiente ▶</button></div>
    <div id="ci-tl"></div><div class="card" id="ci-det" style="margin-top:14px"></div>`;
  $("#ci-seg").appendChild(seg(FWS, state.cicloFw, v => { state.cicloFw = v; state.cicloIdx = 0; pintar(); }));
  let timer = null;
  $("#ci-play").onclick = () => { if (timer) { clearInterval(timer); timer = null; $("#ci-play").textContent = "▶ Reproducir"; return; } state.cicloIdx = 0; pintar(); $("#ci-play").textContent = "⏸ Pausar"; timer = setInterval(() => { if (state.cicloIdx >= C.ciclo.comun.length - 1) { clearInterval(timer); timer = null; $("#ci-play").textContent = "▶ Reproducir"; return; } state.cicloIdx++; pintar(); }, 2400); };
  $("#ci-prev").onclick = () => { state.cicloIdx = Math.max(0, state.cicloIdx - 1); pintar(); };
  $("#ci-next").onclick = () => { state.cicloIdx = Math.min(C.ciclo.comun.length - 1, state.cicloIdx + 1); pintar(); };
  pintar();
  function pintar() {
    const F = C.ciclo.comun, det = C.ciclo.detalle[state.cicloFw], art = C.ciclo.artefactos;
    const fase = (i) => { const f = F[i]; return `<div class="fase ${i === state.cicloIdx ? "on" : ""} ${i < state.cicloIdx ? "hecha" : ""}" data-i="${i}"><div class="nn">${i + 1} · ${f.ambito}</div><div class="hh">${f.hook}</div><div class="small muted">${f.titulo}</div></div>`; };
    $("#ci-tl").innerHTML = `<div class="timeline" style="grid-template-columns:1fr">${fase(0)}</div>
      <div class="bloque-loop"><span class="lbl">⟳ POR CADA ESCENARIO (cada fila de Examples)</span>
        <div class="timeline" style="grid-template-columns:1fr">${fase(1)}</div>
        <div class="bloque-loop" style="border-color:var(--steps)"><span class="lbl" style="color:var(--steps)">⟳ POR CADA PASO</span><div class="timeline">${fase(2)}${fase(3)}${fase(4)}</div></div>
        <div class="timeline" style="grid-template-columns:1fr">${fase(5)}</div></div>
      <div class="timeline" style="grid-template-columns:1fr">${fase(6)}</div>`;
    $$(".fase", $("#ci-tl")).forEach(e => e.onclick = () => { state.cicloIdx = +e.dataset.i; pintar(); });
    const f = F[state.cicloIdx];
    $("#ci-det").innerHTML = `<h3><span class="mono" style="color:var(--acento2)">${f.hook}</span> · ${f.titulo} <span class="chip fw-${state.cicloFw}">${state.cicloFw}</span></h3>
      <ol class="pasos">${(det[f.hook] || []).map(x => `<li>${esc(x)}</li>`).join("")}</ol>
      <h4 style="margin-top:12px">Artefactos / estado que produce</h4><div class="art">${(art[f.hook] || []).map(x => `<span>${esc(x)}</span>`).join("")}</div>`;
  }
};

/* ======================= DATOS Y REPORTES ======================= */
renderers.datos = function (root) {
  root.innerHTML = `<div class="intro"><div><h2>Datos, evidencias y reportes</h2><p>Del Excel al reporte HTML: cada caja es una etapa real del framework. Haz clic para ver qué hace y qué archivos intervienen.</p></div><div id="da-seg"></div></div>
    <div class="pipe" id="da-pipe"></div><div class="grid g2"><div class="card" id="da-det"></div><div class="card" id="da-word"></div></div>
    <div class="card" style="margin-top:16px"><h3>Modelo de datos: Excel (solo encabezados)</h3><div id="da-xl"></div></div>`;
  $("#da-seg").appendChild(seg(FWS, state.datosFw, v => { state.datosFw = v; pintar(); }));
  const pipe = $("#da-pipe");
  C.pipeline.forEach((p, i) => {
    const d = document.createElement("div"); d.className = "pn"; d.dataset.id = p.id; d.style.setProperty("--c", p.c);
    d.innerHTML = `<div class="i">${p.i}</div><div class="tt">${p.t}</div><div class="ss mono">${esc(p.s)}</div>`;
    d.onclick = () => { state.pipeSel = p.id; pintar(); };
    pipe.appendChild(d); if (i < C.pipeline.length - 1) { const a = document.createElement("div"); a.className = "pa"; a.textContent = "➜"; pipe.appendChild(a); }
  });
  pintar();
  function pintar() {
    const f = state.datosFw, p = C.pipeline.find(x => x.id === state.pipeSel);
    $$(".pn", pipe).forEach(n => n.classList.toggle("on", n.dataset.id === p.id));
    const rel = D.archivos.filter(a => a.fw === f && p.arch.some(k => a.nombre === k || a.nombre.toLowerCase().includes(k.toLowerCase()) || a.capa === k || a.ext === k)).slice(0, 14);
    $("#da-det").innerHTML = `<h3 style="color:${p.c}">${p.i} ${p.t}</h3><ul class="pasos">${p.d.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <h4 style="margin-top:12px">Archivos relacionados en ${f}</h4>${rel.length ? rel.map(a => `<span class="lnk" data-id="${esc(a.id)}">${esc(a.id.split("/").slice(1).join("/"))}</span>`).join("") : '<div class="muted small">—</div>'}`;
    $$("#da-det .lnk").forEach(l => l.onclick = () => { mostrar("explorador"); window.__exploradorIr(l.dataset.id); });
    const wv = C.wordVars;
    $("#da-word").innerHTML = `<h3>Variables de la plantilla Word (${f})</h3><p class="muted small">Plantilla TSOFT: <span class="mono">resources\\template\\Plantilla2.docx</span>. Se rellena con docxtpl y luego se agregan texto y capturas.</p>
      <h4>Comunes</h4>${wv.comunes.map(v => `<span class="pill">{{${v}}}</span>`).join("")}<h4 style="margin-top:10px">Propias de ${f}</h4>${wv[f].map(v => `<span class="pill" style="border-color:${FWC[f]}">{{${v}}}</span>`).join("")}
      <div class="regla" style="margin-top:12px">Una variable de la plantilla que no se pasa al render queda como texto <span class="mono">{{variable}}</span> en el Word.</div>`;
    const xl = D.archivos.filter(a => a.fw === f && a.ext === ".xlsx" && a.hojas && a.hojas.length);
    $("#da-xl").innerHTML = xl.length ? xl.map(a => `<details class="dd"><summary>${esc(a.nombre)} <span class="muted small">· ${a.hojas.length} hojas</span></summary><div class="in"><table class="t"><thead><tr><th>Hoja</th><th>Columnas</th></tr></thead><tbody>${a.hojas.map(s => `<tr><td class="mono">${esc(s.hoja)}</td><td>${s.columnas.map(c => `<span class="pill">${esc(c)}</span>`).join("") || '<span class="muted">—</span>'}</td></tr>`).join("")}</tbody></table></div></details>`).join("") : '<div class="muted">Sin archivos Excel.</div>';
  }
};

/* ======================= GUÍA NUEVA PLATAFORMA ======================= */
renderers.guia = function (root) {
  root.innerHTML = `<div class="intro"><div><h2>Guía para un automatizador nuevo</h2><p>Paso a paso para <b>crear una plataforma nueva</b> (probado de punta a punta con la plataforma DESKTOP) o para <b>agregar casos</b> a API, WEB o MOBILE. Tu avance se guarda en este navegador.</p></div><div id="gu-seg"></div></div><div id="gu-body"></div>`;
  $("#gu-seg").appendChild(seg(["Plataforma nueva", "Agregar casos"], state.guiaModo === "nueva" ? "Plataforma nueva" : "Agregar casos", v => { state.guiaModo = v === "Plataforma nueva" ? "nueva" : "casos"; pintar(); }));
  const KEY = "arch_guia_pasos";
  const guardado = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } };
  const guardar = o => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} };
  pintar();
  function pintar() {
    const b = $("#gu-body"); b.innerHTML = "";
    if (state.guiaModo === "casos") {
      const g = document.createElement("div"); g.className = "grid g3";
      FWS.forEach(f => {
        const c = document.createElement("div"); c.className = "card fwcard " + f;
        c.innerHTML = `<h3 style="color:${FWC[f]}">${f}: nuevo caso / flujo</h3><ol class="pasos">${C.guia.casos[f].map(x => `<li>${esc(x)}</li>`).join("")}</ol>`;
        g.appendChild(c);
      });
      b.appendChild(g);
      const r = document.createElement("div"); r.className = "card"; r.style.marginTop = "16px";
      r.innerHTML = `<h3>Reglas de oro</h3><ul class="pasos"><li>El <b>Given</b> asigna <span class="mono">context.state</span> en <b>ambas</b> ramas (SI y NO); el resto de steps se protege con <span class="mono">if context.ejecutar == "SI"</span>.</li><li>Cada acción deja evidencia: <span class="mono">send_text</span> + captura enlazada con <span class="mono">context.nameImg</span>.</li><li>Las <b>verificaciones</b> lanzan <span class="mono">AssertionError</span>.</li><li>Nombres de hoja/columna solo en <span class="mono">excelObjects.py</span>.</li><li>WEB: resaltar con <span class="mono">UTIL_WEB.resaltar</span> y capturar <b>antes</b> de hacer clic.</li><li>Sin credenciales reales en el repositorio.</li></ul>`;
      b.appendChild(r); return;
    }
    const pasos = C.guia.pasos, est = guardado();
    const top = document.createElement("div"); top.className = "card";
    top.innerHTML = `<b id="gu-cnt"></b><div class="progreso"><i id="gu-bar"></i></div><button class="btn" id="gu-reset">Reiniciar avance</button>`;
    b.appendChild(top);
    pasos.forEach((p, i) => {
      const d = document.createElement("div"); d.className = "paso" + (est[i] ? " ok" : "");
      d.innerHTML = `<div class="hd"><div class="num">${est[i] ? "✓" : i + 1}</div><div><div class="ttl">${esc(p.t)}</div><div class="sub">${esc(p.s)}</div></div><input type="checkbox" class="chk" ${est[i] ? "checked" : ""} title="Marcar como hecho"></div><div class="bd"><ul class="pasos">${p.d.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
      if (p.code) $(".bd", d).appendChild(codigo(p.code));
      $(".hd", d).onclick = ev => { if (ev.target.classList.contains("chk")) return; d.classList.toggle("open"); };
      $(".chk", d).onchange = ev => { const e = guardado(); e[i] = ev.target.checked; guardar(e); d.classList.toggle("ok", ev.target.checked); $(".num", d).textContent = ev.target.checked ? "✓" : i + 1; progreso(); };
      b.appendChild(d);
    });
    $("#gu-reset").onclick = () => { guardar({}); pintar(); };
    function progreso() { const e = guardado(), n = pasos.filter((_, i) => e[i]).length; $("#gu-cnt").textContent = `Avance: ${n} de ${pasos.length} pasos`; $("#gu-bar").style.width = (n / pasos.length * 100) + "%"; }
    progreso();
    $(".paso", b).classList.add("open");
  }
};

/* ======================= RIESGOS ======================= */
renderers.riesgos = function (root) {
  root.innerHTML = `<div class="intro"><div><h2>Riesgos y deuda técnica</h2><p>Hallazgos de la revisión del código. No se modificaron; cada uno incluye la recomendación.</p></div><div style="display:flex;gap:10px;flex-wrap:wrap"><div id="ri-s"></div><div id="ri-f"></div></div></div><div class="grid g2" id="ri-l"></div>`;
  $("#ri-s").appendChild(seg(["Todas", "Alta", "Media", "Baja"], state.riesgoSev, v => { state.riesgoSev = v; pintar(); }));
  $("#ri-f").appendChild(seg(["Todos", ...FWS], state.riesgoFw, v => { state.riesgoFw = v; pintar(); }));
  pintar();
  function pintar() {
    const l = C.riesgos.filter(r => (state.riesgoSev === "Todas" || r.s === state.riesgoSev) && (state.riesgoFw === "Todos" || r.fw.includes(state.riesgoFw)));
    $("#ri-l").innerHTML = l.map(r => `<div class="card"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="sev ${r.s}">${r.s}</span>${r.fw.split(" ").map(fwChip).join("")}</div><h3 style="margin-top:8px">${esc(r.t)}</h3><p class="muted">${esc(r.d)}</p><div class="regla"><b>Recomendación:</b> ${esc(r.r)}</div></div>`).join("") || '<div class="muted">Sin resultados.</div>';
  }
};

/* ---------- arranque ---------- */
initTabs();
mostrar((location.hash || "#resumen").slice(1));
window.addEventListener("hashchange", () => mostrar(location.hash.slice(1)));
})();
