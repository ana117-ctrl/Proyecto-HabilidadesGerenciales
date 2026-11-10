/* Mejoras progresivas: las funciones originales siguen siendo la fuente de verdad.
   Este módulo añade navegación y controles, sin duplicar productos ni folios. */
(() => {
  "use strict";
  const { C, escape: esc, openImage } = window.SFIT;
  const $ = (selector) => document.querySelector(selector);
  const page = document.body.dataset.page;

  // Navegación interna: acceso directo a cada bloque, sin introducciones adicionales.
  const chapters = {
    inicio: [
      ["campus", "Campus"],
      ["filosofia", "Filosofía"],
      ["panorama", "FODA"],
      ["horizonte", "Objetivos"],
      ["estrategia", "Estrategias"],
      ["accion", "Plan de acción"],
    ],
    organizacion: [
      ["org-structure", "Organigrama"],
      ["org-areas", "Áreas"],
      ["org-team", "Responsabilidades"],
      ["equipo", "Equipo"],
    ],
    trabajo: [
      ["culture", "Cultura"],
      ["leadership", "Liderazgo"],
      ["communication", "Comunicación"],
      ["team-drive", "Motivación"],
      ["teamwork", "Colaboración"],
    ],
    compromiso: [
      ["standards", "Estándares"],
      ["results", "Indicadores"],
      ["improvement", "Mejora continua"],
    ],
  };
  const links = chapters[page];
  if (links) {
    const nav = document.createElement("nav");
    nav.className = "chapter-nav";
    nav.setAttribute("aria-label", "Contenido de esta página");
    nav.innerHTML =
      '<span class="nav-label">EXPLORA SFIT</span>' +
      links.map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`).join("");
    if (page === "inicio") $(".hero").after(nav);
    else $("#contenido").prepend(nav);
  }

  if (page === "inicio") {
    const stamp = document.createElement("div");
    stamp.className = "hero-stamp";
    stamp.innerHTML =
      "<span>PLAN ESTRATÉGICO</span><strong>2026—2030</strong><p>Innovación con propósito.<br>Impacto humano.</p>";
    $(".hero").append(stamp);
    const view = document.createElement("button");
    view.type = "button";
    view.className = "hero-view";
    view.textContent = "Conoce el campus ↗";
    view.addEventListener("click", () =>
      openImage(C.assets.campus, C.gallery[0].title),
    );
    $(".hero").append(view);

    // Alternativa textual a los puntos del mapa: útil en pantallas táctiles y teclado.
    const selectors = document.createElement("div");
    selectors.className = "campus-selectors";
    selectors.setAttribute("role", "group");
    selectors.setAttribute("aria-label", "Seleccionar área del campus");
    selectors.innerHTML = C.areas
      .map(
        (area, i) =>
          `<button type="button" data-campus-area="${i}" aria-pressed="${i === 0}" aria-controls="hotspot-panel">${esc(area.name)}</button>`,
      )
      .join("");
    $(".campus-map").after(selectors);
    const nodes = [...document.querySelectorAll("[data-area]")];
    selectors
      .querySelectorAll("button")
      .forEach((button) =>
        button.addEventListener("click", () =>
          nodes[Number(button.dataset.campusArea)].click(),
        ),
      );
    const sync = () =>
      selectors
        .querySelectorAll("button")
        .forEach((button, i) =>
          button.setAttribute(
            "aria-pressed",
            nodes[i].getAttribute("aria-pressed"),
          ),
        );
    const observer = new MutationObserver(sync);
    nodes.forEach((node) =>
      observer.observe(node, {
        attributes: true,
        attributeFilter: ["aria-pressed"],
      }),
    );
  }

  document.querySelectorAll(".module-card").forEach((card, i) => {
    const number = document.createElement("span");
    number.className = "card-number";
    number.setAttribute("aria-hidden", "true");
    number.textContent = String(i + 1).padStart(2, "0") + " / SFIT";
    card.prepend(number);
  });

  const progress = document.createElement("div");
  progress.className = "reading-progress";
  progress.setAttribute("aria-hidden", "true");
  $(".header").append(progress);
  const top = document.createElement("button");
  top.className = "back-top";
  top.type = "button";
  top.hidden = true;
  top.setAttribute("aria-label", "Volver al principio");
  top.textContent = "↑";
  top.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: document.documentElement.classList.contains("motion-stopped")
        ? "instant"
        : "smooth",
    });
    $(".brand").focus({ preventScroll: true });
  });
  document.body.append(top);
  let scheduled = false;
  function updatePosition() {
    scheduled = false;
    const distance = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${distance > 0 ? Math.min(1, scrollY / distance) : 0})`;
    top.hidden = scrollY < 700;
    if (links) {
      let active = links[0][0];
      links.forEach(([id]) => {
        if ($("#" + id)?.getBoundingClientRect().top < 210) active = id;
      });
      document.querySelectorAll(".chapter-nav a").forEach((a) => {
        if (a.hash === "#" + active) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }
  }
  addEventListener(
    "scroll",
    () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(updatePosition);
      }
    },
    { passive: true },
  );
  addEventListener("resize", updatePosition);
  updatePosition();

  // Cerrar el menú al salir de él; mantener navegación y foco previsibles.
  const menu = $(".menu-toggle"),
    navigation = $("#site-navigation");
  document.addEventListener("click", (event) => {
    if (
      !event.target.closest(".header") &&
      menu.getAttribute("aria-expanded") === "true"
    ) {
      menu.setAttribute("aria-expanded", "false");
      navigation.classList.remove("menu-open");
    }
  });
  navigation.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menu.setAttribute("aria-expanded", "false");
      navigation.classList.remove("menu-open");
      menu.focus();
    }
  });

  // Recordar únicamente la preferencia visual, sin datos del formulario.
  const motion = $(".motion-controls button");
  if (motion) {
    try {
      if (
        localStorage.getItem("sfit-motion") === "paused" &&
        motion.getAttribute("aria-pressed") !== "true"
      )
        motion.click();
    } catch {}
    motion.addEventListener("click", () => {
      try {
        localStorage.setItem(
          "sfit-motion",
          motion.getAttribute("aria-pressed") === "true" ? "paused" : "active",
        );
      } catch {}
    });
  }
})();
