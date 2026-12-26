(() => {
  // 1. Generate twinkling starfield
  const spaceBg = document.getElementById("space-bg");
  if (spaceBg) {
    const count = window.innerWidth < 640 ? 55 : 105;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const star = document.createElement("span");
      star.className = "star";
      const size = (Math.random() * 2 + 0.6).toFixed(2);
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.animationDuration = `${(Math.random() * 3 + 2).toFixed(2)}s`;
      star.style.animationDelay = `${(Math.random() * 3).toFixed(2)}s`;
      frag.appendChild(star);
    }
    spaceBg.appendChild(frag);
  }

  // 2. Typewriter effect
  const twEl = document.getElementById("tw");
  const roles = [
    "Java Backend Developer",
    "Spring Boot Engineer",
    "RESTful API Builder",
    "JWT & Security Enthusiast",
    "250+ DSA Problem Solver"
  ];
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function tickTypewriter() {
    if (!twEl) return;
    const current = roles[roleIdx];
    if (!deleting) {
      charIdx++;
      twEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tickTypewriter, 1500);
        return;
      }
      setTimeout(tickTypewriter, 65);
    } else {
      charIdx--;
      twEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tickTypewriter, 350);
        return;
      }
      setTimeout(tickTypewriter, 38);
    }
  }
  tickTypewriter();

  // 3. Stat counter animation
  const statEls = document.querySelectorAll(".stat-n");
  const animateStat = (el) => {
    const target = parseFloat(el.dataset.t || "0");
    const decimals = parseInt(el.dataset.d || "0", 10);
    const suffix = el.dataset.s || "";
    const duration = 1200;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      el.textContent = `${decimals > 0 ? val.toFixed(decimals) : Math.round(val)}${suffix}`;
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  };
  statEls.forEach(animateStat);

  // 4. Scroll reveal observer
  const reveals = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((sec) => revealObserver.observe(sec));

  // 5. Scroll-spy active navbar link
  const navLinks = document.querySelectorAll("#nav-links a");
  const sections = Array.from(navLinks)
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function updateActiveNav() {
    const scrollY = window.scrollY + 140;
    let activeId = sections[0]?.id || "home";
    for (const sec of sections) {
      if (sec.offsetTop <= scrollY) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("nav-active", link.getAttribute("href") === `#${activeId}`);
    });
  }
  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // 6. Mobile hamburger menu
  const burger = document.getElementById("nav-burger");
  const navMenu = document.getElementById("nav-links");
  if (burger && navMenu) {
    burger.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      burger.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
    });
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        burger.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 7. Skill Arsenal category highlight filter
  const catPills = document.querySelectorAll(".cat-pill");
  const skillCards = document.querySelectorAll("#skills-cloud .skill-card");
  catPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const cat = pill.dataset.cat;
      catPills.forEach((p) => p.classList.toggle("active", p === pill));
      skillCards.forEach((card) => {
        const match = cat === "all" || card.dataset.cat === cat;
        card.classList.toggle("dimmed", !match);
      });
    });
  });

  // 8. Space bot interactive greeting
  const bot = document.getElementById("space-bot");
  const bubble = document.getElementById("bot-bubble");
  const botMsgs = [
    "Java + Spring Boot!",
    "30+ REST APIs Built",
    "CodeVita R1 & R2 Cleared",
    "250+ DSA Solved!",
    "Open to Opportunities!"
  ];
  let msgIdx = 0;
  if (bot && bubble) {
    bot.addEventListener("click", () => {
      msgIdx = (msgIdx + 1) % botMsgs.length;
      bubble.textContent = botMsgs[msgIdx];
      bot.classList.add("talking");
      clearTimeout(bot._timer);
      bot._timer = setTimeout(() => bot.classList.remove("talking"), 2200);
    });
  }

  // 9. Graceful resume download fallback if PDF isn't copied into assets/ yet
  const resumeBtn = document.getElementById("resume-btn");
  const resumeToast = document.getElementById("resume-toast");
  if (resumeBtn && resumeToast) {
    resumeBtn.addEventListener("click", async (e) => {
      if (location.protocol === "file:") return;
      try {
        const res = await fetch(resumeBtn.getAttribute("href"), { method: "HEAD" });
        if (!res.ok) {
          e.preventDefault();
          resumeToast.hidden = false;
        }
      } catch {
        // Leave default download behavior alone on network/local error
      }
    });
  }
})();
