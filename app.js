import { PROFILE_DATA } from "./profile-data.js";

function renderAll() {
  document.getElementById("hero-sub").textContent = PROFILE_DATA.subtitle;
  document.getElementById("year-now").textContent = String(new Date().getFullYear());

  // About paragraphs
  document.getElementById("about-paragraphs").replaceChildren(
    ...PROFILE_DATA.about.paragraphs.map((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      return p;
    })
  );

  // Tools Dock
  const noteEl = document.getElementById("tool-active-note");
  document.getElementById("tools-dock").replaceChildren(
    ...PROFILE_DATA.tools.map((tool, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tool-tile";
      btn.style.setProperty("--tool-delay", `${i * 180}ms`);
      btn.innerHTML = `
        <span class="tool-glyph" style="background:${tool.color}">${tool.glyph}</span>
        <span class="tool-name">${tool.name}</span>
      `;
      const showNote = () => {
        noteEl.textContent = `${tool.name} — ${tool.sub}`;
      };
      btn.addEventListener("mouseenter", showNote);
      btn.addEventListener("click", showNote);
      return btn;
    })
  );

  // 3D Orbit Carousel
  let orbitIndex = 0;
  const orbitContainer = document.getElementById("orbit-cards");
  const orbitItems = PROFILE_DATA.orbitProjects;

  const updateOrbit = () => {
    const cards = [...orbitContainer.children];
    const total = cards.length;
    cards.forEach((card, idx) => {
      let offset = idx - orbitIndex;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const abs = Math.abs(offset);
      const tx = offset * 260;
      const tz = -abs * 130;
      const ry = -offset * 16;
      const scale = Math.max(0.76, 1 - abs * 0.12);

      card.classList.toggle("is-center", offset === 0);
      card.style.transform = `translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${scale})`;
      card.style.zIndex = String(10 - abs);
      card.style.opacity = abs > 2 ? "0" : String(1 - abs * 0.2);
    });
  };

  orbitContainer.replaceChildren(
    ...orbitItems.map((proj, idx) => {
      const card = document.createElement("article");
      card.className = "orbit-card";
      card.style.background = `linear-gradient(155deg, ${proj.accent}, #ffffff)`;
      card.innerHTML = `
        <span class="orbit-tag">${proj.tag}</span>
        <div>
          <h3>${proj.title}</h3>
          <p style="margin-top:10px;">${proj.summary}</p>
        </div>
        <a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="work-link">View on GitHub &rarr;</a>
      `;
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        orbitIndex = idx;
        updateOrbit();
      });
      return card;
    })
  );
  updateOrbit();

  document.getElementById("orbit-prev").addEventListener("click", () => {
    orbitIndex = (orbitIndex - 1 + orbitItems.length) % orbitItems.length;
    updateOrbit();
  });
  document.getElementById("orbit-next").addEventListener("click", () => {
    orbitIndex = (orbitIndex + 1) % orbitItems.length;
    updateOrbit();
  });

  // Auto-rotate Orbit every 4.8s when not reduced-motion
  let orbitTimer = null;
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    orbitTimer = setInterval(() => {
      orbitIndex = (orbitIndex + 1) % orbitItems.length;
      updateOrbit();
    }, 4800);
    orbitContainer.addEventListener("mouseenter", () => clearInterval(orbitTimer));
  }

  // Work Carousel
  const workTrack = document.getElementById("work-track");
  let workOffset = 0;
  workTrack.replaceChildren(
    ...PROFILE_DATA.workProjects.map((p) => {
      const card = document.createElement("article");
      card.className = "work-card";
      card.innerHTML = `
        <div class="work-thumb" style="background:${p.gradient}">
          <span class="work-cat">${p.category}</span>
          <h3>${p.title}</h3>
        </div>
        <div class="work-body">
          <p>${p.desc}</p>
          <div class="work-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
          <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="work-link">Explore Repo &rarr;</a>
        </div>
      `;
      return card;
    })
  );

  const slideWork = (dir) => {
    const maxIndex = Math.max(0, PROFILE_DATA.workProjects.length - 3);
    workOffset = workOffset + dir;
    if (workOffset > maxIndex) workOffset = 0;
    if (workOffset < 0) workOffset = maxIndex;
    workTrack.style.transform = `translateX(-${workOffset * 382}px)`;
  };
  document.getElementById("work-prev").addEventListener("click", () => slideWork(-1));
  document.getElementById("work-next").addEventListener("click", () => slideWork(1));

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const workTimer = setInterval(() => slideWork(1), 5200);
    workTrack.addEventListener("mouseenter", () => clearInterval(workTimer));
  }

  // Never Stand Still Marquee Wall
  const buildWallRow = (id, items) => {
    const row = document.getElementById(id);
    const doubled = [...items, ...items];
    row.replaceChildren(
      ...doubled.map((w) => {
        const div = document.createElement("div");
        div.className = `wall-card tone-${w.tone}`;
        div.innerHTML = `<span>${w.sub}</span><strong>${w.title}</strong>`;
        return div;
      })
    );
  };
  buildWallRow("wall-row-1", PROFILE_DATA.wallCards);
  buildWallRow("wall-row-2", [...PROFILE_DATA.wallCards].reverse());

  // Services Bento
  document.getElementById("services-bento").replaceChildren(
    ...PROFILE_DATA.services.map((s, idx) => {
      const card = document.createElement("article");
      card.className = `srv-card variant-${s.variant} reveal`;
      card.innerHTML = `
        <span class="kicker ${s.variant === "burgundy" ? "light" : ""}">0${idx + 1}</span>
        <div>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
        </div>
      `;
      return card;
    })
  );

  // FAQ Accordion with smooth grid-rows transition
  document.getElementById("faq-list").replaceChildren(
    ...PROFILE_DATA.faqs.map((item, idx) => {
      const wrap = document.createElement("div");
      wrap.className = "faq-item";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "faq-trigger";
      btn.setAttribute("aria-expanded", String(idx === 0));
      btn.innerHTML = `<span>${item.q}</span><span class="faq-plus" aria-hidden="true">+</span>`;

      const panel = document.createElement("div");
      panel.className = `faq-panel${idx === 0 ? " is-open" : ""}`;
      panel.innerHTML = `<div class="faq-panel-inner"><p>${item.a}</p></div>`;

      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        panel.classList.toggle("is-open", !expanded);
      });

      wrap.append(btn, panel);
      return wrap;
    })
  );
}

function initInteractions() {
  // Hanging ID Card: cursor-reactive pendulum swing + click-to-flip
  const idCard = document.getElementById("id-card");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const hoverCapable = window.matchMedia("(hover: hover)");

  idCard.addEventListener("click", () => {
    idCard.classList.toggle("is-flipped");
    idCard.style.transform = "";
  });

  if (!reduceMotion.matches && hoverCapable.matches) {
    idCard.addEventListener("pointermove", (e) => {
      const rect = idCard.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      const rz = nx * 14;
      const ry = nx * 18 + (idCard.classList.contains("is-flipped") ? 180 : 0);
      const rx = -ny * 12;
      idCard.classList.add("is-hovering");
      idCard.style.transform = `rotateZ(${rz.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });

    idCard.addEventListener("pointerleave", () => {
      idCard.classList.remove("is-hovering");
      idCard.style.transform = "";
    });
  }

  // Mobile Menu
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll Reveal with smooth stagger
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e, idx) => {
        if (e.isIntersecting) {
          e.target.style.transitionDelay = `${(idx % 4) * 70}ms`;
          e.target.classList.add("is-visible");
          revealObs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

  // 3D Pointer Tilt & Spotlight Sheen on Hero, Work, Orbit & Service Cards
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const canHover = window.matchMedia("(hover: hover)");
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".work-card, .srv-card, .portrait-stage, .orbit-card.is-center");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    if (!reduce.matches && canHover.matches) {
      const rx = -((y - rect.height / 2) / (rect.height / 2)) * 5;
      const ry = ((x - rect.width / 2) / (rect.width / 2)) * 5;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-5px)`;
    }
  });
  document.addEventListener(
    "pointerleave",
    (e) => {
      const card = e.target.closest?.(".work-card, .srv-card, .portrait-stage, .orbit-card.is-center");
      if (card) card.style.transform = "";
    },
    true
  );

  // Section Counter & Active Nav
  const bands = [...document.querySelectorAll("[data-label]")];
  const counterEl = document.getElementById("section-counter");
  const navAnchors = [...document.querySelectorAll(".nav-links a")];

  const updateSection = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));

    let active = bands[0];
    for (const band of bands) {
      if (window.scrollY >= band.offsetTop - 180) active = band;
    }
    if (active) {
      counterEl.textContent = active.dataset.label;
      navAnchors.forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("href") === `#${active.id}`);
      });
    }
  };
  window.addEventListener("scroll", updateSection, { passive: true });
  updateSection();
}

renderAll();
initInteractions();
