/* ==========================================================================
   FocusUp · Landing Page v2 (Navbar Flutuante, Slider Antes/Depois,
   Galeria de Vitrines Multi-Nichos e Integração WhatsApp Oficial)
   ========================================================================== */

(function () {
  "use strict";

  var rawCfg = window.FOCUSUP_CONFIG || {};
  var cfg = {
    brandName: String(rawCfg.brandName || "FocusUp").trim(),
    whatsappNumber: String(rawCfg.whatsappNumber || "5562982498066").replace(/\D+/g, ""),
    instagramHandle: String(rawCfg.instagramHandle || "@focusupsolucoes").trim(),
    instagramUrl: String(rawCfg.instagramUrl || "https://instagram.com/focusupsolucoes").trim(),
    vitrineDemoUrl: String(rawCfg.vitrineDemoUrl || "").trim(),
    weeklySlots: Number(rawCfg.weeklySlots) > 0 ? Number(rawCfg.weeklySlots) : 5,
    essencialPrice: String(rawCfg.essencialPrice || "R$ 197").trim(),
    completoPrice: String(rawCfg.completoPrice || "R$ 347").trim(),
    essencialSetupRef: String(rawCfg.essencialSetupRef || "R$ 497").trim(),
    completoSetupRef: String(rawCfg.completoSetupRef || "R$ 697").trim()
  };

  function formatWaPhone(digits) {
    if (digits.length === 13 && digits.slice(0, 2) === "55") {
      return "(" + digits.slice(2, 4) + ") " + digits.slice(4, 9) + "-" + digits.slice(9);
    }
    return "+" + digits;
  }

  function makeWaUrl(message) {
    return "https://wa.me/" + cfg.whatsappNumber + "?text=" + encodeURIComponent(message);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     1. Injeção do config.js (Preços, Vagas e Links WhatsApp Oficiais)
     ------------------------------------------------------------------------ */
  Array.prototype.slice.call(document.querySelectorAll("[data-bind]")).forEach(function (el) {
    var key = el.getAttribute("data-bind");
    if (key && Object.prototype.hasOwnProperty.call(cfg, key)) {
      el.textContent = String(cfg[key]);
    }
  });

  Array.prototype.slice.call(document.querySelectorAll("[data-wa-cta]")).forEach(function (link) {
    var plan = link.getAttribute("data-wa-plan");
    var msg = link.getAttribute("data-wa-message") || "";
    if (plan === "essencial") {
      msg =
        "Olá! Quero agendar uma demonstração e ativar o Plano Essencial (" +
        cfg.essencialPrice +
        "/mês) da " +
        cfg.brandName +
        " na minha operação.";
    } else if (plan === "completo") {
      msg =
        "Olá! Quero agendar uma demonstração e ativar o Plano Completo (" +
        cfg.completoPrice +
        "/mês) da " +
        cfg.brandName +
        " com Acelerador Visual IA.";
    } else if (!msg) {
      msg =
        "Olá! Quero conhecer a arquitetura comercial da " +
        cfg.brandName +
        " (Vitrine + Agente IA 24h + CRM).";
    }
    link.setAttribute("href", makeWaUrl(msg));
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  var footerWaLink = document.getElementById("footer-wa-link");
  if (footerWaLink) {
    footerWaLink.textContent = "WhatsApp: " + formatWaPhone(cfg.whatsappNumber);
  }
  var footerIgLink = document.getElementById("footer-ig-link");
  if (footerIgLink) {
    footerIgLink.textContent = "Instagram: " + cfg.instagramHandle;
    footerIgLink.setAttribute("href", cfg.instagramUrl);
  }

  /* ------------------------------------------------------------------------
     2. Navbar -> Pílula Branca Flutuante ao Rolar + Link Ativo
     ------------------------------------------------------------------------ */
  var siteHeader = document.getElementById("site-header");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
  var navSections = navLinks
    .map(function (a) {
      var href = a.getAttribute("href");
      return href && href.charAt(0) === "#" ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  var ticking = false;
  function updateHeaderScroll() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset || 0;
    if (siteHeader) {
      siteHeader.classList.toggle("is-floating", y > 32);
    }

    var activeHref = "";
    for (var i = 0; i < navSections.length; i += 1) {
      var rect = navSections[i].getBoundingClientRect();
      if (rect.top <= 160 && rect.bottom > 160) {
        activeHref = "#" + navSections[i].id;
        break;
      }
    }
    navLinks.forEach(function (a) {
      a.classList.toggle("is-current", a.getAttribute("href") === activeHref);
    });
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateHeaderScroll);
      }
    },
    { passive: true }
  );
  updateHeaderScroll();

  /* ------------------------------------------------------------------------
     3. Menu Móvel
     ------------------------------------------------------------------------ */
  var menuToggle = document.getElementById("menu-toggle");
  var mobileDrawer = document.getElementById("mobile-drawer");
  var drawerClose = document.getElementById("drawer-close");

  function setDrawerOpen(open) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.hidden = !open;
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    if (open && drawerClose) {
      drawerClose.focus();
    } else if (!open) {
      menuToggle.focus();
    }
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", function () {
      setDrawerOpen(mobileDrawer.hidden);
    });
    if (drawerClose) {
      drawerClose.addEventListener("click", function () {
        setDrawerOpen(false);
      });
    }
    mobileDrawer.querySelectorAll("[data-close-drawer]").forEach(function (el) {
      el.addEventListener("click", function () {
        setDrawerOpen(false);
      });
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !mobileDrawer.hidden) {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Slider Interativo Antes / Depois (Mouse, Toque e Teclado)
     ------------------------------------------------------------------------ */
  var baSlider = document.getElementById("ba-slider");
  var baRange = document.getElementById("ba-range");

  function setSplitPercent(pct) {
    var clamped = Math.max(5, Math.min(95, Number(pct)));
    if (baSlider) baSlider.style.setProperty("--split", clamped.toFixed(1) + "%");
    if (baRange) baRange.value = String(Math.round(clamped));
  }

  if (baRange && baSlider) {
    baRange.addEventListener("input", function () {
      setSplitPercent(baRange.value);
    });

    var dragging = false;
    function updateFromClientX(clientX) {
      var rect = baSlider.getBoundingClientRect();
      if (rect.width <= 0) return;
      var pct = ((clientX - rect.left) / rect.width) * 100;
      setSplitPercent(pct);
    }

    baSlider.addEventListener("pointerdown", function (ev) {
      dragging = true;
      updateFromClientX(ev.clientX);
    });

    window.addEventListener("pointermove", function (ev) {
      if (!dragging) return;
      updateFromClientX(ev.clientX);
    });

    window.addEventListener("pointerup", function () {
      dragging = false;
    });
  }

  /* ------------------------------------------------------------------------
     5. Carrossel de Vitrines Multi-Nichos (4 Segmentos · Setas + Abas)
     ------------------------------------------------------------------------ */
  var niches = [
    {
      id: "moda-calcados",
      tab: "Moda & Calçados",
      storeName: "Atelier Lumière",
      badge: "Modelo ilustrativo",
      bannerBg: "linear-gradient(125deg, #1E293B 0%, #334155 100%)",
      bannerTitle: "Coleção Festas e Fim de Ano",
      bannerSub: "Grade, cor e tamanho em 1 toque · PIX na hora",
      bannerThumb: "./assets/foto-depois-estudio.webp",
      bannerThumbPos: "center 20%",
      cats: ["Vestidos", "Calçados", "Alfaiataria", "Presentes"],
      products: [
        { name: "Vestido Linho Areia", price: "R$ 189,00", img: "./assets/foto-depois-estudio.webp", pos: "center 18%", bg: "#F4EFE6", tag: "P M G" },
        { name: "Tênis Couro Off-White", price: "R$ 329,00", img: "./assets/prod-tenis-offwhite.webp", pos: "center center", bg: "#EEF2F7", tag: "35 ao 43" },
        { name: "Conjunto Alfaiataria", price: "R$ 249,00", img: "./assets/prod-conjunto-alfaiataria.webp", pos: "center 16%", bg: "#F4EFE6", tag: "P ao GG" }
      ],
      title: "Vitrine para Moda e Calçados",
      sub: "Fluxo limpo que destaca variações, numeração e agiliza compras de fim de ano.",
      bullets: [
        "Seleção de cor, tamanho e numeração em 1 toque",
        "Fotos de alta nitidez sem travar no 4G do celular",
        "Cupom sazonal e régua de frete calculado no pedido",
        "Pedido estruturado cai no WhatsApp com PIX automático"
      ]
    },
    {
      id: "beleza-perfumes",
      tab: "Beleza & Perfumes",
      storeName: "Maison Essência",
      badge: "Modelo ilustrativo",
      bannerBg: "linear-gradient(125deg, #1E1B4B 0%, #3730A3 100%)",
      bannerTitle: "Kits Presente e Fragrâncias",
      bannerSub: "Escolha volume e presenteie em 3 toques",
      bannerThumb: "./assets/prod-perfume-oud.webp",
      bannerThumbPos: "center center",
      cats: ["Perfumes", "Skincare", "Kits Presente", "Mais Vendidos"],
      products: [
        { name: "Eau de Parfum Oud 100ml", price: "R$ 289,00", img: "./assets/prod-perfume-oud.webp", pos: "center center", bg: "#14122B", tag: "100ml" },
        { name: "Kit Skincare Vitamina C", price: "R$ 198,00", img: "./assets/prod-skincare-vitc.webp", pos: "center center", bg: "#FDF7EB", tag: "Combo" },
        { name: "Body Splash Baunilha", price: "R$ 119,00", img: "./assets/prod-body-splash.webp", pos: "center center", bg: "#FAF0F4", tag: "Presente" }
      ],
      title: "Vitrine para Beleza e Perfumes",
      sub: "Vitrine consultiva para kits, fragrâncias e reposição recorrente de clientes.",
      bullets: [
        "Filtros por marca, família olfativa e faixa de preço",
        "Sugestão clara de kits de presente e combos de alto ticket",
        "Agente IA tira dúvidas de uso, entrega e envia o PIX",
        "CRM lembra a base na hora da reposição do produto"
      ]
    },
    {
      id: "importados-eletronicos",
      tab: "Importados & Eletrônicos",
      storeName: "Prime Tech Store",
      badge: "Modelo ilustrativo",
      bannerBg: "linear-gradient(125deg, #0A1633 0%, #1B3A7A 100%)",
      bannerTitle: "Pronta Entrega e Garantia",
      bannerSub: "Especificação clara e reserva via PIX",
      bannerThumb: "./assets/prod-fone-anc.webp",
      bannerThumbPos: "center center",
      cats: ["Smartphones", "Áudio", "Acessórios", "Pronta Entrega"],
      products: [
        { name: "Fone ANC Pro Bluetooth", price: "R$ 349,00", img: "./assets/prod-fone-anc.webp", pos: "center center", bg: "#111C33", tag: "Garantia" },
        { name: "Smartwatch Série Fit", price: "R$ 489,00", img: "./assets/prod-smartwatch-fit.webp", pos: "center center", bg: "#EBF3FF", tag: "Lacrado" },
        { name: "Carregador MagSafe 20W", price: "R$ 139,00", img: "./assets/prod-carregador-magsafe.webp", pos: "center center", bg: "#EDF1F7", tag: "Envio hoje" }
      ],
      title: "Vitrine para Importados e Eletrônicos",
      sub: "Especificações organizadas para quem exige confiança antes de fazer o PIX.",
      bullets: [
        "Ficha objetiva de cor, capacidade, voltagem e garantia",
        "Agente responde disponibilidade e condição de parcelamento 24h",
        "Checkout rápido em 3 passos sem obrigar cadastro longo",
        "Reserva de estoque imediata com confirmação de pagamento"
      ]
    },
    {
      id: "varejo-atacarejo",
      tab: "Varejo & Atacarejo",
      storeName: "Central Distribuidora",
      badge: "Modelo ilustrativo",
      bannerBg: "linear-gradient(125deg, #0C1A38 0%, #1B57FF 100%)",
      bannerTitle: "Giro Rápido · Varejo e Grade",
      bannerSub: "Atendimento 24h para revendedores e pedidos em volume",
      bannerThumb: "./assets/prod-combo-revenda.webp",
      bannerThumbPos: "center center",
      cats: ["Pedido Mínimo", "Caixas Fechadas", "Reposição", "Lançamentos"],
      products: [
        { name: "Combo Revenda 6 un.", price: "R$ 690,00", img: "./assets/prod-combo-revenda.webp", pos: "center center", bg: "#EEF2FF", tag: "R$ 115/un" },
        { name: "Kit Lojista 10 un.", price: "R$ 840,00", img: "./assets/prod-kit-lojista.webp", pos: "center center", bg: "#ECF8F1", tag: "Atacado" },
        { name: "Lote Pronta Entrega", price: "R$ 795,00", img: "./assets/prod-lote-entrega.webp", pos: "center center", bg: "#F1F5F9", tag: "Despacho 24h" }
      ],
      title: "Vitrine para Varejo e Atacarejo",
      sub: "Projetada para alto volume de pedidos e revendedores que compram fora do horário.",
      bullets: [
        "Tabela clara de varejo, caixa fechada ou pedido mínimo",
        "Atendimento 24h para pedidos de madrugada e fim de semana",
        "Controle rápido para pausar itens esgotados no mesmo minuto",
        "Base de revendedores organizada no CRM para cada reposição"
      ]
    }
  ];

  var galleryIdx = 0;
  var vitrineMock = document.getElementById("vitrine-mock");
  var galleryTitle = document.getElementById("gallery-title");
  var gallerySub = document.getElementById("gallery-sub");
  var galleryBullets = document.getElementById("gallery-bullets");
  var galleryCta = document.getElementById("gallery-cta");
  var galleryPrev = document.getElementById("gallery-prev");
  var galleryNext = document.getElementById("gallery-next");
  var galleryTabs = Array.prototype.slice.call(document.querySelectorAll(".gallery-tab"));

  function renderGallery(idx) {
    var count = niches.length;
    galleryIdx = ((idx % count) + count) % count;
    var item = niches[galleryIdx];

    if (galleryTitle) galleryTitle.textContent = item.title;
    if (gallerySub) gallerySub.textContent = item.sub;
    if (galleryBullets) {
      galleryBullets.innerHTML = item.bullets
        .map(function (b) {
          return "<li>" + escapeHtml(b) + "</li>";
        })
        .join("");
    }

    if (galleryCta) {
      if (cfg.vitrineDemoUrl && /^https?:\/\/.+/i.test(cfg.vitrineDemoUrl)) {
        galleryCta.setAttribute("href", cfg.vitrineDemoUrl);
      } else {
        var waMsg =
          "Olá! Vi o modelo de " +
          item.tab +
          " da " +
          cfg.brandName +
          " e quero agendar uma demonstração da arquitetura para minha operação.";
        galleryCta.setAttribute("href", makeWaUrl(waMsg));
      }
    }

    if (vitrineMock) {
      var thumbPos = item.bannerThumbPos ? ' style="object-position:' + item.bannerThumbPos + '"' : "";
      var thumbHtml = item.bannerThumb
        ? '<img class="vm-hero-thumb" src="' + item.bannerThumb + '" alt="" aria-hidden="true" width="64" height="76"' + thumbPos + ' loading="eager" decoding="async" />'
        : "";
      var catsHtml = item.cats
        .map(function (c) {
          return "<span>" + escapeHtml(c) + "</span>";
        })
        .join("");
      var prodsHtml = item.products
        .map(function (p) {
          var posStyle = p.pos ? ' style="object-position:' + p.pos + '"' : "";
          var tagPill = p.tag ? '<span class="vm-swatch-tag">' + escapeHtml(p.tag) + "</span>" : "";
          var swatchInner = p.img
            ? '<img src="' + p.img + '" alt="' + escapeHtml(p.name) + '"' + posStyle + ' loading="eager" decoding="async" />' + tagPill
            : '<span style="' + (p.lightTag ? "color:#FFFFFF;" : "") + '">' + escapeHtml(p.tag) + "</span>";
          return (
            '<div class="vm-prod">' +
            '<div class="vm-swatch" style="background:' +
            p.bg +
            '">' +
            swatchInner +
            "</div>" +
            '<span class="vm-prod-name">' +
            escapeHtml(p.name) +
            "</span>" +
            '<span class="vm-prod-price">' +
            escapeHtml(p.price) +
            "</span>" +
            '<span class="vm-prod-btn">Pedir no WhatsApp</span>' +
            "</div>"
          );
        })
        .join("");

      vitrineMock.setAttribute("data-niche", item.id);
      vitrineMock.innerHTML =
        '<div class="vm-topbar"><span>' +
        escapeHtml(item.storeName) +
        '</span><span class="vm-pill">' +
        escapeHtml(item.badge) +
        "</span></div>" +
        '<div class="vm-hero-banner" style="background:' +
        item.bannerBg +
        '"><div><strong>' +
        escapeHtml(item.bannerTitle) +
        "</strong><span>" +
        escapeHtml(item.bannerSub) +
        "</span></div>" +
        thumbHtml +
        "</div>" +
        '<div class="vm-cats">' +
        catsHtml +
        "</div>" +
        '<div class="vm-products">' +
        prodsHtml +
        "</div>";
    }

    galleryTabs.forEach(function (btn, i) {
      var active = i === galleryIdx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  if (galleryPrev) {
    galleryPrev.addEventListener("click", function () {
      renderGallery(galleryIdx - 1);
    });
  }
  if (galleryNext) {
    galleryNext.addEventListener("click", function () {
      renderGallery(galleryIdx + 1);
    });
  }
  galleryTabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = parseInt(btn.getAttribute("data-gallery-idx") || "0", 10);
      renderGallery(idx);
    });
  });

  renderGallery(0);
})();
