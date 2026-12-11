/* =========================================================
   HOW TO ADD A PROJECT
   Copy the PROJECT TEMPLATE below into the PROJECTS list, fill it in,
   and fill it in. The GitHub repo holds the evidence (diagrams, docs,
   screenshots, validation results), so a project only needs its repo link.
   ========================================================= */
const PROJECTS = [
  {
    id: "swift-networking-lab",
    title: "Swift Networking Lab",
    domain: "System administration, networking, and defensive cybersecurity",
    status: "Shipped · August–November 2026",
    summary: "A 10-device virtual business network with redundant Active Directory and DNS, web, database, and file services, host-based firewalls, and least-privilege access controls.",

    why: "I built this lab to gain hands-on experience with Windows and Linux administration, Active Directory, firewalls, enterprise services, and infrastructure troubleshooting in an integrated environment.",
    objective: "Build and secure a simulated small-business network where systems, users, applications, databases, and file services depended on one another.",
    tools: ["Windows Server", "Windows 11", "Ubuntu", "Debian", "CentOS", "Active Directory", "DNS", "MariaDB", "Apache", "IIS", "Nginx", "SMB", "SFTP", "iptables", "PowerShell", "Bash", "GitHub"],
    did: [
      "Independently configured and administered a 10-device virtual business network using a preconfigured virtual lab environment.",
      "Deployed redundant Active Directory and DNS services, web servers, a shared database, a reverse proxy, and access-controlled SMB and SFTP file services.",
      "Configured host-based firewall rules and least-privilege access controls.",
      "Documented the infrastructure, troubleshooting process, configurations, and validation results.",
    ],
    learned: [
      "How interconnected services affect one another in a larger environment.",
      "How to troubleshoot problems by separating DNS, domain, network, and authentication issues.",
      "The importance of building and validating systems before hardening them so security changes do not unintentionally disrupt services.",
    ],
    outcome: "Created a functional simulated business network with centralized identity management, working web and database services, controlled file access, restricted database and IIS access, and documented security validation results.",

    github: "https://github.com/joeantlin/swift-networking-lab",
    repoNote: "In the repo: network diagrams, screenshots, configuration details, troubleshooting notes, and validation results.",
  },

  {
    id: "joelinares-com",
    title: "Joelinares.com Web Development Portfolio",
    domain: "Frontend development, full-stack application development, and cloud deployment",
    status: "Ongoing · July 2019 – Present",
    summary: "A responsive single-page Angular portfolio application, hosted on AWS S3 with automated deployment workflows and Cloudflare DNS and HTTPS/SSL.",

    why: "I built the website to showcase my frontend and full-stack development experience, technical projects, resume, and professional background.",
    objective: "Develop and maintain a responsive portfolio application that demonstrates my ability to build user interfaces, work with application features and data, and deploy a public website using cloud services.",
    tools: ["Angular", "TypeScript", "JavaScript", "HTML", "CSS/SASS", "RxJS", "REST APIs", "SQL", "GitHub", "GitHub Actions", "AWS S3", "AWS CodePipeline", "Cloudflare", "DNS", "HTTPS/SSL"],
    did: [
      "Independently designed and developed a responsive single-page Angular application with separate views for frontend and full-stack portfolio pieces.",
      "Implemented application interfaces and integrated data and application features.",
      "Configured automated deployment workflows.",
      "Hosted the website using AWS S3 and configured Cloudflare DNS and HTTPS/SSL for the custom domain.",
    ],
    learned: [
      "How frontend interfaces, application logic, APIs, databases, and deployment processes work together.",
      "How to maintain a long-term public application.",
      "How application features and access-controlled workflows operate.",
    ],
    outcome: "Created and continue to maintain a public web application that showcases my frontend and full-stack development work while demonstrating my understanding of application structure, functionality, and deployment.",

    website: "https://www.joelinares.com",
    github: "https://github.com/joeantlin/MyPortfolio",
  },

  /* ---------------- PROJECT TEMPLATE ----------------
  {
    id: "short-id",                    // lowercase, no spaces
    title: "Project name",
    domain: "e.g. Network security",
    status: "Completed",               // or "In progress"
    summary: "One or two sentences shown in the list.",

    why: "Why did I build it?",
    objective: "What was the objective?",
    tools: ["Tool 1", "Tool 2"],
    did: ["What I did, item 1", "What I did, item 2"],
    learned: ["What I learned"],
    outcome: "What was the outcome?",
    github: "https://github.com/joeantlin/repo-name",   // repo holds the evidence
    website: "https://example.com",                      // optional: live site button
    repoNote: "In the repo: what a visitor will find there.",   // optional: one line shown under the buttons
  },
  ---------------------------------------------------- */
];

/* =========================================================
   COMPETITIONS: add a new entry at the TOP of this list (newest first).
   The first entry opens automatically; the rest stay collapsed.
   Leave out any field you don't need.
   ========================================================= */
const TEAM = {
  name: "Cal Poly Pomona Cyber Defense Team",
  meta: "Competitive cyber defense team · September 2026 – Present",
  focus: "Securing and maintaining business infrastructure while responding to live attacks, service outages, and timed business requests.",
  role: "Focus primarily on network defense, router and firewall administration, traffic analysis, service availability, and connectivity troubleshooting.",
};

const COMPETITIONS = [
  {
    id: "ccdc-invitational-3",
    name: "CCDC Invitational 3",
    date: "November 21, 2026",
    description:
      "Participated in a live blue-team network-defense competition focused on maintaining scored services, securing an OpenWrt router, restricting unauthorized traffic, responding to service-impacting changes, and completing a secret-scanning inject.",
    worked: [
      "Investigated router connectivity and firewall behavior.",
      "Tested network policies and validated service reachability.",
      "Restored firewall configurations after service-impacting changes.",
      "Planned egress filtering.",
      "Performed documented secret scanning on the router.",
    ],
    learned: [
      "Developed additional experience with router administration, firewall zones, NAT, and service validation.",
      "Practiced configuration recovery after service-impacting changes.",
      "Evaluated security findings without exposing sensitive key material.",
    ],
    links: [],
  },
  {
    id: "ccdc-invitational-2",
    name: "CCDC Invitational 2",
    date: "October 31, 2026",
    description:
      "Participated in a simulated enterprise cyber defense competition involving mixed Windows and Linux systems, active Red Team activity, scored services, network security, system hardening, incident response, and timed business injects.",
    worked: [
      "Administered the team's OPNsense router and firewall.",
      "Developed network and service inventories.",
      "Configured WAN and LAN firewall rules.",
      "Investigated suspicious outbound connections.",
      "Assisted with Linux service troubleshooting.",
    ],
    learned: [
      "Made firewall and network-security decisions while balancing service availability and remote administration.",
      "Communicated findings and changes with teammates during a time-sensitive competition.",
    ],
    links: [],
  },
];

/* =========================================================
   PRACTICAL LEARNING: add a new entry to this list.
   Evidence is links only: put each document in "links".
   ========================================================= */
const LEARNING = [
  {
    id: "ccdc-bootcamp",
    name: "Cal Poly Pomona CCDC Cyber Defense Bootcamp",
    date: "July 2026 – September 2026",
    result: "Selected as one of 9 students from approximately 40 applicants for Cal Poly Pomona's competitive CCDC team.",
    description: "Weekly hands-on blue-team training led by former CCDC team members: six summer and three fall sessions, each with a graded homework assignment that counted toward the tryout. The curriculum covered networking, Linux and Windows security, and enterprise services such as Active Directory, SSH, SMB, web servers, and databases.",
    inRepo: [
      "Eight troubleshooting tickets across Linux and Windows, each documented from symptom to root cause to fix.",
      "Four timed business injects written for audiences from engineers to a non-technical CEO.",
      "Nine assignments with a skills-to-evidence table.",
      "A written review of what I'd do differently.",
    ],
    learned: [
      "How to configure and troubleshoot interconnected Windows and Linux systems.",
      "How to apply firewall, access-control, and least-privilege configurations.",
      "How to investigate problems from symptoms through root cause, remediation, and verification.",
      "How to document technical work for both technical and management audiences.",
    ],
    links: [{ label: "GitHub repository", url: "https://github.com/joeantlin/cpp-cyber-defense-bootcamp" }],
  },
  {
    id: "tryhackme",
    name: "TryHackMe",
    description: "Completed 44 rooms and earned 6 badges while continuing to develop practical cybersecurity knowledge through guided labs and exercises.",
    areas: "Network security, threat detection, log analysis, endpoint security, incident response, security monitoring, application security, and identity and access management.",
    notable: "Snort, Nmap, Intro to Log Analysis, Introduction to SIEM, Introduction to EDR, Phishing Emails in Action, Incident Response Process, and Malware Classification.",
    links: [{ label: "View TryHackMe profile", url: "https://tryhackme.com/p/bwajal" }],
  },
];

/* ----------------- Nothing below needs editing ----------------- */
const PENDING = "To be added";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const has = (a) => Array.isArray(a) && a.length > 0;
const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const arrow = `<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>`;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const textOr = (v) => (v ? `<p>${esc(v)}</p>` : `<p class="pending-text">${PENDING}</p>`);
const listOr = (a) => (has(a) ? `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p class="pending-text">${PENDING}</p>`);
const inlineOr = (a) => (has(a) ? `<ul class="inline-list">${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p class="pending-text">${PENDING}</p>`);

function linkBtn(url, label) {
  return url
    ? `<a class="btn btn--ghost btn--sm" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ${arrow}</a>`
    : `<span class="btn btn--sm btn--pending" title="Link to be added">${esc(label)} · to be added</span>`;
}

/* Projects list */
function renderProjects() {
  $("#project-list").innerHTML = PROJECTS.map((p, i) => `
    <button type="button" class="project-row" data-id="${esc(p.id)}" aria-haspopup="dialog">
      <span class="project-row__num">${String(i + 1).padStart(2, "0")}</span>
      <span>
        <span class="project-row__title" style="display:block">${esc(p.title)}</span>
        <span class="project-row__summary" style="display:block">${esc(p.summary || "")}</span>
        <span class="project-row__tools" style="display:block">${has(p.tools) ? esc(p.tools.slice(0, 6).join(" · ")) + (p.tools.length > 6 ? ` · +${p.tools.length - 6} more` : "") : "Tools: to be added"}</span>
      </span>
      <span class="project-row__meta">
        <span class="chip ${p.placeholder ? "chip--pending" : ""}">${esc(p.status || "Project")}</span>
        <span>${esc(p.domain || "")}</span>
      </span>
      <span class="project-row__arrow" aria-hidden="true">${arrow}</span>
    </button>`).join("");
}

function projectDetail(p) {
  return `
    <header class="detail__head">
      <div class="detail__tags"><span class="chip ${p.placeholder ? "chip--pending" : ""}">${esc(p.status || "Project")}</span><span>${esc(p.domain || "")}</span></div>
      <h2 id="modal-title">${esc(p.title)}</h2>
      <p>${esc(p.summary || "")}</p>
    </header>
    ${p.github || p.website ? `<div class="detail__links">${p.website ? linkBtn(p.website, "Website") : ""}${p.github ? linkBtn(p.github, "GitHub repository") : ""}</div>` : ""}
    ${p.repoNote ? `<p class="detail__repo-note">${esc(p.repoNote)}</p>` : ""}
    <div class="detail__grid">
      <section class="detail__block"><h3>Objective</h3>${textOr(p.objective)}</section>
      <section class="detail__block"><h3>Outcome</h3>${textOr(p.outcome)}</section>
      <section class="detail__block detail__block--wide"><h3>Tools and technologies</h3>${inlineOr(p.tools)}</section>
      <section class="detail__block detail__block--wide"><h3>What I did</h3>${listOr(p.did)}</section>
      <section class="detail__block">${has(p.learned) ? `<h3>What I learned</h3>${listOr(p.learned)}` : `<h3>Skills developed</h3>${listOr(p.skills)}`}</section>
      <section class="detail__block"><h3>Why I built it</h3>${textOr(p.why)}</section>
    </div>`;
}

const actionsHtml = (links) => {
  const ready = (links || []).filter((l) => l.url);   // links without a URL stay hidden until added
  return ready.length ? `<div class="actions">${ready.map((l) => linkBtn(l.url, l.label)).join("")}</div>` : "";
};

function renderCompetitions() {
  $("#team-intro").innerHTML = TEAM ? `
    <h3>${esc(TEAM.name)}</h3>
    <p class="team-intro__meta">${esc(TEAM.meta)}</p>
    <p>${esc(TEAM.focus)}</p>
    <p>${esc(TEAM.role)}</p>` : "";
  $("#competition-list").innerHTML = COMPETITIONS.map((c, i) => `
    <details class="acc reveal" ${i === 0 ? "open" : ""}>
      <summary class="acc__head"><span class="acc__title">${esc(c.name)}</span><span class="acc__date">${esc(c.date || "")}</span></summary>
      <div class="acc__body">
        ${c.description ? `<p class="comp__intro">${esc(c.description)}</p>` : ""}
        <div class="comp__cols ${c.result ? "" : "comp__cols--single"}">
          ${c.result ? `<aside class="comp__aside"><span class="label">Result</span><p>${esc(c.result)}</p></aside>` : ""}
          <div class="comp__main">
            ${c.worked ? `<span class="label">What I worked on</span>${Array.isArray(c.worked) ? `<ul class="comp__learned">${c.worked.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p>${esc(c.worked)}</p>`}` : ""}
            ${has(c.learned) ? `<span class="label">What I learned</span><ul class="comp__learned">${c.learned.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
            ${c.improving ? `<span class="label">Still improving</span><p>${esc(c.improving)}</p>` : ""}
          </div>
        </div>
        ${actionsHtml(c.links)}
      </div>
    </details>`).join("");
}

function renderLearning() {
  $("#learning-list").innerHTML = LEARNING.map((l, i) => `
    <details class="acc reveal" ${i === 0 ? "open" : ""}>
      <summary class="acc__head"><span class="acc__title">${esc(l.name)}</span><span class="acc__date">${esc(l.date || "")}</span></summary>
      <div class="acc__body">
        ${l.description ? `<p class="comp__intro">${esc(l.description)}</p>` : ""}
        <div class="comp__cols ${l.result ? "" : "comp__cols--single"}">
          ${l.result ? `<aside class="comp__aside"><span class="label">Result</span><p>${esc(l.result)}</p></aside>` : ""}
          <div class="comp__main">
            ${has(l.inRepo) ? `<span class="label">In the repo</span><ul class="comp__learned">${l.inRepo.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
            ${l.areas ? `<span class="label">Areas covered</span><p>${esc(l.areas)}</p>` : ""}
            ${l.notable ? `<span class="label">Notable completed rooms</span><p>${esc(l.notable)}</p>` : ""}
            ${has(l.learned) ? `<span class="label">What I learned</span><ul class="comp__learned">${l.learned.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
          </div>
        </div>
        ${actionsHtml(l.links)}
      </div>
    </details>`).join("");
}

/* Popup */
// Updating the address bar is optional (it only makes project links shareable).
// Some embedded previews forbid it, so a failure must never break the page.
function setUrl(url) { try { history.replaceState(null, "", url); } catch (e) { /* ignore */ } }
const modal = $("#detail-modal");
let lastTrigger = null;

function openProject(id, trigger) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  $("#modal-content").innerHTML = projectDetail(p);
  lastTrigger = trigger || null;
  if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
  document.body.classList.add("modal-open");
  modal.scrollTop = 0;
  if (!p.placeholder) setUrl(`#p-${id}`);
}

function setupModal() {
  document.addEventListener("click", (e) => {
    const row = e.target.closest(".project-row[data-id]");
    if (row) openProject(row.dataset.id, row);
  });
  modal.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]") || e.target === modal) modal.close();
  });
  modal.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    if (location.hash.startsWith("#p-")) setUrl(location.pathname + location.search);
    if (lastTrigger) lastTrigger.focus();
  });
  // Shareable link: yoursite/#p-project-id opens that project
  if (location.hash.startsWith("#p-")) {
    const id = decodeURIComponent(location.hash.slice(3));
    if (PROJECTS.some((p) => p.id === id)) openProject(id, null);
  }
}

/* Nav menu (mobile toggle) */
function setupNav() {
  const nav = $(".nav"), toggle = $(".nav__toggle"), menu = $("#nav-menu");
  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  const hero = $(".hero");
  const onScroll = () => {
    // hidden while the hero is on screen; appears at the next section, hides again at the top
    const show = window.scrollY > hero.offsetHeight - nav.offsetHeight - 80;
    nav.classList.toggle("is-visible", show);
    if (!show) setOpen(false);
  };
  onScroll();
  window.addEventListener("resize", onScroll);
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* Scroll progress: top bar + side rail whose dots mark each section */
function setupProgress() {
  const sections = $$("[data-section]");
  const rail = $("#rail"), railFill = $("#rail-fill"), bar = $("#progress-fill");
  const navLinks = $$("#nav-menu a");
  const n = sections.length;

  const dots = sections.map((s, i) => {
    const a = document.createElement("a");
    a.href = "#" + s.id;
    a.dataset.label = s.dataset.section;
    a.setAttribute("aria-label", s.dataset.section);
    a.style.top = (n > 1 ? (i / (n - 1)) * 100 : 0) + "%";
    rail.appendChild(a);
    return a;
  });

  let ticking = false;
  function update() {
    ticking = false;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;

    // Position of a "reading line" about 40% down the viewport
    const y = window.scrollY + window.innerHeight * 0.4;
    const tops = sections.map((s) => s.getBoundingClientRect().top + window.scrollY);

    let frac = 0, active = -1;
    if (y >= tops[0]) {
      for (let i = 0; i < n; i++) {
        if (y >= tops[i]) active = i;
      }
      if (active === n - 1) frac = 1;
      else frac = (active + (y - tops[active]) / (tops[active + 1] - tops[active])) / (n - 1);
    }
    if (max > 0 && window.scrollY >= max - 2) { active = n - 1; frac = 1; }

    railFill.style.height = Math.max(0, Math.min(1, frac)) * 100 + "%";
    dots.forEach((d, i) => {
      d.classList.toggle("is-reached", active >= i);
      d.classList.toggle("is-active", active === i);
    });
    navLinks.forEach((l) => l.classList.toggle("is-active", active >= 0 && l.getAttribute("href") === "#" + sections[active].id));
  }
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  update();
}

/* Fade-ins, staggered a little among siblings */
function setupReveal() {
  const items = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  items.forEach((el) => {
    const sibs = Array.from(el.parentElement.children).filter((c) => c.classList.contains("reveal"));
    el.style.transitionDelay = Math.min(sibs.indexOf(el), 3) * 90 + "ms";
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el) => io.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderCompetitions();
  renderLearning();
  setupModal();
  setupNav();
  setupProgress();
  setupReveal();
  $("#year").textContent = new Date().getFullYear();
});
