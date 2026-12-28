const TRANSLATIONS = {
  es: {
    page_title: "Neyer Olmos — Software Engineer · Full-Stack, Offline-First & AI QA",
    skip: "Saltar al contenido",
    nav_featured: "Destacados",
    nav_projects: "Proyectos",
    nav_approach: "Ingeniería & QA",
    nav_stack: "Stack",
    nav_contact: "Contacto",
    nav_cta: "Contactar",
    hero_status: "Disponible para roles remotos · Full-Stack · AI QA · SDET",
    hero_title: "Ingeniero de Software enfocado en sistemas Full-Stack, arquitectura Offline-First y AI Quality Automation.",
    hero_lead: "Construyo productos resilientes de extremo a extremo — desde plataformas POS/KDS en tiempo real (Flutter, Go, PostgreSQL) hasta pipelines multi-agente con LLMs y suites determinísticas de evaluación con DeepEval, RAGAS y Playwright.",
    hero_btn_projects: "Ver Casos de Estudio",
    hero_btn_demo: "▶ Probar ZumaPOS en Vivo",
    panel_title: "Evidencia Verificable",
    proof_1: "<strong>Tasa de alucinación (v2_hardened)</strong> en Zuma AI Copilot, reducida desde 100% en baseline con bloqueo de prompt injection.",
    proof_2: "<strong>Apps y dashboards interactivos en vivo</strong> listos para probar sin instalar servidores: ZumaPOS, AI QA Scorecard, Serie B y AgroTracker.",
    proof_3: "<strong>Tool Correctness & RAG Hit@3</strong> validados con DeepEval, RAGAS y CI/CD de costo $0 en modo replay.",
    proof_4: "<strong>Stacks en producción y prototipos:</strong> Flutter, TypeScript, Python, Go, C#/.NET y Angular.",
    featured_eyebrow: "Proyectos Estrella · Casos de Estudio",
    featured_title: "Sistemas de ingeniería profunda y pruebas en vivo",
    featured_sub: "Aunque los backends y apps nativas corren en infraestructura local o privada, cada sistema estrella incluye arquitectura verificable, métricas reales y simuladores interactivos listos para reclutadores.",
    badge_live_demos: "2 Demos en Vivo",
    zuma_summary: "Sistema híbrido de Punto de Venta (POS) y visualizador de cocina (KDS) capaz de operar 100% autónomo en red local sin internet (WebSockets LAN <10ms) y sincronizar hacia la nube vía Transactional Outbox. Integra un pipeline multi-agente multimodal (Gemini 2.5 Flash + LangGraph + ChromaDB RAG) que digitaliza menús y facturas en <2 minutos, validado por una pirámide de AI QA de 5 capas.",
    zuma_kpi1: "Trayectoria ordenada en 4 agentes LangGraph",
    zuma_kpi2: "ChromaDB + BM25 en 11 consultas evaluadas",
    zuma_kpi3_label: "Defensa Prompt Injection",
    zuma_kpi3: "Ataques indirectos en imagen bloqueados y auditados",
    zuma_kpi4_label: "Consistencia N=5",
    zuma_kpi4: "Exactitud de precios Bs. y estabilidad de tools",
    zuma_btn_pos: "▶ Abrir Simulador POS / KDS",
    zuma_btn_qa: "📊 Ver Scorecard AI QA",
    zuma_btn_cs: "Caso de Estudio Completo →",
    zuma_diag_title: "Arquitectura del Sistema",
    tbl_metric: "Métrica A/B",
    tbl_pass: "Pass Rate QA Global",
    tbl_hallu: "Alucinación (menor es mejor)",
    tbl_inj: "Defensa Prompt Injection",
    atg_diag_title: "Pipeline LLM-in-the-Loop",
    atg_summary: "Herramienta CLI en TypeScript diseñada para demostrar patrones robustos de ingeniería sobre sistemas no determinísticos: recibe una especificación OpenAPI, genera suites de prueba con Claude bajo contratos JSON Schema estrictos, ejecuta contra APIs reales con Playwright y clasifica cada fallo mediante una segunda pasada LLM-as-a-Judge.",
    atg_b1: "<strong>Salida LLM como entrada no confiable:</strong> cada respuesta se valida con esquemas determinísticos antes de ejecutarse.",
    atg_b2: "<strong>Llamadas pequeñas y especializadas:</strong> prompts por endpoint para cubrir <em>happy paths</em>, casos borde y entradas adversarias.",
    atg_b3: "<strong>Juez, no oráculo:</strong> el segundo modelo clasifica fallos entre <code>TEST_BUG</code> (flakiness/expectativa errónea) y <code>PRODUCT_BUG</code> (defecto real).",
    atg_btn_report: "Ver Ejemplo de Reporte Triage",
    btn_repo: "Ver Repositorio en GitHub ↗",
    btn_live: "▶ Abrir App en Vivo ↗",
    projects_eyebrow: "Portafolio Técnico",
    projects_title: "Apps en vivo, SaaS multiplataforma y sistemas empresariales",
    flt_all: "Todos",
    flt_live: "Apps en Vivo",
    tag_private: "Repo Privado",
    vf_desc: "Monorepo SaaS multiplataforma donde creadores de contenido pegan un guion, eligen estilo, voz y formato y obtienen un video listo para publicar en Web, Windows y Android desde una sola base Flutter, respaldado por FastAPI, Celery, Alembic, Docker y Fly.io.",
    vf_btn_arch: "Ver Arquitectura del Monorepo",
    sv_desc: "Aplicación web pública mobile-first sin dependencias pesadas para verificar de forma instantánea si billetes de Bs10, Bs20 o Bs50 de la Serie B mantienen valor legal según el comunicado oficial BCB CP9/2026 del Banco Central de Bolivia.",
    agro_desc: "Aplicación web progresiva ligera con arquitectura CSS/JS nativa sin dependencias externas, diseñada para gestión rápida de cultivos, registro de aplicaciones en campo y bitácora histórica en dispositivos móviles con conectividad limitada.",
    cold_desc: "Sistema web de diagramación colaborativa en tiempo real con arquitectura cliente-servidor desacoplada: frontend reactivo en Angular/TypeScript sincronizado mediante eventos bidireccionales sobre Express y Socket.io.",
    ent_desc: "Dos suites empresariales completas para gestión financiera y contable, construidas con separación limpia entre clientes SPA en Angular/TypeScript y backends REST API robustos en ASP.NET / C# con respaldo automatizado SQL.",
    zuma_grid_desc: "Acceso directo a los dos entornos interactivos de Zuma: el simulador multi-rol Caja/Cocina/Garzón (sincronizado entre pestañas con BroadcastChannel) y el tablero de evaluación DeepEval + RAGAS con trazas LangGraph.",
    zuma_grid_pos: "▶ Simulador POS/KDS",
    zuma_grid_qa: "📊 QA Scorecard",
    app_eyebrow: "Principios de Ingeniería",
    app_title: "Cómo diseño software y valido sistemas con IA",
    p1_title: "Contratos determinísticos sobre LLMs",
    p1_desc: "Trato la salida de cualquier modelo como entrada no confiable: validación por JSON Schema/Pydantic, métricas de retrieval (Hit@3, MRR), evaluación LLM-as-a-Judge con DeepEval/RAGAS y pruebas adversarias de prompt injection.",
    p2_title: "Arquitectura Offline-First y Multi-Tenant",
    p2_desc: "Diseño sistemas que no fallan cuando cae la red: sincronización LAN en milisegundos, Transactional Outbox hacia la nube, aislamiento con PostgreSQL Row Level Security (RLS), UUIDv4 y borrado lógico auditable.",
    p3_title: "Calidad automatizada en CI/CD",
    p3_desc: "Priorizo pipelines reproducibles y económicos: pruebas unitarias e integración en cada PR, modo replay de costo $0 para gates de IA, benchmarks A/B de prompts y reportes claros para ingeniería y negocio.",
    stack_eyebrow: "Capacidades Técnicas",
    stack_title: "Stack utilizado en proyectos reales",
    st_ai: "AI & QA Automation",
    st_be: "Backend & Data",
    st_fe: "Frontend & Cross-Platform",
    st_ops: "DevOps & Architecture",
    cnt_eyebrow: "Contacto Directo",
    cnt_title: "¿Buscas un ingeniero Full-Stack o AI QA / SDET?",
    cnt_desc: "Disponible para entrevistas técnicas, demostraciones en vivo de ZumaPOS y AI QA Evaluation Pipelines, y roles remotos o híbridos.",
    cnt_copy: "Copiar correo",
    toast_copied: "Correo copiado: neyerolmos@gmail.com",
    footer_note: "Publicado en GitHub Pages"
  },
  en: {
    page_title: "Neyer Olmos — Software Engineer · Full-Stack, Offline-First & AI QA",
    skip: "Skip to content",
    nav_featured: "Featured",
    nav_projects: "Projects",
    nav_approach: "Engineering & QA",
    nav_stack: "Stack",
    nav_contact: "Contact",
    nav_cta: "Get in Touch",
    hero_status: "Open to remote roles · Full-Stack · AI QA · SDET",
    hero_title: "Software Engineer building Full-Stack, Offline-First systems and AI Quality Automation.",
    hero_lead: "I engineer resilient end-to-end products — from real-time POS/KDS platforms (Flutter, Go, PostgreSQL) to multimodal LLM pipelines and deterministic evaluation suites powered by DeepEval, RAGAS, and Playwright.",
    hero_btn_projects: "Explore Case Studies",
    hero_btn_demo: "▶ Launch ZumaPOS Live Demo",
    panel_title: "Verifiable Proof",
    proof_1: "<strong>Hallucination rate (v2_hardened)</strong> on Zuma AI Copilot, reduced from 100% baseline with indirect prompt-injection defense.",
    proof_2: "<strong>Interactive live apps & dashboards</strong> ready to test right in the browser: ZumaPOS, AI QA Scorecard, Serie B, and AgroTracker.",
    proof_3: "<strong>Tool Correctness & RAG Hit@3</strong> verified via DeepEval, RAGAS, and $0-cost replay-mode CI quality gates.",
    proof_4: "<strong>Hands-on across 6+ stacks:</strong> Flutter, TypeScript, Python, Go, C#/.NET, and Angular.",
    featured_eyebrow: "Flagship Engineering · Case Studies",
    featured_title: "Deep systems engineering with live interactive proof",
    featured_sub: "Even for systems whose native apps or backends run locally or in private repos, each flagship project provides architecture blueprints, real evaluation metrics, and live browser simulators for recruiters.",
    badge_live_demos: "2 Live Demos",
    zuma_summary: "Hybrid Point of Sale (POS) and Kitchen Display System (KDS) built to run 100% offline on local networks (LAN WebSockets <10ms) and sync asynchronously via Transactional Outbox. Includes a 4-agent multimodal onboarding pipeline (Gemini 2.5 Flash + LangGraph + ChromaDB RAG) validated by a 5-layer AI QA pyramid.",
    zuma_kpi1: "Ordered 4-agent LangGraph tool trajectory",
    zuma_kpi2: "ChromaDB + BM25 across 11 evaluated queries",
    zuma_kpi3_label: "Prompt Injection Defense",
    zuma_kpi3: "Indirect image override attacks blocked & logged",
    zuma_kpi4_label: "N=5 Consistency",
    zuma_kpi4: "Exact price parity and tool trajectory stability",
    zuma_btn_pos: "▶ Launch POS / KDS Simulator",
    zuma_btn_qa: "📊 Open AI QA Scorecard",
    zuma_btn_cs: "Read Full Case Study →",
    zuma_diag_title: "System Architecture",
    tbl_metric: "A/B Metric",
    tbl_pass: "Overall QA Pass Rate",
    tbl_hallu: "Hallucination Rate (lower is better)",
    tbl_inj: "Prompt Injection Defense",
    atg_diag_title: "LLM-in-the-Loop Pipeline",
    atg_summary: "TypeScript CLI built to demonstrate disciplined engineering around non-deterministic LLMs: parses an OpenAPI spec, synthesizes happy-path/edge/adversarial tests with Claude under strict JSON schemas, runs them via Playwright, and triages failures using a second LLM-as-a-Judge pass.",
    atg_b1: "<strong>LLM output as untrusted input:</strong> every generated test payload passes strict JSON-schema validation before execution.",
    atg_b2: "<strong>Small, focused prompts:</strong> per-endpoint synthesis for reliable happy-path, boundary, and adversarial API coverage.",
    atg_b3: "<strong>Judge, not oracle:</strong> second-pass triage classifies failures into <code>TEST_BUG</code> (flaky/bad assertion) vs <code>PRODUCT_BUG</code> (real defect).",
    atg_btn_report: "View Sample Triage Report",
    btn_repo: "View GitHub Repository ↗",
    btn_live: "▶ Open Live App ↗",
    projects_eyebrow: "Technical Portfolio",
    projects_title: "Live web apps, cross-platform SaaS & enterprise suites",
    flt_all: "All",
    flt_live: "Live Apps",
    tag_private: "Private Repo",
    vf_desc: "Cross-platform AI video generation SaaS monorepo: creators paste a script, choose style/voice/aspect ratio, and receive a publishable video across Web, Windows, and Android from one Flutter codebase backed by FastAPI, Celery, Alembic, Docker, and Fly.io.",
    vf_btn_arch: "Inspect Monorepo Architecture",
    sv_desc: "Zero-dependency mobile-first civic web app enabling instant verification of Bolivian Bs10, Bs20, and Bs50 Serie B banknotes against Central Bank of Bolivia (BCB CP9/2026) legal tender rules.",
    agro_desc: "Lightweight zero-dependency mobile web application for crop tracking, field application logging, and historical farm records built to stay fast on low-connectivity devices.",
    cold_desc: "Real-time multi-user collaborative diagramming web application with a decoupled Angular/TypeScript frontend and Express + Socket.io event server.",
    ent_desc: "Two full-stack enterprise financial and accounting platforms pairing Angular/TypeScript SPA frontends with ASP.NET / C# REST Web APIs and automated SQL backup tooling.",
    zuma_grid_desc: "Direct access to both live Zuma environments: the multi-role POS/KDS/Waiter simulator (with cross-tab BroadcastChannel sync) and the DeepEval + RAGAS evaluation dashboard with LangGraph traces.",
    zuma_grid_pos: "▶ POS/KDS Simulator",
    zuma_grid_qa: "📊 QA Scorecard",
    app_eyebrow: "Engineering Principles",
    app_title: "How I architect software & validate AI systems",
    p1_title: "Deterministic contracts over LLMs",
    p1_desc: "I treat model output as untrusted input: strict JSON Schema/Pydantic validation, retrieval telemetry (Hit@3, MRR), LLM-as-a-Judge suites (DeepEval/RAGAS), and adversarial prompt-injection defenses.",
    p2_title: "Offline-First & Multi-Tenant resilience",
    p2_desc: "I build software that survives unreliable networks: sub-10ms LAN sync, Transactional Outbox cloud convergence, PostgreSQL Row Level Security (RLS), UUIDv4 identifiers, and auditable soft-deletes.",
    p3_title: "Automated CI/CD quality gates",
    p3_desc: "I favor fast, repeatable, low-cost pipelines: automated unit/integration tests on every PR, $0 replay-mode AI evaluation gates, versioned prompt A/B benchmarks, and executive-ready scorecards.",
    stack_eyebrow: "Technical Capabilities",
    stack_title: "Production & portfolio tech stack",
    st_ai: "AI & QA Automation",
    st_be: "Backend & Data",
    st_fe: "Frontend & Cross-Platform",
    st_ops: "DevOps & Architecture",
    cnt_eyebrow: "Direct Contact",
    cnt_title: "Hiring for Full-Stack or AI QA / SDET roles?",
    cnt_desc: "Available for technical interviews, live walkthroughs of ZumaPOS & AI QA Evaluation Pipelines, and remote or hybrid engineering roles.",
    cnt_copy: "Copy email",
    toast_copied: "Email copied: neyerolmos@gmail.com",
    footer_note: "Hosted on GitHub Pages"
  }
};

const MODALS = {
  "ai-test-gen-report": {
    title: {
      es: "ai-test-generator · Ejemplo de Reporte Triage (LLM-as-a-Judge)",
      en: "ai-test-generator · Sample Triage Report (LLM-as-a-Judge)"
    },
    html: {
      es: `
        <p style="margin-top:0;color:var(--text-secondary);font-size:0.9rem;">
          Ejemplo de salida generada contra un API OpenAPI real: Playwright ejecuta los casos sintetizados por Claude y el juez clasifica cada fallo para que CI solo falle con <code>exit code 1</code> ante defectos reales del producto (<code>PRODUCT_BUG</code>).
        </p>
        <div class="code-block"># API Regression Report — petstore.yaml

| Metric              | Count |
|---------------------|-------|
| Endpoints Analyzed  | 1     |
| Generated Tests     | 6     |
| Passed              | 4     |
| PRODUCT_BUG         | 1     |
| TEST_BUG (triaged)  | 1     |

## Finding #1 — [PRODUCT_BUG] POST /pet accepts negative ID & empty name
- Expected: 400 Bad Request (per OpenAPI schema constraints)
- Actual:   200 OK { "id": -42, "name": "" }
- Judge Reasoning: Request strictly matches invalid boundary case defined by
  OpenAPI contract; server failed input validation. -> Real API defect.

## Finding #2 — [TEST_BUG] GET /pet/999999 status assertion mismatch
- Expected: 404 Not Found with JSON { "code": 1 }
- Actual:   404 Not Found with plain-text body "Pet not found"
- Judge Reasoning: HTTP 404 semantics are correct; generated test over-specified
  an undocumented JSON error envelope. -> Test assertion issue.

$ echo $?
1  # Non-zero exit because 1 PRODUCT_BUG was confirmed</div>
        <div style="margin-top:1rem;display:flex;gap:0.6rem;flex-wrap:wrap;">
          <a class="btn btn-sm btn-primary" href="https://github.com/NeyerOlmos/ai-test-generator" target="_blank" rel="noopener noreferrer">Abrir Repositorio en GitHub ↗</a>
        </div>
      `,
      en: `
        <p style="margin-top:0;color:var(--text-secondary);font-size:0.9rem;">
          Sample output produced against an OpenAPI endpoint: Playwright executes Claude-synthesized tests and the second-pass judge classifies failures so CI exits with <code>code 1</code> only on confirmed <code>PRODUCT_BUG</code> findings.
        </p>
        <div class="code-block"># API Regression Report — petstore.yaml

| Metric              | Count |
|---------------------|-------|
| Endpoints Analyzed  | 1     |
| Generated Tests     | 6     |
| Passed              | 4     |
| PRODUCT_BUG         | 1     |
| TEST_BUG (triaged)  | 1     |

## Finding #1 — [PRODUCT_BUG] POST /pet accepts negative ID & empty name
- Expected: 400 Bad Request (per OpenAPI schema constraints)
- Actual:   200 OK { "id": -42, "name": "" }
- Judge Reasoning: Request tests a valid boundary violation per OpenAPI spec;
  server returned 200 without input validation. -> Real product defect.

## Finding #2 — [TEST_BUG] GET /pet/999999 error envelope mismatch
- Expected: 404 Not Found with JSON { "code": 1 }
- Actual:   404 Not Found with plain-text body "Pet not found"
- Judge Reasoning: 404 status is correct; generated test over-specified
  an undocumented response body format. -> Test bug, not product defect.

$ echo $?
1  # Non-zero exit because 1 PRODUCT_BUG was confirmed</div>
        <div style="margin-top:1rem;display:flex;gap:0.6rem;flex-wrap:wrap;">
          <a class="btn btn-sm btn-primary" href="https://github.com/NeyerOlmos/ai-test-generator" target="_blank" rel="noopener noreferrer">Open GitHub Repository ↗</a>
        </div>
      `
    }
  },
  "videoforge-arch": {
    title: {
      es: "VideoForge · Arquitectura de Monorepo (Repo Privado)",
      en: "VideoForge · Monorepo Architecture (Private Repo)"
    },
    html: {
      es: `
        <p style="margin-top:0;color:var(--text-secondary);font-size:0.9rem;">
          SaaS de generación de video con IA en desarrollo privado. Diseñado desde el inicio como un monorepo limpio con separación entre API HTTP, workers asíncronos, cliente multiplataforma Flutter e infraestructura reproducible.
        </p>
        <div class="code-block">videoforge/
├── api/                    # Python 3.11 + FastAPI backend
│   ├── src/videoforge/     # Lógica de dominio y endpoints REST
│   ├── tests/              # Unit + integration tests (TDD)
│   ├── alembic/            # Migraciones versionadas de base de datos
│   └── pyproject.toml
├── workers/                # Celery workers para renderizado/generación asíncrona
├── app/                    # Flutter monorepo (Web + Windows + Android)
├── infra/                  # docker-compose.dev.yml, Dockerfiles, fly.api.toml, fly.worker.toml
├── docs/                   # ADRs y especificación OpenAPI autogenerada
└── .github/workflows/      # CI: lint + test + build en cada PR</div>
        <p style="margin:0.85rem 0 0;color:var(--text-muted);font-size:0.84rem;">
          El código fuente es privado; disponible para revisión arquitectónica guiada durante entrevistas técnicas.
        </p>
      `,
      en: `
        <p style="margin-top:0;color:var(--text-secondary);font-size:0.9rem;">
          Private AI video generation SaaS monorepo architected from day one with clear boundaries between HTTP API, asynchronous rendering workers, single-codebase Flutter clients, and containerized deployment.
        </p>
        <div class="code-block">videoforge/
├── api/                    # Python 3.11 + FastAPI backend
│   ├── src/videoforge/     # Domain services & REST endpoints
│   ├── tests/              # Unit + integration tests (TDD)
│   ├── alembic/            # Versioned database migrations
│   └── pyproject.toml
├── workers/                # Celery distributed async workers
├── app/                    # Flutter monorepo (Web + Windows + Android)
├── infra/                  # docker-compose.dev.yml, Dockerfiles, fly.api.toml, fly.worker.toml
├── docs/                   # Architecture Decision Records & generated OpenAPI
└── .github/workflows/      # CI: lint + test + build on every PR</div>
        <p style="margin:0.85rem 0 0;color:var(--text-muted);font-size:0.84rem;">
          Source code is private; happy to walk through architecture decisions and live tests during technical interviews.
        </p>
      `
    }
  }
};

let currentLang = "es";

function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get("lang");
  if (queryLang === "en" || queryLang === "es") return queryLang;
  const saved = localStorage.getItem("portfolio_lang");
  if (saved === "en" || saved === "es") return saved;
  return "es";
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("portfolio_lang", lang);
  document.documentElement.lang = lang;
  const dict = TRANSLATIONS[lang];
  document.title = dict.page_title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      if (dict[key].includes("<")) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.textContent = lang === "es" ? "EN" : "ES";
    langBtn.setAttribute(
      "aria-label",
      lang === "es" ? "Switch to English" : "Cambiar a Español"
    );
  }
}

function initTheme() {
  const saved = localStorage.getItem("portfolio_theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  setTheme(theme);
}

function setTheme(theme) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  localStorage.setItem("portfolio_theme", theme);
  const icon = document.getElementById("themeIcon");
  if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function setupFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("#projectsGrid .project-card");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));

      cards.forEach((card) => {
        const cats = (card.getAttribute("data-categories") || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.hidden = !show;
      });
    });
  });
}

function setupModals() {
  const backdrop = document.getElementById("modalBackdrop");
  const titleEl = document.getElementById("modalTitle");
  const contentEl = document.getElementById("modalContent");
  const closeBtn = document.getElementById("modalCloseBtn");
  let lastFocused = null;

  function openModal(id) {
    const spec = MODALS[id];
    if (!spec || !backdrop) return;
    lastFocused = document.activeElement;
    titleEl.textContent = spec.title[currentLang];
    contentEl.innerHTML = spec.html[currentLang];
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  document.querySelectorAll("[data-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.getAttribute("data-modal"));
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initTheme();
  applyLanguage(detectInitialLang());
  setupFilters();
  setupModals();

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "es" ? "en" : "es");
    });
  }

  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      setTheme(isDark ? "light" : "dark");
    });
  }

  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("neyerolmos@gmail.com");
      } catch (_) {
        const tmp = document.createElement("input");
        tmp.value = "neyerolmos@gmail.com";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      showToast(TRANSLATIONS[currentLang].toast_copied);
    });
  }
});
