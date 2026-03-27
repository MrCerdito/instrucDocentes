// ✏️ EDITA AQUÍ LOS DATOS DE DOCENTES
const DATA = [
  { "id":"d-web-01","nombre":"Ingreso a Control Academic","categoria":"Docentes","plataforma":"Web","link":"https://canva.link/docente-control-academic","descripcion":"Acceso a la plataforma académica para docentes" },
  { "id":"d-web-02","nombre":"Registro de calificaciones","categoria":"Docentes","plataforma":"Web","link":"https://canva.link/registro-calificaciones","descripcion":"Ingreso y edición de notas en el sistema" },
  { "id":"d-web-03","nombre":"Planilla de asistencia","categoria":"Docentes","plataforma":"Web","link":"https://canva.link/asistencia-docente","descripcion":"Registro diario de asistencia de estudiantes" },
  { "id":"d-web-04","nombre":"Aula Virtual – Gestión de contenidos","categoria":"Docentes","plataforma":"Web","link":"https://canva.link/aula-virtual-docente","descripcion":"Subir tareas, evaluaciones y material didáctico" },
  { "id":"d-web-05","nombre":"Comunicaciones institucionales","categoria":"Docentes","plataforma":"Web","link":"https://canva.link/comunicaciones-docentes","descripcion":"Envío de mensajes a padres y directivos" },
  { "id":"d-web-06","nombre":"PQRS Docentes","categoria":"Docentes","plataforma":"Web","link":"https://canva.link/pqrs-docentes","descripcion":"Radicación de solicitudes administrativas" },
  { "id":"d-app-01","nombre":"Asistencia desde la App","categoria":"Docentes","plataforma":"App","link":"https://canva.link/asistencia-app-docente","descripcion":"Tomar lista de estudiantes desde el móvil" },
  { "id":"d-app-02","nombre":"Comunicaciones App","categoria":"Docentes","plataforma":"App","link":"https://canva.link/comunicaciones-docente-app","descripcion":"Notificaciones y mensajes en tiempo real" },
  { "id":"d-app-03","nombre":"Agenda Virtual Docente","categoria":"Docentes","plataforma":"App","link":"https://canva.link/agenda-docente-app","descripcion":"Consulta de horarios y actividades académicas" },
  { "id":"d-app-04","nombre":"Reporte de Notas App","categoria":"Docentes","plataforma":"App","link":"https://canva.link/notas-docente-app","descripcion":"Visualización rápida de calificaciones" }
];
const SINGLE_CAT = "Docentes";

// =========================================
// NO EDITAR DEBAJO DE ESTA LÍNEA
// =========================================
const CAT_META = {
  Padres:       { emoji: "👨‍👩‍👧", label: "Padres de Familia" },
  Docentes:     { emoji: "🎓",     label: "Docentes" },
  Estudiantes:  { emoji: "📚",     label: "Estudiantes" },
  Administrativos: { emoji: "🏫", label: "Administrativos" },
};

let activeTab = typeof SINGLE_CAT !== "undefined" ? SINGLE_CAT : "todos";

function init() {
  renderStats();
  renderView();
  if (typeof SINGLE_CAT === "undefined") {
    setupTabs();
    document.getElementById("searchWrap").style.display = "";
  } else {
    const sw = document.getElementById("searchWrap");
    if (sw) sw.style.display = "";
  }
  setupSearch();
}

function renderStats() {
  const bar = document.getElementById("stats-bar");
  if (!bar) return;
  if (typeof SINGLE_CAT !== "undefined") {
    const n = DATA.length;
    bar.innerHTML = `<div class="stat-pill"><span>Total </span>${n}</div>`;
  } else {
    const cats = ["Padres","Docentes","Estudiantes"];
    bar.innerHTML = `
      <div class="stat-pill"><span>Total </span>${DATA.length}</div>
      ${cats.map(c => {
        const n = DATA.filter(i => i.categoria === c).length;
        return `<div class="stat-pill"><span>${CAT_META[c].emoji} </span>${n}</div>`;
      }).join("")}
    `;
  }
}

function setupTabs() {
  document.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeTab = btn.dataset.cat;
      const sw = document.getElementById("searchWrap");
      sw.style.display = activeTab === "todos" ? "" : "none";
      document.getElementById("searchInput").value = "";
      renderView();
    });
  });
}

function setupSearch() {
  const inp = document.getElementById("searchInput");
  if (inp) inp.addEventListener("input", renderView);
}

function renderView() {
  const root = document.getElementById("appRoot");
  const inp  = document.getElementById("searchInput");
  const q    = inp ? inp.value.toLowerCase().trim() : "";
  if (activeTab === "todos") {
    renderAll(root, q);
  } else {
    renderCategory(root, activeTab);
  }
}

function renderAll(root, q) {
  const filtered = q
    ? DATA.filter(i => i.nombre.toLowerCase().includes(q) || (i.descripcion||"").toLowerCase().includes(q))
    : DATA;
  if (!filtered.length) { root.innerHTML = emptyHTML("No se encontraron instructivos."); return; }
  const sorted = [...filtered].sort((a,b) => a.categoria.localeCompare(b.categoria) || a.nombre.localeCompare(b.nombre));
  root.innerHTML = `<div class="item-list">${sorted.map((item,i) => cardHTML(item, i+1, true)).join("")}</div>`;
}

function renderCategory(root, cat) {
  const meta = CAT_META[cat] || { emoji:"📋", label: cat };
  const web  = DATA.filter(i => i.categoria === cat && i.plataforma === "Web").sort((a,b) => a.nombre.localeCompare(b.nombre));
  const app  = DATA.filter(i => i.categoria === cat && i.plataforma === "App").sort((a,b) => a.nombre.localeCompare(b.nombre));
  root.innerHTML = `
    <div class="cat-section">
      <div class="cat-header">
        <span class="cat-emoji">${meta.emoji}</span>
        <span class="cat-title">${meta.label}</span>
        <span class="cat-count">${web.length + app.length} instructivos</span>
      </div>
      <div class="plat-grid">
        <div class="plat-col">
          <div class="plat-header"><span class="plat-badge web">🌐 WEB</span></div>
          ${listHTML(web)}
        </div>
        <div class="plat-col">
          <div class="plat-header"><span class="plat-badge app">📱 APP</span></div>
          ${listHTML(app)}
        </div>
      </div>
    </div>`;
}

function listHTML(items) {
  if (!items.length) return emptyHTML("Sin instructivos en esta sección.");
  return `<div class="item-list">${items.map((item,i) => cardHTML(item, i+1, false)).join("")}</div>`;
}

function cardHTML(item, num, showTags) {
  return `
    <a class="item-card" href="${esc(item.link)}" target="_blank" rel="noopener" style="animation-delay:${(num-1)*0.03}s">
      <div class="item-num">${num}</div>
      <div class="item-body">
        <span class="item-name">${esc(item.nombre)}</span>
        ${item.descripcion ? `<span class="item-desc">${esc(item.descripcion)}</span>` : ""}
      </div>
      ${showTags ? `
        <div class="item-tags">
          <span class="tag tag-cat">${esc(item.categoria)}</span>
          <span class="tag ${item.plataforma==="Web"?"tag-web":"tag-app"}">${item.plataforma==="Web"?"🌐":"📱"} ${esc(item.plataforma)}</span>
        </div>` : ""}
      <span class="item-arrow">→</span>
    </a>`;
}

function emptyHTML(msg) {
  return `<div class="empty"><span class="empty-icon">📂</span>${msg}</div>`;
}
function esc(s) {
  return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}

init();
