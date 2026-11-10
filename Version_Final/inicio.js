(() => {
  "use strict";
  const { C, $, reduced, fine, escape, photo, openImage, bindGallery } =
    window.SFIT;
  function city(id, variant = "campus") {
    let skyline = "",
      windows = "",
      bots = "";
    for (let i = 0; i < 32; i++) {
      const x = 20 + i * 30,
        h = 45 + ((i * 37) % 130),
        y = 295 - h;
      skyline += `<path d="M${x} 300V${y}h${17 + (i % 9)}v${300 - y}Z" fill="${i % 3 ? "#152a3a" : "#1b3546"}" stroke="#315268" stroke-width=".6"/>`;
      for (let j = 0; j < 5; j++)
        windows += `<path class="city-light" style="animation-delay:${i % 5}s" d="M${x + 5} ${y + 12 + j * 14}h4" stroke="${i % 6 === 0 ? "#fe7659" : "#67c9e3"}" opacity="${0.2 + (i % 4) * 0.12}" stroke-width="2"/>`;
    }
    for (let i = 0; i < 38; i++) {
      const x = 225 + ((i * 47) % 535),
        y = 425 + ((i * 29) % 130);
      bots += `<rect class="microbot" x="${x}" y="${y}" width="4" height="3" fill="#4cddff" opacity=".4" style="animation-delay:${i * 0.025}s"/>`;
    }
    const lab =
      variant === "robotics"
        ? `<g transform="translate(420 250)"><path d="M0 90 35 55 45 10 70 -10 95 10 80 45 55 60 65 95" fill="none" stroke="#62dbfa" stroke-width="9"/><circle cx="45" cy="10" r="12" fill="#0d2231" stroke="#75dfff"/><path d="M20 95h70l20 15H0Z" fill="#234a61"/><circle cx="70" cy="-10" r="7" fill="#fe7659"/></g>`
        : "";
    const wheel =
      variant === "engineering"
        ? `<g transform="translate(480 325)"><circle r="64" fill="#081925" stroke="#4cddff" stroke-width="4"/><circle r="45" fill="none" stroke="#fe7659" stroke-width="10" stroke-dasharray="60 12"/><circle r="25" fill="#1e465d" stroke="#4cddff"/><path d="M-95 80H95M-75 95H75" stroke="#4cddff" opacity=".5"/></g>`
        : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 650" role="img" aria-label="Ilustración original del campus tecnológico y el puente torii de San Fransokyo"><defs><linearGradient id="${id}-sky" x2="0" y2="1"><stop stop-color="#091621"/><stop offset="1" stop-color="#183446"/></linearGradient><linearGradient id="${id}-glass" x2="1" y2="1"><stop stop-color="#2d647d"/><stop offset="1" stop-color="#102e43"/></linearGradient><radialGradient id="${id}-fog"><stop stop-color="#67c4df" stop-opacity=".15"/><stop offset="1" stop-color="#67c4df" stop-opacity="0"/></radialGradient></defs><g opacity=".65">${skyline}${windows}</g><path d="M0 306Q220 265 500 307T1000 298V410H0Z" fill="#122936" opacity=".5"/><g stroke="#dd735b" fill="none" opacity=".8"><path d="M670 310V110M820 310V125" stroke-width="9"/><path d="M645 125 690 115 807 129 843 120M653 143 688 135 812 148 840 139" stroke-width="7"/><path d="M545 285Q667 200 674 140Q750 238 822 155Q850 222 990 296" stroke-width="2"/><path d="M530 303 990 318" stroke-width="7"/><path d="M590 262v42m30-65v66m30-111v111m55-128v130m30-104v105m30-112v112m30-140v141m55-93v95m30-60v62m30-39v40" stroke-width="1" opacity=".6"/></g><ellipse cx="530" cy="505" rx="350" ry="85" fill="#040b11" opacity=".6"/><g><path d="M154 409 490 286 865 433 535 589Z" fill="#173343" stroke="#3c647a"/><path d="M154 409v20L535 612V589ZM535 589v23L865 455v-22Z" fill="#0c1c28" stroke="#284657"/><path d="M190 411 492 307 826 433 534 566Z" fill="#0b1c28"/><path d="m203 432 285-100 305 117M267 461l284-109M344 498l282-112M430 538l273-121" fill="none" stroke="#30536a" stroke-width="1"/><path d="M448 293 558 252 669 300 560 348Z" fill="#315d75" stroke="#6eaac3"/><path d="M448 293v153l112 53V348Z" fill="#163a50" stroke="#3c7392"/><path d="M560 348v151l109-53V300Z" fill="url(#${id}-glass)" stroke="#4c829a"/><path d="M474 311v133m25-121v133m26-121v133M584 352v126m27-139v126m27-139v126" stroke="#5de1ff" stroke-width="2" opacity=".65"/><path d="M453 340 559 392 665 342M453 380 559 432 665 382M453 420 559 472 665 422" fill="none" stroke="#315e77"/><path d="M460 291 560 254 657 298 559 337Z" fill="#20465b"/><path d="M501 290 554 270 607 293 556 316Z" fill="#132b3c" stroke="#4cddff"/><path d="M550 273v-40m-20 50v-29m48 28v-20" stroke="#4cddff" opacity=".7"/><path d="M276 372 375 338 448 372 350 409Z" fill="#294f63" stroke="#57879c"/><path d="M276 372v66l74 37v-66Z" fill="#17384d" stroke="#345f76"/><path d="M350 409v66l98-43v-60Z" fill="#1d4359" stroke="#345f76"/><path d="M292 399 338 422m-46-8 46 23m29-15 61-26m-61 42 61-26" stroke="#5ad2ee" opacity=".65" stroke-width="3"/><path d="M670 384 737 359 797 386 730 415Z" fill="#305a70" stroke="#56869b"/><path d="M670 384v65l60 29v-63Z" fill="#15374c" stroke="#345f76"/><path d="M730 415v63l67-32v-60Z" fill="#244a60" stroke="#345f76"/><path d="M683 412 715 427m31 1 37-17m-37 30 37-17" stroke="#fe7659" opacity=".7" stroke-width="3"/><path d="M401 465 461 443 512 467 454 492Z" fill="#34596c" stroke="#56869b"/><path d="M401 465v40l53 25v-38ZM454 492v38l58-27v-36Z" fill="#173b50" stroke="#345f76"/><path d="M587 477 647 451 695 475 638 503Z" fill="#34596c" stroke="#56869b"/><path d="M587 477v35l51 25v-34ZM638 503v34l57-29v-33Z" fill="#173b50" stroke="#345f76"/><path d="M216 421v-36m0 5 10 6-10 7-10-6ZM780 449v-31m0 4 9 5-9 6-9-5Z" fill="#1c5356" stroke="#468d80"/><path d="M246 441v-25m0 2 8 6-8 6-8-6Z" fill="#1c5356" stroke="#468d80"/><path d="M511 551 557 530 584 543 540 565Z" fill="#4cddff" opacity=".15" stroke="#4cddff"/><text x="569" y="370" fill="#7ce5fc" font-size="10" font-family="monospace" transform="rotate(-25 569 370)">SFIT // 01</text>${bots}</g>${lab}${wheel}<ellipse class="fog" cx="520" cy="390" rx="450" ry="90" fill="url(#${id}-fog)"/><g fill="#4cddff" opacity=".6"><circle cx="180" cy="325" r="1"/><circle cx="920" cy="360" r="1"/><circle cx="700" cy="180" r="1"/></g></svg>`;
  }
  $("#hero-description").textContent = C.hero;
  $("#philosophy-intro").textContent = C.philosophyIntro;
  $("#hero-scene").innerHTML = city("hero");
  $("#campus-scene").innerHTML = city("map");
  const portal = document.createElement("button");
  portal.className = "hero-photo";
  portal.type = "button";
  portal.setAttribute("aria-label", "Ampliar imagen del campus");
  portal.innerHTML = `<span class="photo-plane">${photo(C.assets.campus, "Campus del SFIT", true)}<span class="photo-scan" aria-hidden="true"></span></span><span class="portal-caption">CAMPUS // TRANSMISIÓN VISUAL <b>↗</b></span><span class="portal-corner" aria-hidden="true">+</span>`;
  $("#hero-art").append(portal);
  $("#philosophy-content").innerHTML = C.philosophy
    .map(
      (p) =>
        `<article class="core reveal"><span class="icon">${p.icon}</span><small>${p.label}</small><h3>${p.title}</h3><p>${p.text}</p></article>`,
    )
    .join("");
  $("#values").innerHTML = C.values
    .map(
      (v, i) =>
        `<button class="value reveal" aria-expanded="false" data-value="${i}"><span>${v.icon}</span><strong>${v.name}</strong><small>EXPLORAR +</small><p hidden>${v.text}</p></button>`,
    )
    .join("");
  document.querySelectorAll("[data-value]").forEach((b) =>
    b.addEventListener("click", () => {
      const expanded = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", String(!expanded));
      b.querySelector("p").hidden = expanded;
      b.querySelector("small").textContent = expanded
        ? "EXPLORAR +"
        : "CERRAR −";
    }),
  );
  $("#stats").innerHTML =
    C.stats
      .map(
        (s) =>
          `<div class="stat"><strong>${s.prefix || ""}<span data-count="${s.value}">0</span>${s.suffix || ""}</strong><small>${s.label}</small></div>`,
      )
      .join("") +
    '<div class="stat plan"><strong>2026—2030</strong><small>PLAN ESTRATÉGICO / ACTIVO</small></div>';
  $("#hotspots").innerHTML = C.areas
    .map(
      (a, i) =>
        `<button class="hotspot" style="left:${a.x}%;top:${a.y}%" aria-label="${a.name}: ${a.lead}" aria-pressed="${i === 0}" data-area="${i}"></button>`,
    )
    .join("");
  const hotspotButtons = [...document.querySelectorAll(".hotspot")];
  // En móvil el SVG ocupa la parte superior del mapa; los nodos siguen sus coordenadas.
  function positionHotspots() {
    const map = $(".campus-map");
    const scene = $("#campus-scene");
    const scale =
      scene.getBoundingClientRect().height / map.getBoundingClientRect().height;
    hotspotButtons.forEach(
      (b, i) => (b.style.top = `${C.areas[i].y * scale}%`),
    );
  }
  function selectArea(i) {
    const a = C.areas[i];
    $("#hotspot-panel").innerHTML =
      `<small>ÁREA // 0${i + 1}</small><h3>${a.name}</h3><small>${a.lead}</small><p>${a.text}</p>`;
    hotspotButtons.forEach((b, j) =>
      b.setAttribute("aria-pressed", String(i === j)),
    );
  }
  hotspotButtons.forEach((b, i) => {
    b.addEventListener("click", () => selectArea(i));
    b.addEventListener("focus", () => selectArea(i));
    if (fine) b.addEventListener("mouseenter", () => selectArea(i));
  });
  selectArea(0);
  positionHotspots();
  addEventListener("resize", positionHotspots);
  $("#foda").innerHTML = C.foda
    .map(
      (f, i) =>
        `<article class="diagnostic reveal ${f.scope === "EXTERNO" ? "external" : ""}"><span>${f.code}</span><div><button aria-expanded="false" data-diagnostic="${i}"><h3>${f.name}</h3><small>${f.scope} +</small></button><p>${f.text}</p><p class="detail" hidden>${f.detail}</p></div></article>`,
    )
    .join("");
  document.querySelectorAll("[data-diagnostic]").forEach((b) =>
    b.addEventListener("click", () => {
      const on = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", String(!on));
      b.parentElement.querySelector(".detail").hidden = on;
    }),
  );
  $("#goals").innerHTML = C.goals
    .map(
      (g) =>
        `<article class="goal reveal"><small>${g.phase}</small><div class="year">${g.year}</div><div class="number">${g.prefix || ""}<span data-count="${g.value}">0</span>${g.suffix}</div><p class="metric">${g.metric}</p><h3>${g.title}</h3><p>${g.text}</p></article>`,
    )
    .join("");
  $("#strategies").innerHTML = C.strategies
    .map(
      (s) =>
        `<article class="strategy-card reveal"><span class="code">${s.code}</span><div class="relation">${s.link}</div><h3>${s.title}</h3><p>${s.text}</p><small>↗ ${s.action}</small></article>`,
    )
    .join("");
  $("#timeline").innerHTML =
    '<div class="timeline-fill"></div>' +
    C.phases
      .map(
        (p, i) =>
          `<article class="phase reveal"><span class="step">0${i + 1}</span><div><small>${p.date}</small><h3>${p.name}</h3><p class="owner">${p.lead}</p><div class="budget"><small>PRESUPUESTO</small><strong>${p.budget}</strong><span>${p.budgetNote || ""}</span></div></div><div><small>${p.strategy}</small><p>${p.action}</p><p class="result">INDICADOR // ${p.deliverable}</p></div></article>`,
      )
      .join("");
  $("#execution-process").innerHTML =
    `<p class="eyebrow">${escape(C.ui.roadmapLabel)}</p><div class="execution-steps">${C.process.map((p, i) => `<div class="execution-step"><span>0${i + 1}</span><strong>${escape(p)}</strong></div>`).join("")}</div><p class="process-note">${escape(C.ui.roadmapNote)}</p>`;
  C.guides.forEach((g, i) => ($(`#guide-${i + 1}`).textContent = g));
  $("#gallery").innerHTML = C.gallery
    .map(
      (g, i) =>
        `<button class="gallery-item reveal" data-gallery="${i}" aria-label="Ampliar ${g.title}"><div class="gallery-art">${photo(g.image, g.alt)}<span class="gallery-crosshair" aria-hidden="true">+</span></div><div class="gallery-info"><small>${g.label}</small><strong>${g.title}</strong><span>↗</span></div></button>`,
    )
    .join("");
  bindGallery();
  portal.addEventListener("click", () =>
    openImage(C.assets.campus, C.gallery[0].title),
  );
  const sections = [
    "filosofia",
    "panorama",
    "horizonte",
    "estrategia",
    "accion",
  ];
  $("#progress-nav").innerHTML = sections
    .map(
      (s, i) =>
        `<a href="#${s}" aria-label="Estación ${i + 1}: ${s}"><span>0${i + 1} // ${s.toUpperCase()}</span></a>`,
    )
    .join("");
  let scrollPending = false;
  function scrollUpdate() {
    scrollPending = false;
    let active = -1;
    sections.forEach((id, i) => {
      if ($("#" + id).getBoundingClientRect().top < innerHeight * 0.5)
        active = i;
    });
    document.querySelectorAll(".progress-nav a").forEach((a, i) => {
      a.classList.toggle("active", i === active);
      if (i === active) a.setAttribute("aria-current", "step");
      else a.removeAttribute("aria-current");
    });
    const t = $("#timeline"),
      r = t.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (innerHeight * 0.65 - r.top) / r.height));
    $(".timeline-fill").style.transform = `scaleY(${p})`;
    const phases = [...document.querySelectorAll(".phase")];
    let current = 0;
    phases.forEach((el, i) => {
      if (el.getBoundingClientRect().top < innerHeight * 0.65) current = i;
    });
    phases.forEach((el, i) => el.classList.toggle("current", i === current));
  }
  addEventListener(
    "scroll",
    () => {
      if (!scrollPending) {
        scrollPending = true;
        requestAnimationFrame(scrollUpdate);
      }
    },
    { passive: true },
  );
  scrollUpdate();
})();
