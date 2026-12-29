/* ==========================================================================
   ZAFRAN & EMBER — Interactive Motion, Menu & Reservation Logic
   ========================================================================== */

(function () {
  "use strict";

  const WHATSAPP_NUMBER = "919820012345";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. MENU DATASET (Sample Indian-Contemporary Fine Dining Menu in INR)
     ------------------------------------------------------------------------ */
  const MENU_DATA = {
    starters: [
      {
        name: "Smoked Malai Burrata & Figs",
        price: 980,
        veg: true,
        tag: "Chef's Pick",
        desc: "Clove-smoked house burrata, caramelized heirloom figs, crisp lotus root wafers, pistachio crumble, saffron truffle honey."
      },
      {
        name: "Charred Heirloom Cauliflower",
        price: 680,
        veg: true,
        desc: "Whole baby florets roasted over tamarind embers, spiced walnut tahini, golden raisin chutney, toasted sesame."
      },
      {
        name: "Black Pepper Soft-Shell Crab",
        price: 1120,
        veg: false,
        tag: "Signature",
        desc: "Crisp Tellicherry pepper-dusted crab, curry leaf aioli, pickled raw mango ribbons, burnt lime."
      },
      {
        name: "Truffle Mushroom Galouti",
        price: 790,
        veg: true,
        desc: "Melt-in-mouth smoked wild mushroom medallions on warm saffron sheermal discs, green apple murabba."
      },
      {
        name: "Tandoori Lamb Seekh Tartare",
        price: 1050,
        veg: false,
        desc: "Hand-minced Deccan lamb seared over charcoal, mint-coriander emulsion, crispy shallots, bone marrow jus."
      },
      {
        name: "Guntur Chilli Scallops",
        price: 1290,
        veg: false,
        tag: "Chef's Pick",
        desc: "Seared Hokkaido scallops glazed in mellow Guntur chilli butter, tender coconut foam, crispy garlic oil."
      }
    ],
    mains: [
      {
        name: "Ember-Braised Lamb Shank",
        price: 1850,
        veg: false,
        tag: "Signature",
        desc: "Fourteen-hour braised lamb glazed in tamarind-saffron jus, silky parsnip purée, charred rosemary, pomegranate."
      },
      {
        name: "Malabar Butter Lobster Tail",
        price: 2450,
        veg: false,
        tag: "Coastal Catch",
        desc: "Charcoal-grilled Arabian Sea lobster, saffron coconut velouté, black pepper ghee, crispy curry leaves."
      },
      {
        name: "Smoked Burhani Dal Makhani",
        price: 890,
        veg: true,
        tag: "House Classic",
        desc: "Slow-simmered for 36 hours over dying hearth coals, cultured white butter, charred garlic cream."
      },
      {
        name: "Saffron Morel & Jackfruit Kofta",
        price: 1180,
        veg: true,
        tag: "Chef's Pick",
        desc: "Wild Kashmiri morels and tender young jackfruit dumplings nestled in velvety saffron almond korma."
      },
      {
        name: "Wood-Fired Sea Bass Moilee",
        price: 1680,
        veg: false,
        desc: "Crisp-skinned line-caught sea bass, delicate ginger-turmeric coconut broth, heirloom cherry tomatoes."
      },
      {
        name: "Charcoal Smoked Paneer Roulade",
        price: 960,
        veg: true,
        desc: "House-churned malai paneer stuffed with fig and pine nut relish, fire-roasted makhani reduction."
      }
    ],
    breads: [
      {
        name: "Truffle & Aged Cheddar Kulcha",
        price: 420,
        veg: true,
        tag: "Signature",
        desc: "Blistered sourdough tandoor kulcha layered with mature cheddar and shaved black truffle butter."
      },
      {
        name: "Burnt Garlic & Sea Salt Naan",
        price: 260,
        veg: true,
        desc: "Naturally leavened hearth-baked flatbread brushed with roasted garlic ghee and flaky sea salt."
      },
      {
        name: "Laccha Parantha (Ajwain or Mint)",
        price: 240,
        veg: true,
        desc: "Multi-layered whole-wheat flaky bread finished over open embers with cultured desi ghee."
      },
      {
        name: "Pampore Saffron Dum Biryani",
        price: 1280,
        veg: false,
        tag: "Chef's Pick",
        desc: "Aged basmati sealed under flaky pastry with spiced lamb shoulder, kewra water, crisp birista, burhani raita."
      },
      {
        name: "Wild Mushroom & Lotus Seed Pulao",
        price: 890,
        veg: true,
        desc: "Fragrant jeera-samba rice tossed with seared chanterelles, toasted makhana, caramelized onion jus."
      },
      {
        name: "Heirloom Dal Khichdi",
        price: 780,
        veg: true,
        desc: "Comforting spiced lentil-rice risotto finished with browned cumin ghee, crispy papad, mango pickle."
      }
    ],
    desserts: [
      {
        name: "Noir Chocolate & Saffron Dome",
        price: 760,
        veg: true,
        tag: "Final Act",
        desc: "72% Idukki cacao dome, saffron pistachio mousse, warm green-cardamom caramel pour, edible gold leaf."
      },
      {
        name: "Smoked Cardamom Crème Brûlée",
        price: 620,
        veg: true,
        desc: "Velvety saffron-infused custard crowned with brittle jaggery caramel and pistachio biscotti."
      },
      {
        name: "Warm Date & Fig Halwa Tart",
        price: 680,
        veg: true,
        tag: "Chef's Pick",
        desc: "Crisp spiced almond pastry filled with slow-reduced fig halwa, malai rabri gelato, rose petals."
      },
      {
        name: "Kala Jamun & Espresso Affogato",
        price: 590,
        veg: true,
        desc: "Caramelized khoya dumpling over roasted vanilla bean kulfi, doused with dark Chikmagalur espresso."
      }
    ],
    elixirs: [
      {
        name: "Smoked Saffron Old Fashioned",
        price: 880,
        veg: true,
        tag: "Signature",
        desc: "Small-batch bourbon, Pampore saffron demerara, toasted cardamom bitters, charred cinnamon smoke."
      },
      {
        name: "Kokum & Smoked Salt Margarita",
        price: 820,
        veg: true,
        desc: "Reposado tequila, slow-reduced Konkan kokum syrup, fresh lime, roasted black salt rim."
      },
      {
        name: "Malabar Gin & Elderflower Tonic",
        price: 790,
        veg: true,
        desc: "Botanical Indian gin, black pepper cordial, elderflower tonic, dehydrated blood orange."
      },
      {
        name: "Charred Pineapple & Vetiver Spritz",
        price: 460,
        veg: true,
        tag: "Zero Proof",
        desc: "Grilled queen pineapple reduction, khus root distillate, sparkling mineral water, star anise."
      },
      {
        name: "Rose, Saffron & Almond Thandai",
        price: 440,
        veg: true,
        tag: "Zero Proof",
        desc: "Chilled artisanal almond milk steeped with Damask rose, saffron threads, fennel, crushed pistachio."
      },
      {
        name: "Single-Estate Pour Over Coffee",
        price: 360,
        veg: true,
        desc: "Medium-dark roasted Chikmagalur Arabica brewed tableside with notes of cocoa and clove."
      }
    ]
  };

  /* ------------------------------------------------------------------------
     2. GALLERY ITEMS (Mirrors HTML gallery figure order)
     ------------------------------------------------------------------------ */
  const GALLERY_ITEMS = [
    { src: "assets/gallery-arch.webp", alt: "Fluted dark walnut arch with warm antique brass pendant lamp above velvet dining booth", caption: "Fluted Walnut Arch & Brass Pendants" },
    { src: "assets/gallery-lamb-detail.webp", alt: "Close-up of glazed braised lamb shank with pomegranate pearls and gold leaf", caption: "Tamarind-Saffron Glaze Detail" },
    { src: "assets/gallery-lobster-detail.webp", alt: "Macro detail of charcoal-grilled Malabar lobster tail with saffron oil droplets", caption: "Charred Malabar Butter Lobster" },
    { src: "assets/gallery-pour.webp", alt: "Warm golden cardamom caramel pouring onto dark chocolate ganache dome with gold leaf", caption: "Tableside Cardamom Caramel Pour" },
    { src: "assets/story-interior.webp", alt: "Wide view of Zafran & Ember candlelit dining room at evening service", caption: "Evening Service · Main Dining Room" },
    { src: "assets/special-burrata.webp", alt: "Smoked artisanal burrata surrounded by roasted figs, lotus crisps, and pistachio", caption: "Smoked Malai Burrata & Heirloom Figs" }
  ];

  /* ------------------------------------------------------------------------
     3. HEADER, SCROLL PROGRESS & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerClose = document.getElementById("drawerClose");
  const drawerBackdrop = document.getElementById("drawerBackdrop");

  function openDrawer() {
    mobileDrawer.classList.add("open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
  }

  function closeDrawer() {
    mobileDrawer.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
  }

  menuToggle.addEventListener("click", openDrawer);
  drawerClose.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  /* ------------------------------------------------------------------------
     4. 3D ROTATING HERO PLATE + SMOOTH SCROLL-ZOOM CHOREOGRAPHY
     ------------------------------------------------------------------------ */
  const hero = document.getElementById("hero");
  const plateAssembly = document.getElementById("plateAssembly");
  const plateViewport = document.getElementById("plateViewport");
  const plateShadow = document.getElementById("plateShadow");
  const scrollZoomFrames = Array.from(document.querySelectorAll("[data-scroll-zoom]"));

  let spinAngle = 0;
  let lastTime = performance.now();
  let targetMouseX = 0;
  let targetMouseY = 0;
  let currentMouseX = 0;
  let currentMouseY = 0;
  let currentScroll = window.scrollY;
  let smoothScroll = currentScroll;

  window.addEventListener(
    "scroll",
    () => {
      currentScroll = window.scrollY;
      // Header state
      if (currentScroll > 36) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
      // Top scroll progress hairline
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, currentScroll / maxScroll));
      scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    },
    { passive: true }
  );

  // Subtle pointer 3D parallax on desktop devices
  if (window.matchMedia("(pointer: fine)").matches && !prefersReducedMotion) {
    hero.addEventListener("pointermove", (e) => {
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetMouseX = nx;
      targetMouseY = ny;
    });

    hero.addEventListener("pointerleave", () => {
      targetMouseX = 0;
      targetMouseY = 0;
    });
  }

  function animateMotion(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    // Smoothly interpolate scroll & pointer values
    smoothScroll += (currentScroll - smoothScroll) * 0.1;
    currentMouseX += (targetMouseX - currentMouseX) * 0.08;
    currentMouseY += (targetMouseY - currentMouseY) * 0.08;

    const heroHeight = hero.offsetHeight || 720;
    const heroProgress = Math.min(1.25, Math.max(0, smoothScroll / heroHeight));

    // 3D Rotating Plate transform
    if (!prefersReducedMotion && plateAssembly && plateViewport) {
      spinAngle = (spinAngle + dt * 7.5) % 360;
      const scrollSpin = heroProgress * 115;
      const rotZ = spinAngle + scrollSpin;
      const rotX = 11 + heroProgress * 18 - currentMouseY * 14;
      const rotY = -4 + currentMouseX * 16 + Math.sin(now * 0.00055) * 4;
      const plateScale = 1 + heroProgress * 0.16;
      const shiftY = heroProgress * 46;

      plateViewport.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${plateScale.toFixed(4)})`;
      plateAssembly.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`;

      if (plateShadow) {
        const sx = -currentMouseX * 16;
        const sy = 26 + heroProgress * 12 - currentMouseY * 12;
        plateShadow.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, -60px) scale(${(1.03 + heroProgress * 0.05).toFixed(3)})`;
      }
    }

    // Smooth scroll-linked zoom on story & chef special images
    if (!prefersReducedMotion) {
      const vh = window.innerHeight;
      for (const frame of scrollZoomFrames) {
        const rect = frame.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        const img = frame.querySelector("img");
        if (!img) continue;
        const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
        const scale = 1.02 + progress * 0.12;
        const translateY = (progress - 0.5) * -14;
        img.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      }
    }

    requestAnimationFrame(animateMotion);
  }

  requestAnimationFrame(animateMotion);

  /* ------------------------------------------------------------------------
     5. SCROLL REVEAL & ACTIVE NAV HIGHLIGHT
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => revealObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in-view"));
  }

  // Highlight active nav link on scroll
  const sections = ["story", "specials", "menu", "gallery", "visit"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link"));

  if ("IntersectionObserver" in window) {
    const sectionObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-42% 0px -48% 0px" }
    );
    sections.forEach((s) => sectionObs.observe(s));
  }

  /* ------------------------------------------------------------------------
     6. INTERACTIVE MENU RENDERING & VEGETARIAN FILTER
     ------------------------------------------------------------------------ */
  const menuTabs = Array.from(document.querySelectorAll(".menu-tab"));
  const menuSheet = document.getElementById("menuSheet");
  const vegFilter = document.getElementById("vegFilter");
  let activeCategory = "starters";

  function formatINR(num) {
    return "₹" + num.toLocaleString("en-IN");
  }

  function renderMenu() {
    const onlyVeg = vegFilter.checked;
    const rawItems = MENU_DATA[activeCategory] || [];
    const items = onlyVeg ? rawItems.filter((item) => item.veg) : rawItems;

    // Restart subtle fade animation
    menuSheet.style.animation = "none";
    void menuSheet.offsetWidth;
    menuSheet.style.animation = "";

    if (!items.length) {
      menuSheet.innerHTML = `<p class="menu-empty">No vegetarian dishes listed in this section &mdash; switch off the filter to explore all selections.</p>`;
      return;
    }

    menuSheet.innerHTML = items
      .map(
        (item) => `
        <article class="menu-item">
          <div class="menu-item-top">
            <h3 class="menu-item-name">
              <span class="veg-dot ${item.veg ? "is-veg" : "is-nonveg"}" title="${item.veg ? "Vegetarian" : "Non-Vegetarian"}" aria-label="${item.veg ? "Vegetarian" : "Non-Vegetarian"}"></span>
              <span>${item.name}</span>
            </h3>
            <span class="menu-leader" aria-hidden="true"></span>
            <span class="menu-item-price">${formatINR(item.price)}</span>
          </div>
          <p class="menu-item-desc">${item.desc}</p>
          ${item.tag ? `<div class="menu-item-badges"><span class="menu-tag">${item.tag}</span></div>` : ""}
        </article>
      `
      )
      .join("");
  }

  menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCategory = tab.dataset.category;
      menuTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });
      renderMenu();
    });
  });

  vegFilter.addEventListener("change", renderMenu);
  renderMenu();

  /* ------------------------------------------------------------------------
     7. GALLERY LIGHTBOX
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

  let currentImgIndex = 0;
  let lastTriggerEl = null;

  function showLightboxImage(idx) {
    currentImgIndex = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[currentImgIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${String(currentImgIndex + 1).padStart(2, "0")} / ${String(GALLERY_ITEMS.length).padStart(2, "0")}`;
  }

  function openLightbox(idx, trigger) {
    lastTriggerEl = trigger || null;
    showLightboxImage(idx);
    lightbox.hidden = false;
    document.body.classList.add("no-scroll");
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastTriggerEl) lastTriggerEl.focus();
  }

  galleryItems.forEach((el) => {
    const idx = Number(el.dataset.index);
    el.addEventListener("click", () => openLightbox(idx, el));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx, el);
      }
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxBackdrop.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => showLightboxImage(currentImgIndex - 1));
  lightboxNext.addEventListener("click", () => showLightboxImage(currentImgIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (!lightbox.hidden) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showLightboxImage(currentImgIndex - 1);
      if (e.key === "ArrowRight") showLightboxImage(currentImgIndex + 1);
    } else if (mobileDrawer.classList.contains("open") && e.key === "Escape") {
      closeDrawer();
    }
  });

  /* ------------------------------------------------------------------------
     8. TABLE RESERVATION FORM & PRE-FILLED SPECIALS
     ------------------------------------------------------------------------ */
  const resForm = document.getElementById("reservationForm");
  const resDate = document.getElementById("resDate");
  const resNotes = document.getElementById("resNotes");
  const slotBtns = Array.from(document.querySelectorAll(".slot-btn"));
  const formError = document.getElementById("formError");
  const reserveConfirmation = document.getElementById("reserveConfirmation");
  const confirmRef = document.getElementById("confirmRef");
  const confirmSummary = document.getElementById("confirmSummary");
  const confirmWhatsappBtn = document.getElementById("confirmWhatsappBtn");
  const newBookingBtn = document.getElementById("newBookingBtn");

  let selectedTime = "8:15 PM";

  // Default reservation date to today (local YYYY-MM-DD)
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const todayISO = `${yyyy}-${mm}-${dd}`;
  resDate.min = todayISO;
  resDate.value = todayISO;

  slotBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      slotBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedTime = btn.dataset.time;
    });
  });

  // Pre-fill special dish from Chef's Specials cards
  document.querySelectorAll("[data-prefill-dish]").forEach((link) => {
    link.addEventListener("click", () => {
      const dish = link.dataset.prefillDish;
      if (resNotes) {
        const prefix = `Interested in the ${dish}.`;
        if (!resNotes.value.includes(dish)) {
          resNotes.value = resNotes.value ? `${resNotes.value.trim()} ${prefix}` : prefix;
        }
      }
      // Ensure form is visible if confirmation was previously shown
      if (!reserveConfirmation.hidden) {
        reserveConfirmation.hidden = true;
        resForm.hidden = false;
      }
    });
  });

  function formatDisplayDate(iso) {
    const parts = iso.split("-").map(Number);
    if (parts.length !== 3) return iso;
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    return d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  resForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formError.hidden = true;

    const name = document.getElementById("guestName").value.trim();
    const phone = document.getElementById("guestPhone").value.trim();
    const dateVal = resDate.value;
    const guests = document.getElementById("resGuests").value;
    const seating = document.getElementById("resSeating").value;
    const notes = resNotes.value.trim();

    if (!name || name.length < 2) {
      formError.textContent = "Please enter your full name to reserve a table.";
      formError.hidden = false;
      document.getElementById("guestName").focus();
      return;
    }

    if (!phone || phone.replace(/\D/g, "").length < 8) {
      formError.textContent = "Please enter a valid phone or WhatsApp number.";
      formError.hidden = false;
      document.getElementById("guestPhone").focus();
      return;
    }

    if (!dateVal) {
      formError.textContent = "Please select your preferred dining date.";
      formError.hidden = false;
      resDate.focus();
      return;
    }

    const refCode = `ZE-${Math.floor(1000 + Math.random() * 9000)}`;
    const readableDate = formatDisplayDate(dateVal);

    confirmRef.textContent = refCode;
    confirmSummary.innerHTML = `
      <div><strong>Guest:</strong> ${escapeHtml(name)}</div>
      <div><strong>Party:</strong> ${guests} Guests &middot; ${escapeHtml(seating)}</div>
      <div><strong>Date &amp; Time:</strong> ${escapeHtml(readableDate)} at ${escapeHtml(selectedTime)}</div>
      ${notes ? `<div><strong>Notes:</strong> ${escapeHtml(notes)}</div>` : ""}
    `;

    const waText = [
      `Hello Zafran & Ember! I'd like to confirm my reservation request:`,
      `Ref: ${refCode}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Guests: ${guests}`,
      `Seating: ${seating}`,
      `Date: ${readableDate}`,
      `Time: ${selectedTime}`,
      notes ? `Notes: ${notes}` : ""
    ]
      .filter(Boolean)
      .join("\n");

    confirmWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
    resForm.hidden = true;
    reserveConfirmation.hidden = false;
    reserveConfirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  newBookingBtn.addEventListener("click", () => {
    resForm.reset();
    resDate.value = todayISO;
    slotBtns.forEach((b) => b.classList.toggle("active", b.dataset.time === "8:15 PM"));
    selectedTime = "8:15 PM";
    reserveConfirmation.hidden = true;
    resForm.hidden = false;
  });

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => {
      const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return map[ch];
    });
  }

  /* ------------------------------------------------------------------------
     9. LIVE OPENING HOURS STATUS (Mumbai IST)
     ------------------------------------------------------------------------ */
  const openStatus = document.getElementById("openStatus");

  function updateOpenStatus() {
    if (!openStatus) return;
    try {
      const now = new Date();
      const istParts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(now);

      const weekday = istParts.find((p) => p.type === "weekday")?.value;
      const hour = Number(istParts.find((p) => p.type === "hour")?.value || 0);
      const minute = Number(istParts.find((p) => p.type === "minute")?.value || 0);
      const totalMins = hour * 60 + minute;

      if (weekday === "Mon") {
        openStatus.textContent = "Closed Today";
        openStatus.classList.remove("is-open");
        return;
      }

      const isWeekend = weekday === "Sat" || weekday === "Sun";
      const lunchStart = isWeekend ? 12 * 60 : 12 * 60 + 30;
      const lunchEnd = isWeekend ? 16 * 60 : 15 * 60 + 30;
      const dinnerStart = isWeekend ? 18 * 60 + 30 : 19 * 60;
      const dinnerEnd = isWeekend ? 23 * 60 + 45 : 23 * 60 + 30;

      if (
        (totalMins >= lunchStart && totalMins < lunchEnd) ||
        (totalMins >= dinnerStart && totalMins < dinnerEnd)
      ) {
        openStatus.textContent = "Open Now";
        openStatus.classList.add("is-open");
      } else if (totalMins < lunchStart) {
        openStatus.textContent = isWeekend ? "Opens 12:00 PM" : "Opens 12:30 PM";
        openStatus.classList.remove("is-open");
      } else if (totalMins < dinnerStart) {
        openStatus.textContent = isWeekend ? "Dinner at 6:30 PM" : "Dinner at 7:00 PM";
        openStatus.classList.remove("is-open");
      } else {
        openStatus.textContent = "Closed for Tonight";
        openStatus.classList.remove("is-open");
      }
    } catch {
      openStatus.textContent = "Tue–Sun Open";
    }
  }

  updateOpenStatus();

  // Dynamic footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
