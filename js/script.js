// ---- Edit these three values with your real contact details ----
const CONFIG = {
  email: "mubbashir221@gmail.com",
  github: "https://github.com/mubashir-234",
  linkedin: "https://www.linkedin.com/in/mubashir-khan-1082a62b4/"
};

// ---- Project details (edit or add projects here) ----
const PROJECTS = [
  {
    id: "electrafind",
    title: "ElectraFind",
    cat: "web",
    featured: true,
    tag: "Web application, founder project",
    summary: "A platform that connects customers with electricians across Pakistan, with real-time booking and chat.",
    overview: "ElectraFind helps customers in Pakistan find and book electricians. Customers and electricians each get their own dashboard, and every booking can be followed and discussed in real time.",
    features: [
      "Sign-up and login with role-based routing, so customers and electricians see different dashboards",
      "Real-time booking updates and chat using Firestore listeners",
      "Google Maps, Places and Geocoding integration restricted to Pakistan",
      "Responsive interface with a yellow and black brand identity"
    ],
    stack: ["React", "Firebase", "Firestore", "Google Maps API", "Vercel"],
    repo: "https://github.com/mubashir-234/ElectraFind",
    role: "Founder and developer",
    status: "Deployed on Vercel"
  },
  {
    id: "library-management",
    title: "Library Management System",
    cat: "database",
    tag: "Database, full stack",
    summary: "A library system rebuilt from PHP and MySQL into ASP.NET Core with SQL Server.",
    overview: "A complete library management application. It started with PHP and MySQL, then was rebuilt with ASP.NET Core, ADO.NET and SQL Server to practise a cleaner back-end structure.",
    features: [
      "Add, view and update records, with edit modals that call PUT endpoints",
      "SQL Server database accessed through plain ADO.NET",
      "Original PHP version with animated styling, form validation and CSV export",
      "Stored procedures, views and transactions from database coursework"
    ],
    stack: ["ASP.NET Core", "ADO.NET", "SQL Server", "PHP", "MySQL", "JavaScript"],
    repo: "https://github.com/mubashir-234/Library-Menagement-System",
    role: "Developer",
    status: "Coursework project"
  },
  {
    id: "shoe-store",
    title: "Shoe store",
    cat: "web",
    tag: "Web application, e-commerce",
    summary: "A mobile-first online shoe store with a responsive grid and hamburger navigation.",
    overview: "An e-commerce front end designed to work well on phones first, then scale up to tablets and desktops.",
    features: [
      "Responsive product grid built with Bootstrap classes",
      "Hamburger navigation menu for small screens",
      "Fluid font sizing and fixes for fixed-width overflow",
      "Component-based pages with React Router"
    ],
    stack: ["React", "Vite", "Bootstrap"],
    role: "Developer",
    status: "Practice project"
  },
  {
    id: "burger-website",
    title: "Burger website",
    cat: "web",
    tag: "Web application, restaurant",
    overview: "A restaurant website built with React and Vite. It focuses on a polished first impression and on layout that works on every screen size.",
    features: [
      "Full-width hero section with an image that fills its container",
      "Shared navbar and footer on every page using nested routes in React Router",
      "Mobile hamburger menu with correct overlay and layering",
      "Responsive layout for phones, tablets and desktops"
    ],
    stack: ["React", "Vite", "React Router", "CSS"],
    role: "Developer",
    status: "Practice project"
  },
  {
    id: "contact-app",
    title: "Contact manager",
    cat: "web",
    tag: "Web application, Firebase",
    overview: "A contact management app built with React and Firebase. Contacts are stored in the cloud and shared across the app with React Context.",
    features: [
      "Add, view and edit contacts stored in Firebase",
      "Global state shared with the Context API",
      "Edit form opens only on the selected contact card",
      "Clean card layout that works on small screens"
    ],
    stack: ["React", "Firebase", "Context API"],
    role: "Developer",
    status: "Practice project"
  },
  {
    id: "sql-quiz",
    title: "SQL quiz prep tool",
    cat: "database",
    tag: "Database, learning tool",
    summary: "A practice app that grew from multiple-choice questions to real-world SQL scenarios.",
    overview: "A study tool I built to prepare for a SQL quiz. It was improved in three stages, each one harder than the last.",
    features: [
      "Stage one: multiple-choice questions",
      "Stage two: code-based questions",
      "Stage three: hard scenario-based SQL challenges"
    ],
    stack: ["SQL", "JavaScript", "HTML", "CSS"],
    role: "Developer",
    status: "Practice project"
  },
  {
    id: "portfolio",
    title: "Personal portfolio",
    cat: "web",
    tag: "Web, deployment",
    summary: "This website, built with plain HTML, CSS and JavaScript and published on GitHub Pages.",
    overview: "The portfolio you are viewing. It is a static site with no frameworks, packaged in a Docker container for local use and published publicly with GitHub Pages.",
    features: [
      "Responsive layout with a slide-in menu on phones and tablets",
      "Project detail view, scroll animations and filters",
      "Served by Nginx inside a Docker container",
      "Source code published to GitHub from the Ubuntu terminal"
    ],
    stack: ["HTML", "CSS", "JavaScript", "Docker", "Nginx", "GitHub Pages"],
    role: "Designer and developer",
    status: "Live"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.getElementById("siteHeader");

  // Contact links from CONFIG
  document.querySelectorAll("[data-link]").forEach(a => {
    const key = a.dataset.link;
    a.href = key === "email" ? "mailto:" + CONFIG.email : CONFIG[key];
  });
  document.getElementById("year").textContent = new Date().getFullYear();

  // ---------- Theme toggle ----------
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeBtn");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  function paintTheme(t) {
    root.setAttribute("data-theme", t);
    themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    if (themeMeta) themeMeta.setAttribute("content", t === "dark" ? "#0A1322" : "#13233A");
  }
  paintTheme(root.getAttribute("data-theme") || "light");
  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    paintTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // ---------- Back to top ----------
  const toTop = document.getElementById("toTop");
  window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 600), { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));

  // ---------- Animated counters ----------
  if ("IntersectionObserver" in window && !reduce) {
    const counterIO = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        counterIO.unobserve(en.target);
        const el = en.target, end = +el.dataset.count, suffix = el.dataset.suffix || "", t0 = performance.now();
        const tick = now => {
          const p = Math.min((now - t0) / 1200, 1);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        el.textContent = "0" + suffix;
        requestAnimationFrame(tick);
      });
    });
    document.querySelectorAll("[data-count]").forEach(el => counterIO.observe(el));
  }

  // ---------- Navigation (slide-in menu on mobile and tablet) ----------
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  const overlay = document.getElementById("overlay");
  const narrow = window.matchMedia("(max-width: 960px)");

  function setMenu(open) {
    links.classList.toggle("open", open);
    overlay.classList.toggle("show", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open && narrow.matches);
  }
  const menuOpen = () => links.classList.contains("open");

  toggle.addEventListener("click", () => {
    const open = !menuOpen();
    setMenu(open);
    if (open) links.querySelector("a").focus();
  });
  overlay.addEventListener("click", () => setMenu(false));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menuOpen()) { setMenu(false); toggle.focus(); }
  });
  window.addEventListener("resize", () => { if (!narrow.matches) setMenu(false); });

  function goTo(hash) {
    const target = document.querySelector(hash);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight + 1;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", hash);
  }

  // Menu links: close the menu first, then scroll to the section
  links.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    setMenu(false);                       // unlocks page scrolling
    requestAnimationFrame(() => goTo(a.getAttribute("href")));
  });

  // Highlight the menu link of the section in view
  const navAnchors = [...links.querySelectorAll("a")];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navAnchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(s => sectionObserver.observe(s));
  }

  // Scroll progress bar
  const bar = document.getElementById("progress");
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const d = document.documentElement;
      const max = d.scrollHeight - d.clientHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? d.scrollTop / max : 0) + ")";
      ticking = false;
    });
  }, { passive: true });

  // ---------- Projects ----------
  const grid = document.getElementById("projectGrid");

  const dlg = document.getElementById("projectDialog");
  const dlgBody = document.getElementById("dialogBody");

  function openProject(id, updateHash = true) {
    const p = PROJECTS.find(x => x.id === id);
    if (!p) return;
    dlgBody.innerHTML = `
      <h2 id="dialogTitle">${p.title}</h2>
      <p class="tag" style="color:var(--teal);font-weight:600">${p.tag}</p>
      <p>${p.overview}</p>
      <h3>Key features</h3>
      <ul class="list">${p.features.map(f => `<li>${f}</li>`).join("")}</ul>
      <h3>Technologies</h3>
      <ul class="chips">${p.stack.map(s => `<li>${s}</li>`).join("")}</ul>
      <div class="facts-row">
        <div><strong>My role</strong>${p.role}</div>
        <div><strong>Status</strong>${p.status}</div>
      </div>
      ${p.repo ? `<p class="dialog-actions"><a class="btn primary" href="${p.repo}" target="_blank" rel="noopener">View on GitHub</a></p>` : ""}`;
    dlg.scrollTop = 0;
    if (!dlg.open) {
      if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    }
    document.body.classList.add("no-scroll");
    if (updateHash) history.replaceState(null, "", "#project-" + id);
  }

  function closeProject() {
    if (dlg.open) { if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open"); }
  }

  grid.addEventListener("click", e => {
    const a = e.target.closest(".card-link");
    if (!a) return;
    e.preventDefault();
    openProject(a.dataset.id);
  });
  document.getElementById("dialogClose").addEventListener("click", closeProject);
  dlg.addEventListener("click", e => { if (e.target === dlg) closeProject(); });
  dlg.addEventListener("close", () => {
    document.body.classList.remove("no-scroll");
    if (location.hash.startsWith("#project-")) history.replaceState(null, "", "#projects");
  });

  function openFromHash() {
    if (location.hash.startsWith("#project-")) {
      const section = document.getElementById("projects");
      if (section) section.scrollIntoView();
      openProject(location.hash.replace("#project-", ""), false);
    }
  }
  window.addEventListener("hashchange", () => {
    if (location.hash.startsWith("#project-")) openFromHash(); else closeProject();
  });

  // Project filter
  const filterBtns = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".project");
  filterBtns.forEach(btn => btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    filterBtns.forEach(b => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    cards.forEach(c => {
      const show = f === "all" || c.dataset.cat === f;
      c.classList.toggle("hidden", !show);
      if (show) { c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }
    });
  }));

  // ---------- Scroll reveal animation ----------
  const REVEAL = ".section h2, .section .sub, .prose, .fact, .edu, .skill-group, .filters, .project, .timeline li, .cert, .links, .form";
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
    document.querySelectorAll(REVEAL).forEach(el => {
      const index = [...el.parentElement.children].indexOf(el);
      el.style.setProperty("--d", Math.min(index, 6) * 70 + "ms");
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  // Open a project directly from a shared link such as #project-electrafind
  openFromHash();

  // ---------- Contact form: opens the visitor's email app ----------
  const form = document.getElementById("contactForm");
  const msg = document.getElementById("formMsg");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("cName");
    const email = document.getElementById("cEmail");
    const text = document.getElementById("cMsg");
    [name, email, text].forEach(f => f.classList.add("touched"));
    if (!form.checkValidity()) {
      msg.textContent = "Please fill in your name, a valid email and a message.";
      msg.className = "form-msg error";
      return;
    }
    const subject = encodeURIComponent("Portfolio message from " + name.value.trim());
    const body = encodeURIComponent(text.value.trim() + "\n\n" + name.value.trim() + "\n" + email.value.trim());
    window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
    msg.textContent = "Opening your email app. If nothing opens, email me directly using the link on the left.";
    msg.className = "form-msg";
  });
});
