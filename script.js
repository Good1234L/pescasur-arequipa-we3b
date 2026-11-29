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
  const filters = Array.from(document.querySelectorAll(".filter"));
  const products = Array.from(document.querySelectorAll(".product-card"));
  const searchInput = document.getElementById("productSearch");
  const resultCount = document.getElementById("resultCount");
  const noResults = document.getElementById("noResults");
  let currentFilter = "all";

  function normalize(value) {
    return (value || "").trim().toLocaleLowerCase("es");
  }

  function applyFilters() {
    const term = normalize(searchInput ? searchInput.value : "");
    let visible = 0;

    products.forEach((card) => {
      const categoryMatches = currentFilter === "all" || card.dataset.category === currentFilter;
      const searchMatches = !term || normalize(card.textContent).includes(term) || normalize(card.dataset.product).includes(term);
      const shouldShow = categoryMatches && searchMatches;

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

    applyFilters();
  }

  filters.forEach((button) => {
    button.addEventListener("click", () => setFilter(button.dataset.filter));
  });

  document.querySelectorAll("[data-category-link]").forEach((link) => {
    link.addEventListener("click", () => setFilter(link.dataset.categoryLink));
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  applyFilters();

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

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
