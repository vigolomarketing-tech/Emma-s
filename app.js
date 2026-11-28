(() => {
  const C = CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => "$ " + Math.round(n).toLocaleString("es-AR");
  const wa = (text) => `https://wa.me/${C.contacto.whatsapp}?text=${encodeURIComponent(text || C.contacto.mensajeWhatsapp)}`;
  const byId = id => C.productos.find(p => p.id === id);
  const photoOf = (p, color) => (color && color.foto) || (p.colores && p.colores[0] && p.colores[0].foto) || p.fotos[0];

  // Colores y links desde CONFIG
  const r = document.documentElement.style;
  r.setProperty("--pink", C.colores.primario); r.setProperty("--navy", C.colores.secundario);
  r.setProperty("--cream", C.colores.fondo); r.setProperty("--ink", C.colores.texto);
  ["heroWa", "shipWa", "contactWa", "waFab"].forEach(id => $("#" + id).href = wa());
  $("#contactIg").href = C.contacto.instagram; $("#footIg").href = C.contacto.instagram; $("#footIg").textContent = C.contacto.instagramUsuario;
  $("#footTel").href = "tel:" + C.contacto.telefono.replace(/[^\d+]/g, ""); $("#footTel").textContent = C.contacto.telefono;
  $("#mapFrame").src = C.contacto.mapsEmbed; $("#mapLink").href = C.contacto.mapsLink;
  $("#year").textContent = new Date().getFullYear();
  $("#promoPrice").textContent = money(C.promo.precio);

  // Menú móvil
  const nav = $("#nav"), menuBtn = $("#menuBtn");
  menuBtn.onclick = () => { const o = nav.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", o); };
  nav.onclick = e => { if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); } };

  // Reveal al hacer scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  const observe = () => $$(".reveal:not(.in)").forEach(el => io.observe(el));
  observe();

  // Parallax suave del hero
  const hero = $(".hero");
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches && matchMedia("(pointer:fine)").matches) {
    hero.addEventListener("pointermove", e => {
      const b = hero.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
      $$(".float", hero).forEach(f => { f.style.setProperty("--d", f.dataset.depth); f.style.setProperty("--mx", x.toFixed(3)); f.style.setProperty("--my", y.toFixed(3)); });
    });
  }

  // ---- Catálogo ----
  const grid = $("#grid"), chips = $("#chips");
  let filtro = "Todo";
  const priceHtml = p => p.precio == null ? `<span class="p consult">Consultá precio</span>` : `<span class="p">${money(p.precio)}</span>`;
  function renderChips() {
    chips.innerHTML = ["Todo", ...C.categorias].map(c => `<button class="chip" role="tab" aria-selected="${c === filtro}" data-c="${c}">${c}</button>`).join("");
  }
  function renderGrid() {
    const list = C.productos.filter(p => filtro === "Todo" || p.categoria === filtro);
    grid.innerHTML = list.map(p => `
      <button class="card" data-id="${p.id}" aria-label="Ver ${p.nombre}">
        <div class="card-img"><img src="${photoOf(p)}" alt="${p.nombre}" width="400" height="500" loading="lazy">${p.promo2x ? `<span class="tag">2 x ${money(C.promo.precio)}</span>` : ""}</div>
        <div class="card-body"><h3>${p.nombre}</h3>${priceHtml(p)}</div>
      </button>`).join("");
  }
  chips.onclick = e => { const b = e.target.closest(".chip"); if (!b) return; filtro = b.dataset.c; renderChips(); renderGrid(); };
  grid.onclick = e => { const c = e.target.closest(".card"); if (c) openProduct(c.dataset.id); };
  $$("[data-filter]").forEach(a => a.addEventListener("click", () => { filtro = a.dataset.filter; renderChips(); renderGrid(); }));
  renderChips(); renderGrid();

  // ---- Destacado (Bikini Pilar) ----
  const feat = byId("bikini-pilar");
  const fImg = $("#featImg"), fSw = $("#featSwatches");
  fSw.innerHTML = feat.colores.map((c, i) => `<button class="sw" style="--c:${c.hex}" aria-pressed="false" aria-label="${c.nombre}" data-i="${i}"></button>`).join("");
  $("#featPrice").innerHTML = `${money(feat.precio)}<small>o 2 bikinis por ${money(C.promo.precio)}</small>`;
  fSw.onclick = e => {
    const b = e.target.closest(".sw"); if (!b) return;
    $$(".sw", fSw).forEach(s => s.setAttribute("aria-pressed", s === b));
    const col = feat.colores[b.dataset.i];
    fImg.style.opacity = 0; setTimeout(() => { fImg.src = col.foto; fImg.style.opacity = 1; }, 220);
  };
  $("#featBtn").onclick = () => openProduct(feat.id);

  // ---- Modal de producto ----
  const dlg = $("#pmodal"); let cur = null, selColor = null, selSize = null;
  function openProduct(id) {
    cur = byId(id); selColor = cur.colores ? 0 : null; selSize = null;
    $("#pmTitle").textContent = cur.nombre; $("#pmDesc").textContent = cur.descripcion;
    $("#pmPrice").innerHTML = cur.precio == null ? "Consultá precio" : money(cur.precio) + (cur.promo2x ? `<small>o ${C.promo.texto}</small>` : "");
    const fotos = [...(cur.colores || []).filter(c => c.foto).map(c => c.foto), ...cur.fotos];
    $("#pmGallery").innerHTML = fotos.map((f, i) => `<img src="${f}" alt="${cur.nombre}, foto ${i + 1}" loading="lazy">`).join("");
    $("#pmGallery").scrollLeft = 0;
    $("#pmDots").innerHTML = fotos.length > 1 ? fotos.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("") : "";
    $("#pmColorsWrap").hidden = !cur.colores;
    if (cur.colores) {
      $("#pmColors").innerHTML = cur.colores.map((c, i) => `<button class="sw" style="--c:${c.hex}" aria-pressed="${i === 0}" aria-label="${c.nombre}" data-i="${i}"></button>`).join("");
      $("#pmColorName").textContent = cur.colores[0].nombre;
    }
    $("#pmSizesWrap").hidden = !cur.talles;
    if (cur.talles) $("#pmSizes").innerHTML = cur.talles.map(t => `<button class="size" aria-pressed="false" data-t="${t}" aria-label="Talle ${t}">${t}</button>`).join("");
    $("#pmHint").hidden = true;
    $("#pmAdd").textContent = "Agregar a mi pedido";
    dlg.showModal(); document.body.classList.add("lock");
  }
  const closeModal = () => { dlg.close(); document.body.classList.remove("lock"); };
  $("#pmClose").onclick = closeModal;
  dlg.addEventListener("click", e => { if (e.target === dlg) closeModal(); });
  dlg.addEventListener("close", () => document.body.classList.remove("lock"));
  $("#pmColors").onclick = e => {
    const b = e.target.closest(".sw"); if (!b) return;
    selColor = +b.dataset.i;
    $$(".sw", $("#pmColors")).forEach(s => s.setAttribute("aria-pressed", s === b));
    const col = cur.colores[selColor]; $("#pmColorName").textContent = col.nombre;
    const imgs = $$("img", $("#pmGallery")); const idx = imgs.findIndex(im => col.foto && im.getAttribute("src") === col.foto);
    if (idx >= 0) $("#pmGallery").scrollTo({ left: idx * $("#pmGallery").clientWidth, behavior: "smooth" });
  };
  $("#pmSizes").onclick = e => {
    const b = e.target.closest(".size"); if (!b) return;
    selSize = b.dataset.t; $("#pmHint").hidden = true;
    $$(".size", $("#pmSizes")).forEach(s => s.setAttribute("aria-pressed", s === b));
  };
  $("#pmGallery").addEventListener("scroll", () => {
    const g = $("#pmGallery"), i = Math.round(g.scrollLeft / g.clientWidth);
    $$("i", $("#pmDots")).forEach((d, k) => d.classList.toggle("on", k === i));
  }, { passive: true });
  $("#pmAdd").onclick = () => {
    if (cur.talles && !selSize) { const h = $("#pmHint"); h.textContent = "Elegí tu talle para agregarlo."; h.hidden = false; return; }
    addItem(cur.id, cur.colores ? cur.colores[selColor].nombre : "", selSize || "");
    closeModal(); openCart();
  };

  // ---- Carrito ----
  const KEY = "emmas-pedido-v1";
  let cart = []; try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { } };
  cart = cart.filter(i => byId(i.id));
  function addItem(id, color, talle) {
    const k = [id, color, talle].join("|"); const f = cart.find(i => i.k === k);
    f ? f.q++ : cart.push({ k, id, color, talle, q: 1 }); save(); renderCart();
  }
  function totals() {
    let sum = 0, promoUnits = 0, consult = 0, promoSum = 0;
    cart.forEach(i => { const p = byId(i.id);
      if (p.precio == null) { consult += i.q; return; }
      sum += p.precio * i.q; if (p.promo2x) { promoUnits += i.q; promoSum += p.precio * i.q; } });
    // Promo: cada par de bikinis cuesta C.promo.precio (se aplica a los pares más baratos primero no hace falta: mismo precio)
    const pairs = Math.floor(promoUnits / C.promo.cantidad);
    const unit = promoUnits ? promoSum / promoUnits : 0;
    const saving = Math.max(0, pairs * (unit * C.promo.cantidad - C.promo.precio));
    return { total: sum - saving, saving, pairs, consult };
  }
  const drawer = $("#drawer"), scrim = $("#scrim");
  function openCart() { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); scrim.hidden = false; document.body.classList.add("lock"); }
  function closeCart() { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); scrim.hidden = true; document.body.classList.remove("lock"); }
  $("#openCart").onclick = openCart; $("#closeCart").onclick = closeCart; scrim.onclick = closeCart;
  document.addEventListener("keydown", e => { if (e.key === "Escape" && drawer.classList.contains("open")) closeCart(); });

  function renderCart() {
    const n = cart.reduce((a, i) => a + i.q, 0);
    const badge = $("#cartCount"); badge.hidden = !n; badge.textContent = n;
    const body = $("#cartBody"), form = $("#orderForm");
    if (!cart.length) { body.innerHTML = `<p class="empty">Tu pedido está vacío.<br>Sumá algo lindo del catálogo ✦</p>`; form.hidden = true; return; }
    body.innerHTML = cart.map((i, idx) => { const p = byId(i.id); const col = p.colores && p.colores.find(c => c.nombre === i.color);
      return `<div class="item"><img src="${photoOf(p, col)}" alt="${p.nombre}">
        <div><h4>${p.nombre}</h4><p class="meta">${[i.color, i.talle && "Talle " + i.talle].filter(Boolean).join(" · ") || "Talle y color a confirmar"}</p>
        <div class="qty"><button data-a="-" data-i="${idx}" aria-label="Quitar uno">−</button><b>${i.q}</b><button data-a="+" data-i="${idx}" aria-label="Agregar uno">+</button></div></div>
        <div class="sub">${p.precio == null ? "A consultar" : money(p.precio * i.q)}</div></div>`; }).join("");
    const t = totals();
    $("#cartTotal").textContent = money(t.total);
    $("#cartNote").innerHTML = (t.saving ? `<span class="save">Promo aplicada: ${t.pairs} x ${C.promo.texto} (ahorrás ${money(t.saving)}).</span> ` : "")
      + (t.consult ? `Hay ${t.consult} producto(s) sin precio: te lo confirmamos por WhatsApp. ` : "") + "El total es estimado; lo confirmamos por chat.";
    form.hidden = false;
  }
  $("#cartBody").onclick = e => {
    const b = e.target.closest("button[data-a]"); if (!b) return;
    const it = cart[+b.dataset.i]; it.q += b.dataset.a === "+" ? 1 : -1;
    if (it.q <= 0) cart.splice(+b.dataset.i, 1); save(); renderCart();
  };
  const form = $("#orderForm");
  form.addEventListener("change", () => { const env = form.entrega.value.startsWith("Env"); $("#dirWrap").hidden = !env; form.direccion.required = env; });
  form.addEventListener("submit", e => {
    e.preventDefault(); const t = totals(); const fd = new FormData(form);
    const lines = cart.map(i => { const p = byId(i.id);
      const det = [i.color, i.talle && "talle " + i.talle].filter(Boolean).join(", ");
      return `• ${i.q}x ${p.nombre}${det ? " (" + det + ")" : ""} — ${p.precio == null ? "precio a confirmar" : money(p.precio * i.q)}`; });
    let msg = `¡Hola Emma's! Quiero hacer este pedido:\n${lines.join("\n")}\n`;
    if (t.saving) msg += `Promo ${C.promo.texto}: -${money(t.saving)}\n`;
    msg += `Total estimado: ${money(t.total)}${t.consult ? " + productos a confirmar" : ""}\nEntrega: ${fd.get("entrega")}\n`;
    if (fd.get("direccion")) msg += `Dirección: ${fd.get("direccion")}\n`;
    msg += `Nombre: ${fd.get("nombre")}`;
    if (fd.get("notas")) msg += `\nAclaraciones: ${fd.get("notas")}`;
    window.open(wa(msg), "_blank", "noopener");
  });
  renderCart();
})();
