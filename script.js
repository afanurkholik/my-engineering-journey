// ==========================================================================
// DATA — Engineering journey timeline (git-log style)
// Edit this array over the years to extend the log.
// ==========================================================================
const commits = [
  {
    hash: "a1f9c2",
    branch: "engineering",
    date: "2026",
    title: "Started this site — v1.0.0",
    desc: "Began building the digital representation of the journey. Personal portfolio, version one."
  },
  {
    hash: "7e42b0",
    branch: "learning",
    date: "2026",
    title: "Began studying AI Engineering",
    desc: "Started structured learning in LLMs, prompting, and AI automation workflows."
  },
  {
    hash: "3d8a11",
    branch: "engineering",
    date: "2025",
    title: "Working as Technical Support Engineer",
    desc: "Building deep troubleshooting instincts and systems thinking through daily support work."
  },
  {
    hash: "9c0f56",
    branch: "running",
    date: "2025",
    title: "Made running a consistent habit",
    desc: "Started treating distance running as a discipline practice, not just exercise."
  },
  {
    hash: "1b6d84",
    branch: "learning",
    date: "2024",
    title: "First exposure to AI tools",
    desc: "Began exploring how AI could be used to automate and improve real workflows."
  }
];

// ==========================================================================
// TERMINAL TYPING EFFECT
// ==========================================================================
function typeTerminal() {
  const cmdEl = document.getElementById("typedCommand");
  const outputEl = document.getElementById("typedOutput");
  const cursorEl = document.getElementById("typedCursor");
  if (!cmdEl) return;

  const command = "whoami --verbose";
  const output = [
    "> name: Muhammad Wafa",
    "> role: Technical Support Engineer",
    "> building: AI Engineer & System Architect",
    "> status: actively learning, actively shipping"
  ].join("\n");

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced) {
    cmdEl.textContent = command;
    outputEl.textContent = output;
    return;
  }

  let i = 0;
  function typeChar() {
    if (i < command.length) {
      cmdEl.textContent += command.charAt(i);
      i++;
      setTimeout(typeChar, 45);
    } else {
      cursorEl.style.display = "none";
      revealOutput();
    }
  }

  function revealOutput() {
    let j = 0;
    outputEl.style.opacity = 1;
    function typeOutputChar() {
      if (j < output.length) {
        outputEl.textContent += output.charAt(j);
        j++;
        setTimeout(typeOutputChar, 12);
      }
    }
    setTimeout(typeOutputChar, 300);
  }

  setTimeout(typeChar, 500);
}

// ==========================================================================
// TIMELINE RENDER + FILTER
// ==========================================================================
function renderTimeline() {
  const list = document.getElementById("timelineList");
  if (!list) return;

  list.innerHTML = commits.map(c => `
    <div class="commit" data-branch="${c.branch}">
      <span class="commit__node"></span>
      <div class="commit__meta">
        <span class="commit__hash">${c.hash}</span>
        <span class="commit__branch">⎇ ${c.branch}</span>
        <span class="commit__date">${c.date}</span>
      </div>
      <h3 class="commit__title">${c.title}</h3>
      <p class="commit__desc">${c.desc}</p>
    </div>
  `).join("");

  observeCommits();
}

function setupTimelineFilters() {
  const buttons = document.querySelectorAll(".branch-filter");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const branch = btn.dataset.branch;
      document.querySelectorAll(".commit").forEach(commit => {
        if (branch === "all" || commit.dataset.branch === branch) {
          commit.classList.remove("is-hidden");
        } else {
          commit.classList.add("is-hidden");
        }
      });
    });
  });
}

function observeCommits() {
  const items = document.querySelectorAll(".commit");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  items.forEach(item => observer.observe(item));
}

// ==========================================================================
// SCROLL REVEAL (generic sections)
// ==========================================================================
function setupScrollReveal() {
  const targets = document.querySelectorAll(
    ".about__grid, .vision__statement, .vision__pillars, .goals__list, .running__grid, .skills__grid, .roadmap, .project-grid, .connect__grid"
  );
  targets.forEach(t => t.classList.add("reveal"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(t => observer.observe(t));
}

// ==========================================================================
// SIDE NAV ACTIVE STATE
// ==========================================================================
function setupSideNav() {
  const sections = document.querySelectorAll("main .section[id]");
  const links = document.querySelectorAll(".side-nav__link");
  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(link => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(section => observer.observe(section));
}

// ==========================================================================
// PROJECT CARD STATUS
// ==========================================================================
function setupProjectCards() {
  const cards = document.querySelectorAll(".project-card");
  const statusText = document.querySelector(".project-status__text");
  if (!cards.length || !statusText) return;

  cards.forEach(card => {
    card.addEventListener("click", () => {
      cards.forEach(c => c.classList.remove("is-active"));
      card.classList.add("is-active");
      const name = card.dataset.name;
      const status = card.dataset.status;
      statusText.textContent = `${name} — ${status}`;
    });
  });
}

// ==========================================================================
// FOOTER YEAR
// ==========================================================================
function setYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// ==========================================================================
// INIT
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  typeTerminal();
  renderTimeline();
  setupTimelineFilters();
  setupScrollReveal();
  setupSideNav();
  setupProjectCards();
  setYear();
});
