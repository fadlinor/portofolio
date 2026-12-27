document.addEventListener("DOMContentLoaded", () => {
  const accountGrid = document.getElementById("accountGrid");
  const emptyState = document.getElementById("emptyState");
  const detail = document.getElementById("accountDetail");
  const filterButtons = [...document.querySelectorAll(".filter-button")];
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  let activeFilter = "all";
  let currentPage = 1;
  const accountsPerPage = 10;
  const searchInput = document.getElementById("accountSearch");
  const pagination = document.getElementById("accountPagination");
  let currentEvidence = [];
  let currentEvidenceIndex = 0;

  const platformName = (platform) => platform === "instagram" ? "Instagram" : "TikTok";
  const platformBadge = (platform) => {
    if (platform === "instagram") {
      return `<img class="platform-icon" src="assets/icons/instagram.png" alt="" aria-hidden="true">`;
    }
    if (platform === "tiktok") {
      return `<img class="platform-icon" src="assets/icons/tiktok.png" alt="" aria-hidden="true">`;
    }
    // File logo TikTok belum tersedia di assets/icons, jadi tampilkan nama platform tanpa simbol pengganti.
    return "";
  };
  const safeText = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));

  function renderSocialLinks() {
    const container = document.getElementById("contactSocialLinks");
    if (!container) return;
    const links = (typeof SOCIAL_LINKS !== "undefined" ? SOCIAL_LINKS : [])
      .filter(item => !["gmail", "email"].includes(String(item.platform || "").toLowerCase()));
    container.innerHTML = links.map(item => {
      const platform = String(item.platform || "").toLowerCase();
      const isDirect = platform === "whatsapp" || platform === "gmail" || platform === "email";
      const linkClass = isDirect ? "social-link contact-direct-link" : "social-link contact-social-link";
      const targetAttrs = String(item.url || "").startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"';
      return `
        <a class="${linkClass}" data-platform="${safeText(platform)}" href="${safeText(item.url || "#")}" ${targetAttrs}>
          <span class="social-symbol">
            <img src="${safeText(item.icon)}" alt="" loading="lazy" aria-hidden="true"
                 onerror="this.closest('.social-symbol').classList.add('icon-missing'); this.remove();">
          </span>
          <span class="social-link-copy"><strong>${safeText(item.label || item.platform)}</strong><small>${isDirect ? (platform === "whatsapp" ? "" : "Send an email") : ""}</small></span>
          <b aria-hidden="true">↗</b>
        </a>
      `;
    }).join("");
  }

  function getFilteredAccounts() {
    const keyword = (searchInput?.value || "").trim().toLocaleLowerCase("id");

    return PORTFOLIO_ACCOUNTS
      .filter(account => {
        const matchesPlatform = activeFilter === "all" || account.platform === activeFilter;
        const searchable = `${account.name || ""} ${account.handle || ""} ${account.platform || ""}`.toLocaleLowerCase("id");
        return matchesPlatform && searchable.includes(keyword);
      })
      .sort((a, b) =>
        String(a.name || "").localeCompare(String(b.name || ""), "id", {
          sensitivity: "base",
          numeric: true
        })
      );
  }

  function renderCounts() {
    const instagram = PORTFOLIO_ACCOUNTS.filter(a => a.platform === "instagram").length;
    const tiktok = PORTFOLIO_ACCOUNTS.filter(a => a.platform === "tiktok").length;
    document.getElementById("allCount").textContent = PORTFOLIO_ACCOUNTS.length;
    document.getElementById("instagramCount").textContent = instagram;
    document.getElementById("tiktokCount").textContent = tiktok;
    document.getElementById("metricAccounts").textContent = PORTFOLIO_ACCOUNTS.length;
    document.getElementById("metricEvidence").textContent = PORTFOLIO_ACCOUNTS.reduce((sum, a) => sum + (a.evidence?.length || 0), 0);
  }

  function renderAccounts() {
    const accounts = getFilteredAccounts();
    const totalPages = Math.max(1, Math.ceil(accounts.length / accountsPerPage));
    currentPage = Math.min(currentPage, totalPages);
    const startIndex = (currentPage - 1) * accountsPerPage;
    const visibleAccounts = accounts.slice(startIndex, startIndex + accountsPerPage);

    accountGrid.innerHTML = visibleAccounts.map(account => {
      const evidenceCount = account.evidence?.length || 0;
      const statusText = evidenceCount ? `${evidenceCount} bukti performa` : "Profil akun";
      return `
      <article class="account-card" role="button" tabindex="0" data-account-id="${safeText(account.id)}"
        aria-label="Lihat detail portofolio ${safeText(account.name)}">
        <div class="account-card-top">
          <div class="account-card-identity">
            <div class="account-logo-wrap">
              <img class="account-logo" src="${safeText(account.logo)}" alt="Logo ${safeText(account.name)}" loading="lazy"
                onerror="this.style.visibility='hidden'">
            </div>
            <div class="account-card-title">
              <h3>${safeText(account.name)}</h3>
              <p class="account-handle">${safeText(account.handle || "")}</p>
            </div>
          </div>
          <span class="platform-tag">${platformBadge(account.platform)}<span>${platformName(account.platform)}</span></span>
        </div>
        <div class="account-card-meta">
          <span class="account-evidence-count"><i aria-hidden="true"></i>${statusText}</span>
          <span class="account-card-open">View case study <b aria-hidden="true">↗</b></span>
        </div>
      </article>`;
    }).join("");

    emptyState.hidden = accounts.length > 0;
    accountGrid.hidden = accounts.length === 0;
    document.getElementById("searchResultCount").textContent = `${accounts.length} akun ditemukan`;

    if (pagination) {
      const firstPage = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
      const pageWindow = Array.from({ length: Math.min(5, totalPages) }, (_, i) => firstPage + i);
      pagination.innerHTML = totalPages > 1
        ? `<button class="page-arrow" type="button" data-page="${Math.max(1, currentPage - 1)}" ${currentPage === 1 ? "disabled" : ""} aria-label="Halaman sebelumnya">←</button>
           ${pageWindow.map(page => `<button class="page-number ${page === currentPage ? "active" : ""}" type="button" data-page="${page}" aria-current="${page === currentPage ? "page" : "false"}">${page}</button>`).join("")}
           <button class="page-arrow" type="button" data-page="${Math.min(totalPages, currentPage + 1)}" ${currentPage === totalPages ? "disabled" : ""} aria-label="Halaman berikutnya">→</button>`
        : "";
      pagination.querySelectorAll("[data-page]").forEach(button => {
        button.addEventListener("click", () => {
          currentPage = Number(button.dataset.page);
          renderAccounts();
          accountGrid.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    }

    accountGrid.querySelectorAll("[data-account-id]").forEach(card => {
      card.addEventListener("click", (event) => {
        if (event.target.closest(".platform-tag")) return;
        openAccount(card.dataset.accountId);
      });
      card.addEventListener("keydown", (event) => {
        if (event.target.closest(".platform-tag")) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openAccount(card.dataset.accountId);
        }
      });
    });
  }

  function setFilter(filter) {
    activeFilter = filter;
    currentPage = 1;
    filterButtons.forEach(button => button.classList.toggle("active", button.dataset.filter === filter));
    detail.hidden = true;
    accountGrid.hidden = false;
    renderAccounts();
  }

  function openAccount(id) {
    const account = PORTFOLIO_ACCOUNTS.find(item => item.id === id);
    if (!account) return;
    document.getElementById("detailLogo").src = account.logo;
    document.getElementById("detailName").textContent = account.name;
    document.getElementById("detailPlatform").textContent = `${platformName(account.platform)} ${account.handle ? "· " + account.handle : ""}`;
    document.getElementById("detailDescription").textContent = account.description || "Dokumentasi pengelolaan akun dan performa media sosial.";
    const profileLink = document.getElementById("detailProfileLink");
    profileLink.href = account.profileUrl || "#";
    profileLink.hidden = !account.profileUrl;
    const documentedHighlights = [...(account.highlights || [])];
    const number = value => Number(String(value || "").replace(/[^0-9.,]/g, "").replace(",", ".")) || 0;
    const highestHighlight = documentedHighlights.sort((a, b) => number(b.value) - number(a.value))[0];
    const statItems = [
      highestHighlight ? { value: highestHighlight.value, label: "Highest documented milestone" } : null,
      { value: String(account.evidence?.length || 0), label: "Performance documents" },
      { value: platformName(account.platform), label: "Platform" }
    ].filter(Boolean);
    document.getElementById("detailStats").innerHTML = statItems.map((item, index) => `
      <div class="detail-stat ${index === 0 ? "detail-stat-featured" : ""}">
        <span class="detail-stat-label">${safeText(item.label)}</span>
        <strong>${safeText(item.value)}</strong>
      </div>
    `).join("");
    currentEvidence = account.evidence || [];
    document.getElementById("galleryCount").textContent = `${currentEvidence.length} DOCUMENT(S)`;
    document.getElementById("evidenceGrid").innerHTML = currentEvidence.map((item, index) => `
      <button class="evidence-card" type="button" data-evidence-index="${index}" aria-label="Perbesar dokumentasi: ${safeText(item.title)}">
        <span class="evidence-image-wrap">
          <img src="${safeText(item.image)}" alt="${safeText(item.title)}" loading="lazy">
          <span class="evidence-index">DOCUMENT ${String(index + 1).padStart(2, "0")}</span>
          <span class="evidence-zoom" aria-hidden="true">↗</span>
        </span>
        <span class="evidence-caption"><b>${safeText(item.title)}</b><small>${safeText(item.period || "Performance evidence")}</small></span>
      </button>
    `).join("") || '<div class="evidence-empty"><span>DOCUMENTATION IN PROGRESS</span><p>Dokumentasi performa untuk akun ini belum ditambahkan.</p></div>';
    document.getElementById("evidenceGrid").querySelectorAll("[data-evidence-index]").forEach(button => {
      button.addEventListener("click", () => showLightbox(Number(button.dataset.evidenceIndex)));
    });
    accountGrid.hidden = true;
    emptyState.hidden = true;
    detail.hidden = false;
    detail.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function showLightbox(index) {
    if (!currentEvidence.length) return;
    currentEvidenceIndex = (index + currentEvidence.length) % currentEvidence.length;
    const item = currentEvidence[currentEvidenceIndex];
    lightboxImage.src = item.image;
    document.getElementById("lightboxCaption").textContent = item.title || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }
  function moveLightbox(direction) {
    showLightbox(currentEvidenceIndex + direction);
  }

  filterButtons.forEach(button => button.addEventListener("click", () => setFilter(button.dataset.filter)));
  document.querySelectorAll("[data-case-filter]").forEach(link => {
    link.addEventListener("click", () => {
      const filter = link.dataset.caseFilter;
      const search = link.dataset.caseSearch || "";
      if (searchInput) searchInput.value = search;
      setFilter(filter);
    });
  });
  searchInput?.addEventListener("input", () => {
    currentPage = 1;
    detail.hidden = true;
    accountGrid.hidden = false;
    renderAccounts();
  });
  document.getElementById("backToAccounts").addEventListener("click", () => {
    detail.hidden = true;
    accountGrid.hidden = false;
    accountGrid.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => moveLightbox(-1));
  document.getElementById("lightboxNext").addEventListener("click", () => moveLightbox(1));
  lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") moveLightbox(-1);
    if (event.key === "ArrowRight") moveLightbox(1);
  });

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
  document.querySelectorAll(".dock-link").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  // Mobile portfolio behaves like a compact multi-page experience.
  // Desktop keeps the original continuous page layout.
  const mobileTabs = [...document.querySelectorAll("[data-mobile-tab]")];
  const mobilePageSections = [...document.querySelectorAll("main [data-mobile-page]")];
  const mobileQuery = window.matchMedia("(max-width: 800px)");

  function activateMobilePage(page, updateHash = true) {
    if (!page) return;
    document.body.dataset.mobilePage = page;
    mobileTabs.forEach(tab => {
      const active = tab.dataset.mobileTab === page;
      tab.classList.toggle("active", active);
      if (active) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });
    if (updateHash) {
      const target = mobileTabs.find(tab => tab.dataset.mobileTab === page);
      if (target) history.replaceState(null, "", target.getAttribute("href"));
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    // Reveal elements in the newly opened tab without waiting for a scroll event.
    mobilePageSections
      .filter(section => section.dataset.mobilePage === page)
      .forEach(section => section.querySelectorAll(".reveal").forEach(el => el.classList.add("visible")));
  }

  if (mobileQuery.matches) {
    const hashMap = {
      "#home": "home", "#about": "about", "#expertise": "about", "#approach": "about",
      "#case-studies": "views", "#achievements": "views", "#portfolio": "portfolio", "#contact": "contact"
    };
    activateMobilePage(hashMap[location.hash] || "home", false);
  }

  mobileTabs.forEach(tab => tab.addEventListener("click", event => {
    if (!mobileQuery.matches) return;
    event.preventDefault();
    activateMobilePage(tab.dataset.mobileTab);
  }));

  // Internal calls-to-action switch mobile tabs instead of jumping into hidden sections.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      if (!mobileQuery.matches || link.matches("[data-mobile-tab]")) return;
      const pageByHash = {
        "#home": "home", "#about": "about", "#expertise": "about", "#approach": "about",
        "#case-studies": "views", "#achievements": "views", "#portfolio": "portfolio", "#contact": "contact"
      };
      const page = pageByHash[link.getAttribute("href")];
      if (!page) return;
      event.preventDefault();
      activateMobilePage(page);
    });
  });

  window.addEventListener("resize", () => {
    if (!mobileQuery.matches) {
      delete document.body.dataset.mobilePage;
    } else if (!document.body.dataset.mobilePage) {
      activateMobilePage("home", false);
    }
  });

  // Reveal sections with a restrained, staggered entrance.
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -45px 0px" });

  document.querySelectorAll(".reveal").forEach((element, index) => {
    // Small stagger for elements that sit next to each other.
    const siblings = [...element.parentElement.querySelectorAll(":scope > .reveal")];
    const siblingIndex = Math.max(0, siblings.indexOf(element));
    element.style.setProperty("--reveal-delay", `${Math.min(siblingIndex * 110, 330)}ms`);
    revealObserver.observe(element);
  });

  // Active navigation follows the section currently in view.
  const pageSections = [...document.querySelectorAll("main section[id]")];
  const navItems = [...document.querySelectorAll(".nav-link, .dock-link")];
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navItems.forEach(link => {
        // Mobile tabs are controlled by activateMobilePage, not scroll position.
        if (link.classList.contains("dock-link") && mobileQuery.matches) return;
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        if (link.classList.contains("dock-link")) link.setAttribute("aria-current", link.classList.contains("active") ? "location" : "false");
      });
    });
  }, { rootMargin: "-38% 0px -52% 0px", threshold: 0 });
  pageSections.forEach(section => sectionObserver.observe(section));

  const progress = document.getElementById("scrollProgress");
  const header = document.querySelector(".site-header");
  const heroVisual = document.querySelector(".hero-visual");
  let scrollTicking = false;

  function updateScrollEffects() {
    const scrollY = window.scrollY;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${scrollable > 0 ? (scrollY / scrollable) * 100 : 0}%`;
    header.classList.toggle("is-scrolled", scrollY > 18);

    // Very subtle hero parallax; disabled on small screens and reduced-motion.
    if (heroVisual && window.innerWidth > 650 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const shift = Math.min(scrollY * 0.075, 42);
      heroVisual.style.setProperty("--hero-shift", `${shift}px`);
    } else if (heroVisual) {
      heroVisual.style.setProperty("--hero-shift", "0px");
    }
    scrollTicking = false;
  }

  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateScrollEffects);
      scrollTicking = true;
    }
  }, { passive: true });
  updateScrollEffects();


  // Spotlight follows pointer inside cards; desktop-only 3D tilt is deliberately subtle.
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (finePointer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.addEventListener("pointermove", event => {
      const card = event.target.closest(".account-card, .expertise-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    }, { passive: true });

    document.querySelectorAll(".button, .nav-contact").forEach(button => {
      button.addEventListener("pointermove", event => {
        const rect = button.getBoundingClientRect();
        const dx = (event.clientX - rect.left - rect.width / 2) * 0.08;
        const dy = (event.clientY - rect.top - rect.height / 2) * 0.08;
        button.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      button.addEventListener("pointerleave", () => { button.style.transform = ""; });
    });

    document.querySelectorAll(".account-card, .expertise-card").forEach(card => {
      card.addEventListener("pointermove", event => {
        if (window.innerWidth < 900) return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 2.2).toFixed(2)}deg) rotateY(${(x * 2.2).toFixed(2)}deg) translateY(-5px)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }

  renderCounts();
  renderAccounts();
  renderSocialLinks();
});
