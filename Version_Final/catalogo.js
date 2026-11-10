(() => {
  const { escape: e } = window.SFIT;
  const products = [
    [
      "Armadura de Baymax",
      "Armaduras",
      "Armadura_Baymax.jpg",
      18900,
      "La armadura roja que transforma a Baymax en parte del equipo de Hiro. En la película incorpora vuelo y protección.",
      "Representación conceptual de la armadura; diseño rojo inspirado en Baymax.",
    ],
    [
      "Traje de Fred",
      "Armaduras",
      "Armadura_Fred.jpg",
      12900,
      "El traje de criatura con el que Fred se une a los héroes de San Fransokyo. Su aspecto refleja su entusiasmo por los monstruos y los superhéroes.",
      "Representación del traje de Fred y de su silueta de criatura.",
    ],
    [
      "Bolsa química de Honey Lemon",
      "Química",
      "Bolsa_HoneyLemon.jpg",
      6900,
      "La bolsa de Honey Lemon lleva su talento para la química al trabajo del equipo y permite crear sus características esferas.",
      "Representación de la bolsa; no incluye sustancias químicas.",
    ],
    [
      "Cuchillas de plasma de Wasabi",
      "Equipamiento",
      "Cuchillas_De_Plasma.jpg",
      8900,
      "El equipo de Wasabi proyecta las cuchillas de plasma verdes que lo distinguen en la película.",
      "Representación visual del equipamiento; sin emisión de plasma ni filo funcional.",
    ],
    [
      "Discos de Go Go",
      "Movilidad",
      "Discos.jpg",
      7900,
      "Los discos de Go Go se inspiran en su investigación sobre levitación magnética y en su estilo veloz y decidido.",
      "Representación del conjunto de discos; no incluye propulsión.",
    ],
    [
      "Esferas de Honey Lemon",
      "Química",
      "Esferas.jpg",
      1900,
      "Esferas de distintos colores inspiradas en las creaciones químicas que Honey Lemon utiliza en la película.",
      "Conjunto conceptual de cuatro esferas decorativas, sin reactivos.",
    ],
    [
      "Guante de Baymax",
      "Equipamiento",
      "Guante.jpg",
      4500,
      "Pieza conceptual inspirada en el puño de la armadura de Baymax, uno de los elementos distintivos de su transformación heroica.",
      "Representación de un guante; imagen interpretativa aportada al proyecto.",
    ],
    [
      "Megabot de Hiro",
      "Robótica",
      "Megabot.jpg",
      2900,
      "El pequeño robot que Hiro utiliza en los combates de robots al comienzo de Grandes Héroes. Su apariencia sencilla oculta su ingenio.",
      "Modelo conceptual de exhibición inspirado en Megabot.",
    ],
    [
      "Microbots de Hiro",
      "Robótica",
      "Microbots.jpg",
      3900,
      "Los diminutos robots presentados por Hiro en el SFIT se coordinan para formar estructuras y mover objetos en la película.",
      "Conjunto conceptual de diez módulos de exhibición, sin control neural.",
    ],
    [
      "Portal de Krei",
      "Investigación",
      "Portal.jpg",
      24900,
      "Representación del portal de teletransportación de Krei, vinculado al experimento de Abigail y al rescate final de la película.",
      "Maqueta conceptual del portal; imagen interpretativa, sin teletransportación.",
    ],
  ];
  window.SFIT_PRODUCTS = products;
  const money = (n) =>
    new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
      maximumFractionDigits: 0,
    }).format(n);
  const section = document.querySelector(".products-empty");
  if (!section) return;
  section.className = "product-section";
  section.innerHTML = `<div class="section-heading"><div><p class="eyebrow">GRANDES HÉROES / 10 INVENTOS</p><h1>Productos SFIT</h1></div><p>Catálogo académico de representaciones conceptuales. Precios, promociones y condiciones propuestos para la actividad; no hay ventas ni cobros reales.</p></div><div class="catalog-promise"><span>10 opciones de compra de muestra</span><span>Precios en MXN · total por opción</span><span>Envío o recolección de muestra</span></div><div class="product-filters" role="group" aria-label="Filtrar catálogo"></div><p class="product-count" aria-live="polite"></p><div class="product-grid"></div><section class="purchase-terms" id="condiciones"><p class="eyebrow">COMPRA CON INFORMACIÓN</p><h2>Condiciones del catálogo</h2><div class="terms-grid"><article><h3>Compra</h3><p>Una opción incluye la representación descrita en su ficha. Los importes son totales académicos en MXN. No se solicita pago: utiliza “Solicitar información” para conocer el proceso de muestra.</p></article><article><h3>Cambios y devoluciones</h3><p>Política propuesta: cambios o devoluciones dentro de 7 días naturales desde la entrega, con folio y artículo completo, sin uso y en su empaque. Por defecto o error de entrega, SFIT asumiría el retorno; por cambio de opinión, el cliente.</p></article><article><h3>Entrega</h3><p>Propuesta: recolección sin costo en el campus SFIT de San Fransokyo en 2–3 días hábiles, o envío a domicilio en 5–7 días hábiles por $150 MXN. No existe una sucursal o logística real conectada a este sitio.</p></article></div></section>`;
  const filters = section.querySelector(".product-filters");
  const categories = ["Todos", ...new Set(products.map((p) => p[1]))];
  filters.innerHTML = categories
    .map(
      (t, i) =>
        `<button type="button" aria-pressed="${i === 0}" data-category="${t}">${t}</button>`,
    )
    .join("");
  const dialog = document.createElement("dialog");
  dialog.className = "product-dialog";
  dialog.setAttribute("aria-labelledby", "product-title");
  document.body.append(dialog);
  let origin;
  const conditions =
    "<p><strong>Cambios y devoluciones:</strong> 7 días naturales, completo, sin uso y con empaque. Retorno por defecto a cargo de SFIT; por cambio de opinión, del cliente.</p><p><strong>Entrega:</strong> campus SFIT sin costo en 2–3 días hábiles; envío de muestra $150 MXN en 5–7 días hábiles.</p>";
  function render(category) {
    const selected = products
      .map((p, i) => ({ p, i }))
      .filter((x) => category === "Todos" || x.p[1] === category);
    section.querySelector(".product-count").textContent =
      `${selected.length} de 10 productos · precios y compra simulados`;
    section.querySelector(".product-grid").innerHTML = selected
      .map(
        ({ p, i }) =>
          `<article class="product-card"><div class="product-image"><img src="imagenes/${p[2]}" alt="Representación de ${e(p[0])}" loading="lazy"><span>${p[1].toUpperCase()} / ${String(i + 1).padStart(2, "0")}</span></div><div class="product-copy"><small>GRANDES HÉROES · CONCEPTO</small><h3>${p[0]}</h3><p>${p[4]}</p><p class="item-includes">${p[5]}</p><div class="product-price">${money(p[3])}<small>MXN · precio académico</small></div><details class="card-conditions"><summary>Entrega, cambios y devoluciones</summary>${conditions}</details><button type="button" data-product="${i}" aria-label="Ver ficha de ${e(p[0])}">Ver ficha completa <span>↗</span></button><a class="ask-product" href="atencion.html?producto=${encodeURIComponent(p[0])}#solicitud">Solicitar información →</a></div></article>`,
      )
      .join("");
    section.querySelectorAll("[data-product]").forEach(
      (b) =>
        (b.onclick = () => {
          origin = b;
          const p = products[Number(b.dataset.product)];
          dialog.innerHTML = `<button class="product-close" aria-label="Cerrar producto">✕</button><img src="imagenes/${p[2]}" alt="Representación de ${e(p[0])}"><div><p class="eyebrow">${p[1]} / GRANDES HÉROES</p><h2 id="product-title">${p[0]}</h2><p>${p[4]}</p><p>${p[5]}</p><div class="product-price">${money(p[3])}<small>MXN · precio académico</small></div>${conditions}<p class="product-note">Representación conceptual para un proyecto académico. No reproduce funciones reales del invento de ficción ni permite compras reales.</p><a class="button" href="atencion.html?producto=${encodeURIComponent(p[0])}#solicitud">Solicitar información ↗</a></div>`;
          dialog.querySelector(".product-close").onclick = () => dialog.close();
          dialog.showModal();
        }),
    );
  }
  filters.querySelectorAll("button").forEach(
    (b) =>
      (b.onclick = () => {
        filters
          .querySelectorAll("button")
          .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        render(b.dataset.category);
      }),
  );
  render("Todos");
  dialog.addEventListener("close", () => origin?.focus());
  dialog.addEventListener("click", (ev) => {
    if (ev.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (
        ev.clientX < r.left ||
        ev.clientX > r.right ||
        ev.clientY < r.top ||
        ev.clientY > r.bottom
      )
        dialog.close();
    }
  });
})();
