(() => {
  document.documentElement.classList.add("js");

  // Menú móvil
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menú");
      });
    });
  }

  // Tabs de catálogos incrustados
  const embedTabs = Array.from(document.querySelectorAll(".embed-tab"));
  const embedFrames = Array.from(document.querySelectorAll(".embed-frame"));

  embedTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const name = tab.dataset.embed;
      embedTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      embedFrames.forEach((frame) => {
        frame.classList.toggle("is-active", frame.dataset.frame === name);
      });
    });
  });

  // Filtros y buscador de productos
  const filters = Array.from(document.querySelectorAll(".filter[data-filter]"));
  const ambienteFilters = Array.from(document.querySelectorAll(".filter[data-ambiente]"));
  let products = Array.from(document.querySelectorAll(".product-card"));
  const searchInput = document.getElementById("productSearch");
  const resultCount = document.getElementById("resultCount");
  const noResults = document.getElementById("noResults");
  const productGrid = document.getElementById("productGrid");
  let currentFilter = "all";
  let currentAmbiente = "all";

  function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
  function renderProducts(items){
    if(!productGrid) return;
    productGrid.innerHTML = items.map(p=>`<article class="product-card reveal is-visible" data-category="${esc(p.category)}" data-product="${esc(p.product)}" data-source="${esc(p.source||'')}" data-ambiente="${esc(p.ambiente||'ambos')}">
            <div class="product-media"><span class="product-badge">${esc(p.badge||'')}</span><img src="${esc(p.image||'assets/productos/placeholder-pendiente.svg')}" alt="${esc(p.alt||p.name||p.product||'Producto')}" loading="lazy"></div>
            <div class="product-body">
              <div class="product-title-row"><h3>${esc(p.name||p.product||'')}</h3><strong class="product-price">${esc(p.price||'')}</strong></div>
              <p>${esc(p.description||'')}</p>
              <a class="product-link" href="${esc(p.whatsapp||'#')}" target="_blank" rel="noopener">Cotizar <span>&rarr;</span></a>
            </div>
          </article>`).join("");
    products = Array.from(productGrid.querySelectorAll(".product-card"));
  }

  async function loadProducts(){
    if(!productGrid) return;
    try{
      const r = await fetch("assets/productos.json", {cache:"no-store"});
      if(!r.ok) throw new Error("HTTP "+r.status);
      const items = await r.json();
      if(Array.isArray(items)){
        renderProducts(items);
        applyFilters();
      }
    }catch(e){
      console.error("No se pudieron cargar productos", e);
    }
  }

  function normalize(value) {
    return (value || "").trim().toLocaleLowerCase("es");
  }

  function applyFilters() {
    const term = normalize(searchInput ? searchInput.value : "");
    let visible = 0;

    products.forEach((card) => {
      const categoryMatches = currentFilter === "all" || card.dataset.category === currentFilter;
      const amb = card.dataset.ambiente || "ambos";
      const ambienteMatches = currentAmbiente === "all" || amb === currentAmbiente || amb === "ambos";
      const searchMatches = !term || normalize(card.textContent).includes(term) || normalize(card.dataset.product).includes(term);
      const shouldShow = categoryMatches && ambienteMatches && searchMatches;

      card.classList.toggle("is-hidden", !shouldShow);
      card.setAttribute("aria-hidden", String(!shouldShow));
      if (shouldShow) visible += 1;
    });

    if (resultCount) {
      resultCount.textContent = visible === 1 ? "1 producto" : `${visible} productos`;
    }
    if (noResults) noResults.hidden = visible !== 0;
  }

  function setFilter(value) {
    currentFilter = value;
    filters.forEach((button) => {
      const isActive = button.dataset.filter === value;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });
    if (value === "all") {
      currentAmbiente = "all";
      ambienteFilters.forEach((button) => {
        button.classList.toggle("is-active", false);
        button.setAttribute("aria-selected", "false");
      });
    }
    applyFilters();
  }

  function setAmbiente(value) {
    currentAmbiente = currentAmbiente === value ? "all" : value;
    ambienteFilters.forEach((button) => {
      const isActive = button.dataset.ambiente === currentAmbiente;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });
    applyFilters();
  }

  filters.forEach((button) => {
    button.addEventListener("click", () => setFilter(button.dataset.filter));
  });
  ambienteFilters.forEach((button) => {
    button.addEventListener("click", () => setAmbiente(button.dataset.ambiente));
  });

  document.querySelectorAll("[data-category-link]").forEach((link) => {
    link.addEventListener("click", () => setFilter(link.dataset.categoryLink));
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  const splash = document.getElementById("splash");
  function hideSplash(){ if(splash) splash.classList.add("is-hidden"); }
  const splashMin = new Promise(r=>setTimeout(r,900));

  applyFilters();
  Promise.all([loadProducts(), splashMin]).finally(()=>{ setTimeout(hideSplash, 150); });

  // Animaciones de entrada
  const revealItems = Array.from(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window && revealItems.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Header, botón de volver arriba y sección activa
  const header = document.getElementById("header");
  const backToTop = document.getElementById("backToTop");

  function handleScroll() {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle("is-scrolled", scrollY > 12);
    if (backToTop) backToTop.classList.toggle("is-visible", scrollY > 420);
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  // Formulario de cotización -> WhatsApp
  const form = document.getElementById("whatsappForm");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const product = document.getElementById("product").value.trim();
      const message = document.getElementById("message").value.trim();
      const text = `Hola Pescasur, soy ${name}. Me interesa: ${product}. Mensaje: ${message}`;
      const url = `https://wa.me/51918923221?text=${encodeURIComponent(text)}`;

      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  // Lightbox: ver imagen del producto al presionarla
  if (productGrid) {
    let lightbox = null;
    let lastFocused = null;

    const ensureLightbox = () => {
      if (lightbox) return lightbox;
      lightbox = document.createElement("div");
      lightbox.className = "lightbox";
      lightbox.setAttribute("role", "dialog");
      lightbox.setAttribute("aria-modal", "true");
      lightbox.setAttribute("aria-hidden", "true");
      lightbox.setAttribute("aria-label", "Vista ampliada del producto");
      lightbox.innerHTML = `
        <button class="lightbox-close" type="button" aria-label="Cerrar vista ampliada">✕</button>
        <figure class="lightbox-figure">
          <img class="lightbox-img" src="" alt="">
          <figcaption class="lightbox-caption"></figcaption>
        </figure>`;
      document.body.appendChild(lightbox);

      const closeBtn = lightbox.querySelector(".lightbox-close");
      closeBtn.addEventListener("click", closeLightbox);
      // cerrar al presionar fuera de la imagen
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
      return lightbox;
    };

    const openLightbox = (img) => {
      const lb = ensureLightbox();
      const card = img.closest(".product-card");
      const name = card ? (card.querySelector("h3")?.textContent || "").trim() : "";
      const big = img.currentSrc || img.src;
      const limg = lb.querySelector(".lightbox-img");
      limg.src = big;
      limg.alt = img.alt || name;
      lb.querySelector(".lightbox-caption").textContent = name;
      lastFocused = document.activeElement;
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
      lb.querySelector(".lightbox-close").focus();
    };

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
      const limg = lightbox.querySelector(".lightbox-img");
      if (limg) limg.src = "";
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    }

    // accesible por teclado
    productGrid.querySelectorAll(".product-media img").forEach((img) => {
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      const nm = (img.closest(".product-card")?.querySelector("h3")?.textContent || "").trim();
      img.setAttribute("aria-label", nm ? `Ver imagen ampliada de ${nm}` : "Ver imagen ampliada");
      if (!img.title) img.title = nm ? `Ver imagen de ${nm}` : "Ver imagen";
    });

    productGrid.addEventListener("click", (e) => {
      const img = e.target.closest(".product-media img");
      if (!img) return;
      e.preventDefault();
      openLightbox(img);
    });

    productGrid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const img = e.target.closest(".product-media img");
      if (!img) return;
      e.preventDefault();
      openLightbox(img);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox && lightbox.classList.contains("is-open")) closeLightbox();
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
