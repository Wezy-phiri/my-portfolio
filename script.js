// ============================
// PROFILE DATA
// ============================
const profile = {
  name: "Wezy Phiri",
  roles: [
    "Software Developer",
    "Web Developer",
    "Programmer",
    "Computer Science Student",
    "Technology Enthusiast"
  ],
  // Set this to a real file path (e.g. "assets/wezy-phiri-cv.pdf") once a CV is available.
  cvUrl: ""
};

// ============================
// SOCIAL LINKS
// ============================
const socialLinks = {
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
  facebook: "https://facebook.com/",
  instagram: "https://instagram.com/",
  twitter: "https://x.com/",
  whatsapp: "260000000000"
};

const socialIcons = {
  github: "fa-brands fa-github",
  linkedin: "fa-brands fa-linkedin-in",
  facebook: "fa-brands fa-facebook-f",
  instagram: "fa-brands fa-instagram",
  twitter: "fa-brands fa-x-twitter",
  whatsapp: "fa-brands fa-whatsapp"
};

// ============================
// CONTACT CONFIG
// ============================
const contactConfig = {
  email: "your@email.com",
  whatsapp: "260000000000"
};

// ============================
// SKILLS DATA
// ============================
const skillGroups = [
  {
    title: "Programming languages",
    type: "bars",
    items: [
      { name: "HTML5", percent: 90 },
      { name: "CSS3", percent: 85 },
      { name: "JavaScript", percent: 80 },
      { name: "Python", percent: 75 },
      { name: "PHP", percent: 75 },
      { name: "Java", percent: 65 },
      { name: "C / C++", percent: 60 }
    ]
  },
  {
    title: "Web development",
    type: "tags",
    items: ["Responsive design", "Frontend development", "UI development", "API integration"]
  },
  {
    title: "Databases",
    type: "tags",
    items: ["MySQL", "SQLite", "PostgreSQL"]
  },
  {
    title: "Tools",
    type: "tags",
    items: ["Git", "GitHub", "VS Code", "Docker", "Linux"]
  }
];

// ============================
// PROJECT DATA
// ============================
const projects = [
  {
    title: "University Management System",
    category: "academic",
    description: "A system for managing students, courses, lecturers and academic records.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    image: "https://placehold.co/640x400/1D241E/EDEAE0?text=University+System",
    github: "#",
    live: "#",
    problem: "Academic staff tracked student, course and grade records manually across spreadsheets, causing errors and duplication.",
    solution: "Built a centralised web system with role-based dashboards for admins, lecturers and students.",
    features: ["Student and course record management", "Automated grade calculation", "Role-based login for admins, lecturers and students"]
  },
  {
    title: "E-Commerce Website",
    category: "web",
    description: "A responsive online shopping interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "https://placehold.co/640x400/1D241E/EDEAE0?text=E-Commerce",
    github: "#",
    live: "#",
    problem: "Small local sellers needed an easy way to showcase products online without a complex backend.",
    solution: "Designed a fast, responsive storefront with client-side cart logic and product filtering.",
    features: ["Product catalogue with filtering", "Client-side shopping cart", "Fully responsive layout"]
  },
  {
    title: "Health Management System",
    category: "academic",
    description: "A digital interface for managing health records and appointments.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP"],
    image: "https://placehold.co/640x400/1D241E/EDEAE0?text=Health+System",
    github: "#",
    live: "#",
    problem: "A university coursework brief asked for a digitised alternative to paper-based clinic record keeping.",
    solution: "Created an interface for logging patient visits, scheduling appointments and viewing history.",
    features: ["Patient record management", "Appointment scheduling", "Searchable visit history"]
  },
  {
    title: "Real-Time Chat Application",
    category: "web",
    description: "A responsive chat application interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "https://placehold.co/640x400/1D241E/EDEAE0?text=Chat+App",
    github: "#",
    live: "#",
    problem: "Wanted a lightweight interface to explore real-time messaging patterns for a personal project.",
    solution: "Built a responsive chat UI with simulated real-time updates and conversation threads.",
    features: ["Responsive chat layout", "Message threading UI", "Typing indicator animation"]
  },
  {
    title: "Network Vulnerability Scanner UI",
    category: "cybersecurity",
    description: "A dashboard concept for visualising basic network scan results.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "https://placehold.co/640x400/1D241E/EDEAE0?text=Security+Scanner",
    github: "#",
    live: "#",
    problem: "Coursework in cybersecurity fundamentals needed a way to present scan output clearly.",
    solution: "Designed a dashboard that visualises open ports and risk levels in a readable layout.",
    features: ["Risk-level colour coding", "Sortable results table", "Exportable summary view"]
  },
  {
    title: "Personal Budget Tracker",
    category: "other",
    description: "A simple app for tracking personal income and expenses.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "https://placehold.co/640x400/1D241E/EDEAE0?text=Budget+Tracker",
    github: "#",
    live: "#",
    problem: "Needed an easy way to track personal spending without relying on a third-party app.",
    solution: "Built a client-side tracker that stores entries locally and visualises spending by category.",
    features: ["Local data storage", "Category-based breakdown", "Simple, distraction-free interface"]
  }
];

// ============================
// CERTIFICATIONS DATA
// ============================
const certifications = [
  {
    title: "Responsive Web Design",
    org: "freeCodeCamp",
    date: "2024",
    credentialId: "FCC-RWD-0001",
    link: "#",
    description: "Covers semantic HTML, CSS layout systems, flexbox, grid and accessible responsive design."
  },
  {
    title: "JavaScript Algorithms and Data Structures",
    org: "freeCodeCamp",
    date: "2024",
    credentialId: "FCC-JS-0002",
    link: "#",
    description: "Covers core JavaScript, ES6, algorithmic thinking and basic data structures."
  },
  {
    title: "Introduction to Cybersecurity",
    org: "Cisco Networking Academy",
    date: "2025",
    credentialId: "CISCO-SEC-0003",
    link: "#",
    description: "Introduces core security principles, threats, and safe practices online."
  },
  {
    title: "Python for Everybody",
    org: "University of Michigan (Coursera)",
    date: "2025",
    credentialId: "COURSERA-PY-0004",
    link: "#",
    description: "Covers Python fundamentals, data structures, and working with web data."
  }
];

// ============================
// BLOG DATA
// ============================
const blogPosts = [
  {
    title: "Why I Prefer Vanilla JavaScript for Small Projects",
    date: "2026-03-14",
    category: "Programming",
    image: "https://placehold.co/640x400/F1F0E9/14181F?text=Vanilla+JS",
    excerpt: "A look at when it makes sense to skip a framework and reach for plain JavaScript instead.",
    content: "For small to medium projects, vanilla JavaScript keeps the codebase light and easy to reason about. There is no build step to configure, no dependency versions to track, and the browser's own APIs are usually enough to get the job done. Frameworks earn their cost on large, long-lived applications with many contributors, but for a portfolio site, a landing page, or a small tool, plain HTML, CSS and JavaScript are often the faster and more maintainable choice."
  },
  {
    title: "Building Responsive Layouts Without a Framework",
    date: "2026-02-02",
    category: "Web Development",
    image: "https://placehold.co/640x400/F1F0E9/14181F?text=Responsive+CSS",
    excerpt: "CSS Grid and Flexbox cover most of what utility frameworks are used for.",
    content: "CSS Grid handles two-dimensional layout cleanly, while Flexbox is ideal for one-dimensional alignment problems like navigation bars and card rows. Combined with a small set of custom properties for spacing and colour, it is possible to build a fully responsive site without loading an external CSS framework, which keeps page weight down and gives full control over the design."
  },
  {
    title: "Cybersecurity Basics Every Developer Should Know",
    date: "2026-01-10",
    category: "Cybersecurity",
    image: "https://placehold.co/640x400/F1F0E9/14181F?text=Cybersecurity",
    excerpt: "A few habits that meaningfully reduce the attack surface of a web application.",
    content: "Validating and sanitising input on the server, never trusting data from the client, using parameterised queries to prevent SQL injection, and keeping dependencies updated are simple habits that prevent a large share of common vulnerabilities. Security does not need to be complicated to be effective; consistency in applying the basics matters more than any single advanced technique."
  },
  {
    title: "Getting Started with Relational Databases",
    date: "2025-11-22",
    category: "Databases",
    image: "https://placehold.co/640x400/F1F0E9/14181F?text=Databases",
    excerpt: "Understanding normalisation and relationships before writing a single query.",
    content: "Before writing SQL, it helps to sketch out entities and how they relate to each other. Normalising a schema reduces duplicate data and keeps updates consistent, while clear foreign key relationships make queries easier to reason about later. Taking time to design the schema properly saves significant rework once an application is in active use."
  },
  {
    title: "What Studying AI Has Taught Me About Problem Solving",
    date: "2025-10-05",
    category: "Artificial Intelligence",
    image: "https://placehold.co/640x400/F1F0E9/14181F?text=AI+Notes",
    excerpt: "Coursework in AI fundamentals changes how you approach everyday programming problems.",
    content: "Studying search algorithms and basic machine learning models highlights how much problem solving comes down to clearly defining the state space and the goal before reaching for a solution. That habit of framing a problem carefully, before writing code, has carried over into ordinary software projects, not just AI coursework."
  },
  {
    title: "Tools I Use as a Computer Science Student",
    date: "2025-09-01",
    category: "Technology",
    image: "https://placehold.co/640x400/F1F0E9/14181F?text=Dev+Tools",
    excerpt: "A short list of the everyday tools that make coursework and projects easier to manage.",
    content: "Git and GitHub for version control, VS Code with a small set of extensions, Docker for keeping environments consistent across projects, and a simple task tracker for coursework deadlines make up most of the daily toolkit. None of these are exotic choices, but consistency in using them well matters more than the specific tools themselves."
  }
];

// ============================
// TESTIMONIALS DATA
// ============================
const testimonials = [
  {
    name: "Mutale Banda",
    role: "Course Coordinator",
    company: "University Name",
    image: "https://placehold.co/120x120/2F6F4F/FAFAF6?text=MB",
    quote: "Wezy consistently delivers coursework that goes beyond the assignment brief, with clean, well-structured code."
  },
  {
    name: "Chanda Mwewa",
    role: "Small Business Owner",
    company: "Local Retail Client",
    image: "https://placehold.co/120x120/C98A2C/14181F?text=CM",
    quote: "Our new website was delivered on time and looks great on every device. Communication throughout the project was excellent."
  },
  {
    name: "Natasha Zulu",
    role: "Project Partner",
    company: "Academic Group Project",
    image: "https://placehold.co/120x120/2F6F4F/FAFAF6?text=NZ",
    quote: "Reliable, organised, and always willing to explain technical decisions to the rest of the team."
  }
];

// ============================
// STATE
// ============================
let activeFilter = "all";
let searchQuery = "";
let currentTestimonial = 0;
let testimonialTimer = null;

// ============================
// UTILITIES
// ============================
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// ============================
// LOADING SCREEN
// ============================
window.addEventListener("load", () => {
  const loader = document.getElementById("loading-screen");
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 500);
});

// ============================
// NAVIGATION
// ============================
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

function handleNavbarScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 30);
}

function handleActiveNav() {
  let current = "";
  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) current = section.id;
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === current);
  });
}

window.addEventListener("scroll", () => {
  handleNavbarScroll();
  handleActiveNav();
  handleScrollTopButton();
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        closeMobileMenu();
      }
    }
  });
});

// ============================
// MOBILE MENU
// ============================
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

function closeMobileMenu() {
  navToggle.classList.remove("open");
  navMenu.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// ============================
// TYPING EFFECT
// ============================
function startTypingEffect() {
  const el = document.getElementById("typed-role");
  if (!el) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    el.textContent = profile.roles[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const currentRole = profile.roles[roleIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = currentRole.slice(0, charIndex);
      if (charIndex === currentRole.length) {
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      charIndex--;
      el.textContent = currentRole.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % profile.roles.length;
      }
    }
    setTimeout(tick, deleting ? 40 : 80);
  }
  tick();
}

// ============================
// DARK MODE
// ============================
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  themeIcon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  localStorage.setItem("portfolio-theme", theme);
}

function initTheme() {
  const saved = localStorage.getItem("portfolio-theme");
  if (saved) {
    applyTheme(saved);
  } else {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// ============================
// CV BUTTONS
// ============================
function initCvButtons() {
  const buttons = [
    document.getElementById("download-cv-hero"),
    document.getElementById("download-cv-about"),
    document.getElementById("download-cv-resume"),
    document.getElementById("view-cv-resume")
  ].filter(Boolean);

  buttons.forEach((btn) => {
    if (profile.cvUrl) {
      btn.href = profile.cvUrl;
    } else {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        alert("The CV file isn't attached yet. Set profile.cvUrl in script.js to enable this button.");
      });
    }
  });
}

// ============================
// SOCIAL LINKS RENDER
// ============================
function renderSocialLinks() {
  const containers = ["hero-social", "contact-social", "footer-social"];
  const markup = Object.keys(socialLinks)
    .map((key) => {
      const href = key === "whatsapp" ? `https://wa.me/${socialLinks.whatsapp}` : socialLinks[key];
      return `<li><a href="${href}" target="_blank" rel="noopener" aria-label="${key}"><i class="${socialIcons[key]}" aria-hidden="true"></i></a></li>`;
    })
    .join("");
  containers.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = markup;
  });
}

// ============================
// SKILLS RENDER
// ============================
function renderSkills() {
  const container = document.getElementById("skills-container");
  container.innerHTML = skillGroups
    .map((group) => {
      if (group.type === "bars") {
        const rows = group.items
          .map(
            (item) => `
          <div class="skill-row">
            <div class="skill-row-top">
              <span>${escapeHtml(item.name)}</span>
              <span class="skill-percent">${item.percent}%</span>
            </div>
            <div class="skill-track">
              <div class="skill-fill" data-percent="${item.percent}"></div>
            </div>
          </div>`
          )
          .join("");
        return `<div class="skill-group"><h3>${escapeHtml(group.title)}</h3>${rows}</div>`;
      }
      const tags = group.items.map((t) => `<span class="skill-tag">${escapeHtml(t)}</span>`).join("");
      return `<div class="skill-group"><h3>${escapeHtml(group.title)}</h3><div class="skill-tags">${tags}</div></div>`;
    })
    .join("");
}

function animateSkillBars() {
  document.querySelectorAll(".skill-fill").forEach((bar) => {
    bar.style.width = bar.dataset.percent + "%";
  });
}

// ============================
// PROJECT FILTER
// ============================
function matchesFilterAndSearch(project) {
  const matchesFilter = activeFilter === "all" || project.category === activeFilter;
  if (!matchesFilter) return false;
  if (!searchQuery) return true;
  const q = searchQuery.toLowerCase();
  return (
    project.title.toLowerCase().includes(q) ||
    project.description.toLowerCase().includes(q) ||
    project.category.toLowerCase().includes(q) ||
    project.technologies.some((t) => t.toLowerCase().includes(q))
  );
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const empty = document.getElementById("projects-empty");
  const filtered = projects.filter(matchesFilterAndSearch);

  if (filtered.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  grid.innerHTML = filtered
    .map(
      (project, i) => `
    <article class="project-card reveal is-visible" data-index="${projects.indexOf(project)}">
      <div class="project-thumb"><img src="${project.image}" alt="${escapeHtml(project.title)} preview" loading="lazy"></div>
      <div class="project-body">
        <span class="project-category">${escapeHtml(project.category)}</span>
        <h3>${escapeHtml(project.title)}</h3>
        <p>${escapeHtml(project.description)}</p>
        <div class="project-tech">${project.technologies.map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`).join("")}</div>
        <div class="project-actions">
          <a href="${project.github}" target="_blank" rel="noopener"><i class="fa-brands fa-github" aria-hidden="true"></i> GitHub</a>
          <a href="${project.live}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Live demo</a>
          <a href="#" class="view-details-btn" data-index="${projects.indexOf(project)}"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> View details</a>
        </div>
      </div>
    </article>`
    )
    .join("");

  grid.querySelectorAll(".view-details-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openProjectModal(Number(btn.dataset.index));
    });
  });
}

function initProjectFilters() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeFilter = btn.dataset.filter;
      renderProjects();
    });
  });
}

// ============================
// PROJECT SEARCH
// ============================
function initProjectSearch() {
  const input = document.getElementById("project-search-input");
  input.addEventListener("input", () => {
    searchQuery = input.value.trim();
    renderProjects();
  });
}

// ============================
// PROJECT MODAL
// ============================
function openProjectModal(index) {
  const project = projects[index];
  const modal = document.getElementById("project-modal");
  const body = document.getElementById("project-modal-body");

  body.innerHTML = `
    <img src="${project.image}" alt="${escapeHtml(project.title)}">
    <h3 id="project-modal-title">${escapeHtml(project.title)}</h3>
    <p class="modal-meta">${escapeHtml(project.category)}</p>
    <p>${escapeHtml(project.description)}</p>
    <h4>Problem</h4>
    <p>${escapeHtml(project.problem)}</p>
    <h4>Solution</h4>
    <p>${escapeHtml(project.solution)}</p>
    <h4>Features</h4>
    <ul>${project.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
    <h4>Technologies</h4>
    <div class="project-tech">${project.technologies.map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`).join("")}</div>
    <div class="modal-links">
      <a href="${project.github}" class="btn btn-outline" target="_blank" rel="noopener"><i class="fa-brands fa-github" aria-hidden="true"></i> GitHub</a>
      <a href="${project.live}" class="btn btn-primary" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Live demo</a>
    </div>
  `;
  openModal(modal);
}

// ============================
// CERTIFICATION MODAL
// ============================
function renderCertifications() {
  const grid = document.getElementById("certifications-grid");
  grid.innerHTML = certifications
    .map(
      (cert, index) => `
    <article class="cert-card reveal" data-index="${index}" tabindex="0" role="button" aria-label="View certificate: ${escapeHtml(cert.title)}">
      <i class="fa-solid fa-award cert-icon" aria-hidden="true"></i>
      <h3>${escapeHtml(cert.title)}</h3>
      <p class="cert-org">${escapeHtml(cert.org)}</p>
      <p class="cert-meta">${escapeHtml(cert.date)} &middot; ID: ${escapeHtml(cert.credentialId)}</p>
    </article>`
    )
    .join("");

  grid.querySelectorAll(".cert-card").forEach((card) => {
    const open = () => openCertModal(Number(card.dataset.index));
    card.addEventListener("click", open);
    card.addEventListener("keypress", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
    });
  });
  initScrollReveal();
}

function openCertModal(index) {
  const cert = certifications[index];
  const modal = document.getElementById("cert-modal");
  const body = document.getElementById("cert-modal-body");
  body.innerHTML = `
    <h3 id="cert-modal-title">${escapeHtml(cert.title)}</h3>
    <p class="modal-meta">${escapeHtml(cert.org)} &middot; ${escapeHtml(cert.date)}</p>
    <p>${escapeHtml(cert.description)}</p>
    <h4>Credential ID</h4>
    <p>${escapeHtml(cert.credentialId)}</p>
    <div class="modal-links">
      <a href="${cert.link}" class="btn btn-primary" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Verify credential</a>
    </div>
  `;
  openModal(modal);
}

// ============================
// BLOG MODAL
// ============================
function renderBlog() {
  const grid = document.getElementById("blog-grid");
  grid.innerHTML = blogPosts
    .map(
      (post, index) => `
    <article class="blog-card reveal">
      <div class="blog-thumb"><img src="${post.image}" alt="${escapeHtml(post.title)}" loading="lazy"></div>
      <div class="blog-body">
        <div class="blog-meta"><span>${escapeHtml(post.category)}</span><span>${formatDate(post.date)}</span></div>
        <h3>${escapeHtml(post.title)}</h3>
        <p>${escapeHtml(post.excerpt)}</p>
        <a href="#" class="blog-readmore" data-index="${index}">Read more &rarr;</a>
      </div>
    </article>`
    )
    .join("");

  grid.querySelectorAll(".blog-readmore").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      openBlogModal(Number(link.dataset.index));
    });
  });
  initScrollReveal();
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function openBlogModal(index) {
  const post = blogPosts[index];
  const modal = document.getElementById("blog-modal");
  const body = document.getElementById("blog-modal-body");
  body.innerHTML = `
    <img src="${post.image}" alt="${escapeHtml(post.title)}">
    <h3 id="blog-modal-title">${escapeHtml(post.title)}</h3>
    <p class="modal-meta">${escapeHtml(post.category)} &middot; ${formatDate(post.date)}</p>
    <p>${escapeHtml(post.content)}</p>
  `;
  openModal(modal);
}

// ============================
// MODAL HELPERS (shared)
// ============================
let lastFocusedElement = null;

function openModal(modal) {
  lastFocusedElement = document.activeElement;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const closeBtn = modal.querySelector(".modal-close");
  if (closeBtn) closeBtn.focus();
}

function closeModal(modal) {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedElement) lastFocusedElement.focus();
}

function initModalCloseHandlers() {
  document.querySelectorAll(".modal").forEach((modal) => {
    modal.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => closeModal(modal));
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal.open").forEach((modal) => closeModal(modal));
    }
  });
}

// ============================
// TESTIMONIAL SLIDER
// ============================
function renderTestimonials() {
  const track = document.getElementById("testimonial-track");
  const dotsContainer = document.getElementById("testimonial-dots");

  track.innerHTML = testimonials
    .map(
      (t, i) => `
    <div class="testimonial-slide ${i === 0 ? "active" : ""}" data-index="${i}">
      <img src="${t.image}" alt="${escapeHtml(t.name)}">
      <blockquote>&ldquo;${escapeHtml(t.quote)}&rdquo;</blockquote>
      <p class="testimonial-name">${escapeHtml(t.name)}</p>
      <p class="testimonial-role">${escapeHtml(t.role)}, ${escapeHtml(t.company)}</p>
    </div>`
    )
    .join("");

  dotsContainer.innerHTML = testimonials
    .map((_, i) => `<button class="tdot ${i === 0 ? "active" : ""}" data-index="${i}" aria-label="Go to testimonial ${i + 1}"></button>`)
    .join("");

  dotsContainer.querySelectorAll(".tdot").forEach((dot) => {
    dot.addEventListener("click", () => goToTestimonial(Number(dot.dataset.index)));
  });
}

function goToTestimonial(index) {
  currentTestimonial = (index + testimonials.length) % testimonials.length;
  document.querySelectorAll(".testimonial-slide").forEach((slide, i) => {
    slide.classList.toggle("active", i === currentTestimonial);
  });
  document.querySelectorAll(".tdot").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentTestimonial);
  });
}

function startTestimonialAutoplay() {
  stopTestimonialAutoplay();
  testimonialTimer = setInterval(() => goToTestimonial(currentTestimonial + 1), 6000);
}
function stopTestimonialAutoplay() {
  if (testimonialTimer) clearInterval(testimonialTimer);
}

function initTestimonialSlider() {
  renderTestimonials();
  document.getElementById("testimonial-prev").addEventListener("click", () => {
    goToTestimonial(currentTestimonial - 1);
    startTestimonialAutoplay();
  });
  document.getElementById("testimonial-next").addEventListener("click", () => {
    goToTestimonial(currentTestimonial + 1);
    startTestimonialAutoplay();
  });

  const slider = document.querySelector(".testimonial-slider");
  slider.addEventListener("mouseenter", stopTestimonialAutoplay);
  slider.addEventListener("mouseleave", startTestimonialAutoplay);
  slider.addEventListener("focusin", stopTestimonialAutoplay);
  slider.addEventListener("focusout", startTestimonialAutoplay);

  startTestimonialAutoplay();
}

// ============================
// CONTACT FORM
// ============================
function validateField(id, validator, message) {
  const field = document.getElementById(id);
  const errorEl = document.getElementById(id + "-error");
  const group = field.closest(".form-group");
  const isValid = validator(field.value.trim());
  group.classList.toggle("invalid", !isValid);
  errorEl.textContent = isValid ? "" : message;
  return isValid;
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const successBox = document.getElementById("form-success");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameValid = validateField("cf-name", (v) => v.length > 0, "Please enter your full name.");
    const emailValid = validateField("cf-email", (v) => v.length > 0 && isValidEmail(v), "Please enter a valid email address.");
    const phoneField = document.getElementById("cf-phone");
    const phoneValid = validateField(
      "cf-phone",
      (v) => v.length === 0 || /^[0-9+\s()-]{7,}$/.test(v),
      "Please enter a valid phone number, or leave this blank."
    );
    const subjectValid = validateField("cf-subject", (v) => v.length > 0, "Please enter a subject.");
    const messageValid = validateField("cf-message", (v) => v.length >= 10, "Message should be at least 10 characters.");

    if (!(nameValid && emailValid && phoneValid && subjectValid && messageValid)) {
      successBox.hidden = true;
      return;
    }

    const name = document.getElementById("cf-name").value.trim();
    const email = document.getElementById("cf-email").value.trim();
    const subject = document.getElementById("cf-subject").value.trim();
    const message = document.getElementById("cf-message").value.trim();

    const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    const mailSubject = encodeURIComponent(subject);
    document.getElementById("send-email-btn").href = `mailto:${contactConfig.email}?subject=${mailSubject}&body=${mailBody}`;

    const waText = encodeURIComponent(`Hello, my name is ${name}.\n\nSubject: ${subject}\n\n${message}`);
    document.getElementById("send-whatsapp-btn").href = `https://wa.me/${contactConfig.whatsapp}?text=${waText}`;

    successBox.hidden = false;
    successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  ["cf-name", "cf-email", "cf-phone", "cf-subject", "cf-message"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      const group = document.getElementById(id).closest(".form-group");
      if (group.classList.contains("invalid")) {
        document.getElementById(id + "-error").textContent = "";
        group.classList.remove("invalid");
      }
    });
  });

  // Configurable contact links
  document.getElementById("contact-email-link").href = `mailto:${contactConfig.email}`;
  document.getElementById("contact-email-link").textContent = contactConfig.email;
  document.getElementById("footer-email-link").href = `mailto:${contactConfig.email}`;
  document.getElementById("footer-email-link").textContent = contactConfig.email;
}

// ============================
// SCROLL ANIMATIONS
// ============================
let revealObserver = null;

function initScrollReveal() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.classList.contains("skills-container") || entry.target.closest("#skills")) {
              animateSkillBars();
            }
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
  }
  document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => revealObserver.observe(el));
}

function initSkillsReveal() {
  const skillsSection = document.getElementById("skills");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateSkillBars();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  observer.observe(skillsSection);
}

// ============================
// COUNTERS
// ============================
function initCounters() {
  const counters = document.querySelectorAll(".stat-number");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((counter) => observer.observe(counter));
}

function animateCounter(el) {
  const target = Number(el.dataset.target);
  const suffix = el.dataset.suffix || "";
  const duration = 1400;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const value = Math.floor(progress * target);
    el.textContent = value + suffix;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(step);
}

// ============================
// SCROLL TO TOP
// ============================
const scrollTopBtn = document.getElementById("scroll-top");

function handleScrollTopButton() {
  scrollTopBtn.classList.toggle("show", window.scrollY > 500);
}

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ============================
// INIT
// ============================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderSocialLinks();
  initCvButtons();
  startTypingEffect();

  renderSkills();
  initSkillsReveal();

  renderProjects();
  initProjectFilters();
  initProjectSearch();

  renderCertifications();
  renderBlog();
  initTestimonialSlider();
  initModalCloseHandlers();

  initContactForm();
  initCounters();
  initScrollReveal();

  document.getElementById("footer-year").textContent = new Date().getFullYear();

  handleNavbarScroll();
  handleActiveNav();
  handleScrollTopButton();
});