import { PROFILE_DATA } from "./profile-data.js";

const ICONS = {
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
  palette: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg>`,
  braces: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"></path><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"></path></svg>`,
  atom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"></circle><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"></path><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"></path></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>`,
  server: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"></rect><rect width="20" height="8" x="2" y="14" rx="2" ry="2"></rect><line x1="6" x2="6.01" y1="6" y2="6"></line><line x1="6" x2="6.01" y1="18" y2="18"></line></svg>`,
  git: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="18" r="3"></circle><circle cx="6" cy="6" r="3"></circle><circle cx="18" cy="6" r="3"></circle><path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"></path><path d="M12 12v3"></path></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4l16 16M20 4 4 20"></path></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>`,
  wind: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"></path><path d="M9.6 4.6A2 2 0 1 1 11 8H2"></path><path d="M12.6 19.4A2 2 0 1 0 14 16H2"></path></svg>`,
  figma: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"></path><path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z"></path><path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z"></path><path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z"></path><path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"></path></svg>`,
};

function renderAvatar(containerId) {
  const el = document.getElementById(containerId);
  if (PROFILE_DATA.avatarUrl) {
    const img = document.createElement("img");
    img.src = PROFILE_DATA.avatarUrl;
    img.alt = `${PROFILE_DATA.name} portrait`;
    el.replaceChildren(img);
  } else {
    const span = document.createElement("span");
    span.className = "monogram-lg";
    span.textContent = PROFILE_DATA.initials;
    el.replaceChildren(span);
  }
}

function withViewTransition(updateFn) {
  if (
    document.startViewTransition &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    document.startViewTransition(updateFn);
  } else {
    updateFn();
  }
}

function renderPortfolio() {
  document.title = `${PROFILE_DATA.name} | ${PROFILE_DATA.roles[0]}`;
  document.getElementById("nav-brand").textContent = PROFILE_DATA.brandLogo;
  document.getElementById("footer-brand").textContent = PROFILE_DATA.brandLogo;
  document.getElementById("footer-name").textContent = PROFILE_DATA.name;
  document.getElementById("footer-year").textContent = String(new Date().getFullYear());
  document.getElementById("availability-text").textContent = PROFILE_DATA.availabilityText;
  document.getElementById("hero-name").textContent = PROFILE_DATA.name;
  document.getElementById("hero-bio").textContent = PROFILE_DATA.heroBio;
  document.getElementById("resume-btn").href = PROFILE_DATA.resumeUrl;

  renderAvatar("hero-avatar");
  renderAvatar("about-avatar");

  // Hero Metrics
  document.getElementById("hero-metrics").replaceChildren(
    ...PROFILE_DATA.metrics.map((m) => {
      const div = document.createElement("div");
      div.className = "metric-item";
      div.innerHTML = `<strong>${m.value}</strong><span>${m.label}</span>`;
      return div;
    })
  );

  // Dual Marquee (repeated twice for seamless loop)
  const marqueeText = PROFILE_DATA.marqueeItems.map((t) => `${t} ✦`).join(" ");
  const buildTrack = (id) => {
    const el = document.getElementById(id);
    el.innerHTML = `<span>${marqueeText}</span><span>${marqueeText}</span>`;
  };
  buildTrack("marquee-top");
  buildTrack("marquee-bottom");

  // About
  document.getElementById("about-heading").textContent = PROFILE_DATA.about.heading;
  document.getElementById("about-badge-val").textContent = PROFILE_DATA.about.badgeValue;
  document.getElementById("about-badge-lbl").textContent = PROFILE_DATA.about.badgeLabel;
  document.getElementById("about-paragraphs").replaceChildren(
    ...PROFILE_DATA.about.paragraphs.map((p) => {
      const el = document.createElement("p");
      el.textContent = p;
      return el;
    })
  );
  document.getElementById("about-stats").replaceChildren(
    ...PROFILE_DATA.about.stats.map((s) => {
      const card = document.createElement("div");
      card.className = "glass-card stat-card";
      card.innerHTML = `<strong>${s.value}</strong><span>${s.label}</span>`;
      return card;
    })
  );

  // Skills
  document.getElementById("skills-grid").replaceChildren(
    ...PROFILE_DATA.skills.map((s) => {
      const card = document.createElement("article");
      card.className = "glass-card tilt-card skill-card reveal";
      card.innerHTML = `
        <div class="skill-icon">${ICONS[s.icon] ?? ICONS.code}</div>
        <div>
          <h3>${s.name}</h3>
          <p>${s.desc}</p>
        </div>
        <div class="skill-bar" aria-hidden="true">
          <div class="skill-bar-fill" style="width:${s.level}%"></div>
        </div>
      `;
      return card;
    })
  );

  // Project Filters & Grid
  let activeCategory = "All";
  const filtersEl = document.getElementById("project-filters");
  const projectsGrid = document.getElementById("projects-grid");

  const renderProjects = () => {
    const list =
      activeCategory === "All"
        ? PROFILE_DATA.projects
        : PROFILE_DATA.projects.filter((p) => p.category === activeCategory);

    projectsGrid.replaceChildren(
      ...list.map((p) => {
        const card = document.createElement("article");
        card.className = "glass-card tilt-card project-card";
        card.innerHTML = `
          <div class="project-thumb" style="background:${p.gradient}">${p.title}</div>
          <div class="project-body">
            <h3>${p.title}</h3>
            <p>${p.description}</p>
            <div class="project-tags">${p.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("")}</div>
            <div class="project-links">
              <a href="${p.liveUrl}">Live Demo &rarr;</a>
              <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        `;
        return card;
      })
    );
  };

  filtersEl.replaceChildren(
    ...PROFILE_DATA.projectCategories.map((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(cat === activeCategory));
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        activeCategory = cat;
        filtersEl.querySelectorAll(".filter-btn").forEach((b) =>
          b.setAttribute("aria-selected", String(b === btn))
        );
        withViewTransition(renderProjects);
      });
      return btn;
    })
  );
  renderProjects();

  // Experience Timeline
  document.getElementById("experience-timeline").replaceChildren(
    ...PROFILE_DATA.experience.map((exp) => {
      const item = document.createElement("article");
      item.className = "glass-card timeline-item reveal";
      item.innerHTML = `
        <span class="timeline-node" aria-hidden="true"></span>
        <span class="timeline-period">${exp.period}</span>
        <h3>${exp.role}</h3>
        <div class="timeline-company">${exp.company}</div>
        <p class="timeline-summary">${exp.summary}</p>
        <div class="project-tags">${exp.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("")}</div>
      `;
      return item;
    })
  );

  // Services
  document.getElementById("services-grid").replaceChildren(
    ...PROFILE_DATA.services.map((srv) => {
      const card = document.createElement("article");
      card.className = "glass-card tilt-card service-card reveal";
      card.innerHTML = `
        <div class="skill-icon">${ICONS.layers}</div>
        <h3>${srv.title}</h3>
        <p>${srv.desc}</p>
      `;
      return card;
    })
  );

  // Testimonials
  document.getElementById("testimonials-grid").replaceChildren(
    ...PROFILE_DATA.testimonials.map((t) => {
      const card = document.createElement("article");
      card.className = "glass-card testimonial-card reveal";
      card.innerHTML = `
        <div class="stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
        <p class="testimonial-quote">"${t.quote}"</p>
        <div class="testimonial-author">
          <div class="author-avatar">${t.initials}</div>
          <div>
            <strong>${t.name}</strong>
            <span>${t.title}</span>
          </div>
        </div>
      `;
      return card;
    })
  );

  // Contact & Footer
  const emailLink = document.getElementById("contact-email");
  emailLink.textContent = PROFILE_DATA.email;
  emailLink.href = `mailto:${PROFILE_DATA.email}`;
  document.getElementById("contact-location").textContent = PROFILE_DATA.location;

  document.getElementById("contact-socials").replaceChildren(
    ...PROFILE_DATA.socials.map((s) => {
      const a = document.createElement("a");
      a.href = s.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "social-square";
      a.setAttribute("aria-label", s.name);
      a.innerHTML = ICONS[s.id] ?? ICONS.globe;
      return a;
    })
  );

  document.getElementById("footer-skills").replaceChildren(
    ...PROFILE_DATA.footerSkills.map((sk) => {
      const li = document.createElement("li");
      li.textContent = sk;
      return li;
    })
  );

  const waUrl = `https://wa.me/${PROFILE_DATA.whatsappNumber}?text=${encodeURIComponent(PROFILE_DATA.whatsappMessage)}`;
  document.getElementById("floating-wa").href = waUrl;
}

function initTypewriter() {
  const el = document.getElementById("hero-role");
  const roles = PROFILE_DATA.roles;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = roles[0];
    return;
  }

  const textSpan = document.createElement("span");
  const cursor = document.createElement("span");
  cursor.className = "type-cursor";
  cursor.setAttribute("aria-hidden", "true");
  el.replaceChildren(textSpan, cursor);

  let r = 0;
  let c = 0;
  let deleting = false;

  const step = () => {
    const word = roles[r];
    if (deleting) {
      c--;
      textSpan.textContent = word.slice(0, c);
      if (c === 0) {
        deleting = false;
        r = (r + 1) % roles.length;
        setTimeout(step, 300);
        return;
      }
      setTimeout(step, 38);
    } else {
      c++;
      textSpan.textContent = word.slice(0, c);
      if (c === word.length) {
        deleting = true;
        setTimeout(step, 2000);
        return;
      }
      setTimeout(step, 70);
    }
  };
  step();
}

function initThemeAndNav() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggle = document.getElementById("theme-toggle");
  const sysDark = window.matchMedia("(prefers-color-scheme: dark)");

  toggle.addEventListener("click", () => {
    const current = meta.content === "light" || meta.content === "dark"
      ? meta.content
      : sysDark.matches ? "dark" : "light";
    const target = current === "dark" ? "light" : "dark";
    const sys = sysDark.matches ? "dark" : "light";
    withViewTransition(() => {
      try {
        if (target === sys) {
          localStorage.removeItem("color-scheme");
          meta.content = "dark light";
        } else {
          localStorage.setItem("color-scheme", target);
          meta.content = target;
        }
      } catch {
        meta.content = target;
      }
    });
  });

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
}

function initInteractions() {
  // Scroll reveals with stagger
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${(idx % 5) * 65}ms`;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Scroll Progress Bar & Active Nav Link
  const sections = [...document.querySelectorAll("main section[id]")];
  const navItems = [...document.querySelectorAll(".nav-links a")];
  const updateScroll = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));

    let currentId = "home";
    for (const sec of sections) {
      if (window.scrollY >= sec.offsetTop - 160) currentId = sec.id;
    }
    navItems.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === `#${currentId}`);
    });
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  // Interactive Network Topology Canvas
  initNetworkCanvas();

  // Spotlight & 3D Tilt
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const hover = window.matchMedia("(hover: hover)");
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".glass-card, .tilt-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    if (card.classList.contains("tilt-card") && !reduce.matches && hover.matches) {
      const rx = -((y - rect.height / 2) / (rect.height / 2)) * 4.5;
      const ry = ((x - rect.width / 2) / (rect.width / 2)) * 4.5;
      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
    }
  });

  document.addEventListener(
    "pointerleave",
    (e) => {
      const card = e.target.closest?.(".tilt-card");
      if (card) card.style.transform = "";
    },
    true
  );

  // Contact Form
  const toast = document.getElementById("toast");
  document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    toast.textContent = "Message ready! Opening your email client...";
    toast.classList.add("is-visible");
    setTimeout(() => toast.classList.remove("is-visible"), 2600);
    const subject = encodeURIComponent(document.getElementById("subject-input").value);
    const body = encodeURIComponent(document.getElementById("message-input").value);
    window.location.href = `mailto:${PROFILE_DATA.email}?subject=${subject}&body=${body}`;
    e.target.reset();
  });
}

function initNetworkCanvas() {
  const canvas = document.getElementById("net-canvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  const mouse = { x: -9999, y: -9999 };

  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  const nodeCount = Math.min(48, Math.floor(window.innerWidth / 28));
  const nodes = Array.from({ length: nodeCount }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
  }));

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(6, 182, 212, 0.45)";
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 140) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - dist / 140) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      const mDist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (mDist < 170) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(6, 182, 212, ${(1 - mDist / 170) * 0.38})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

async function initLiveGitHubStats() {
  try {
    const res = await fetch("https://api.github.com/users/devbykushan");
    if (!res.ok) return;
    const data = await res.json();
    if (typeof data.public_repos === "number") {
      const val = `${data.public_repos}+`;
      const badgeVal = document.getElementById("about-badge-val");
      if (badgeVal) badgeVal.textContent = val;
      const firstMetric = document.querySelector("#hero-metrics .metric-item strong");
      if (firstMetric) firstMetric.textContent = val;
    }
  } catch {
    // Offline or rate-limited: keep cached PROFILE_DATA values
  }
}

function initCommandPalette() {
  const dialog = document.getElementById("cmd-dialog");
  const input = document.getElementById("cmd-input");
  const list = document.getElementById("cmd-list");
  const openBtn = document.getElementById("cmd-btn");
  const closeBtn = document.getElementById("cmd-close");
  const toast = document.getElementById("toast");

  const commands = [
    { label: "Go to About", hint: "#about", run: () => location.assign("#about") },
    { label: "Go to Skills", hint: "#skills", run: () => location.assign("#skills") },
    { label: "Go to Projects", hint: "#projects", run: () => location.assign("#projects") },
    { label: "Go to Experience", hint: "#experience", run: () => location.assign("#experience") },
    { label: "Go to Services", hint: "#services", run: () => location.assign("#services") },
    { label: "Go to Contact", hint: "#contact", run: () => location.assign("#contact") },
    { label: "Open GitHub (@devbykushan)", hint: "External", run: () => window.open("https://github.com/devbykushan", "_blank", "noopener") },
    { label: "Open LinkedIn (Kushan Dewmina)", hint: "External", run: () => window.open("https://www.linkedin.com/in/kushan-dewmina-086191364/", "_blank", "noopener") },
    {
      label: "Copy Email Address",
      hint: PROFILE_DATA.email,
      run: async () => {
        try { await navigator.clipboard.writeText(PROFILE_DATA.email); } catch {}
        toast.textContent = `Copied: ${PROFILE_DATA.email}`;
        toast.classList.add("is-visible");
        setTimeout(() => toast.classList.remove("is-visible"), 2200);
      },
    },
    { label: "Toggle Dark / Light Theme", hint: "Appearance", run: () => document.getElementById("theme-toggle").click() },
  ];

  const renderCmds = (query = "") => {
    const q = query.trim().toLowerCase();
    const filtered = commands.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    list.replaceChildren(
      ...filtered.map((cmd) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cmd-item";
        btn.innerHTML = `<span>${cmd.label}</span><span class="cmd-hint">${cmd.hint}</span>`;
        btn.addEventListener("click", () => {
          dialog.close();
          cmd.run();
        });
        li.appendChild(btn);
        return li;
      })
    );
  };

  const openPalette = () => {
    input.value = "";
    renderCmds();
    dialog.showModal();
    input.focus();
  };

  openBtn?.addEventListener("click", openPalette);
  closeBtn?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
  input.addEventListener("input", () => renderCmds(input.value));
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      dialog.open ? dialog.close() : openPalette();
    }
  });
}

renderPortfolio();
initTypewriter();
initThemeAndNav();
initInteractions();
initLiveGitHubStats();
initCommandPalette();
