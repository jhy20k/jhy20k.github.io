(() => {
  const rows = [...document.querySelectorAll(".fold")],
    expand = document.querySelector("#expand");
  const sync = () => (expand.textContent = rows.every((r) => r.open) ? "Collapse all" : "Expand all");
  rows.forEach((r) => (r.ontoggle = sync));
  expand.onclick = () => {
    const open = rows.some((r) => !r.open);
    rows.forEach((r) => (r.open = open));
  };
  const sidebar = document.querySelector(".jl-sidebar");
  const updateSidebarHeight = () => sidebar.style.setProperty("--jl-sidebar-height", Math.ceil(sidebar.getBoundingClientRect().height) + "px");
  const sidebarObserver = new ResizeObserver(updateSidebarHeight);
  sidebarObserver.observe(sidebar);
  updateSidebarHeight();
  const tree = document.querySelector(".interest-tree");
  const paperNames = { lee2025prime: "PriME", lee2025xnc: "XNC", hwang2025survey: "CPU & Memory Survey" };
  const catalog = document.querySelector("#Publications");
  const papers = [...catalog.querySelectorAll("li[data-topics]")];
  const root = tree.querySelector(".tree-root");
  root.append(Object.assign(document.createElement("span"), { textContent: papers.length + " papers" }));
  for (const branch of tree.querySelectorAll("details")) {
    const related = papers.filter((card) => card.dataset.topics.split(" ").includes(branch.dataset.branch));
    const count = document.createElement("span");
    count.className = "paper-count";
    count.textContent = String(related.length);
    count.setAttribute("aria-label", related.length + (related.length === 1 ? " paper" : " papers"));
    branch.querySelector("summary").append(count);
    const list = document.createElement("ul");
    for (const card of related) {
      const entry = card.querySelector(".row > div[id]");
      const link = document.createElement("a");
      link.href = "#" + entry.id;
      link.title = entry.querySelector(".title").innerText.trim();
      link.textContent = paperNames[entry.id] || link.title;
      const venue = document.createElement("small");
      const heading = card.closest("ol.bibliography")?.previousElementSibling;
      const year = heading?.textContent.match(/\b\d{4}\b/)?.[0];
      const abbreviation = card.querySelector("abbr")?.textContent.trim();
      venue.textContent = [year, abbreviation].filter(Boolean).join(" ");
      link.append(venue);
      const item = document.createElement("li");
      item.append(link);
      list.append(item);
      link.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        event.stopPropagation();
        if (location.hash !== link.hash) history.pushState(null, "", link.hash);
        revealPaper(entry);
      });
    }
    branch.append(list);
  }
  function revealPaper(entry) {
    const research = document.getElementById("Research");
    // A direct paper link needs the full layout before scrolling to its anchor.
    research.classList.add("direct-paper");
    research.open = true;
    catalog.querySelector('[data-topic="all"]').click();
    const card = entry.closest("li");
    for (const selected of catalog.querySelectorAll(".paper-selected")) selected.classList.remove("paper-selected");
    card.classList.add("paper-selected");
    entry.tabIndex = -1;
    const align = () => {
      if (location.hash !== "#" + entry.id || !research.open) return;
      entry.focus({ preventScroll: true });
      window.scrollTo({ top: Math.max(0, window.scrollY + entry.getBoundingClientRect().top - 92), behavior: "instant" });
    };
    align();
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        align();
        research.classList.remove("direct-paper");
      })
    );
    if (document.readyState !== "complete") window.addEventListener("load", align, { once: true });
  }
  function jump() {
    const id = location.hash.slice(1);
    const target = document.getElementById(id);
    if (target && catalog.contains(target) && target.closest("li[data-topics]")) return revealPaper(target);
    const row = rows.find((r) => r.id === (id === "Publications" ? "Research" : id));
    if (row) {
      row.open = true;
      row.scrollIntoView();
    }
  }
  window.addEventListener("hashchange", jump);
  jump();
  expand.hidden = false;
  journeyInit();
  function journeyInit() {
    function draw(selected, waveOnly = false) {
      const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink");
      function field(id, step, fn) {
        const el = document.querySelector(id),
          w = el.clientWidth,
          h = el.clientHeight;
        if (!w || !h) return;
        if (el.width !== w * 2 || el.height !== h * 2) {
          el.width = w * 2;
          el.height = h * 2;
        }
        const ctx = el.getContext("2d");
        ctx.setTransform(2, 0, 0, 2, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = ink;
        for (let j = 0; j < h / step; j++)
          for (let i = 0; i < w / step; i++) {
            let x = (i + (j % 2) * 0.5) * step,
              y = j * step;
            // Compress the grid locally, keeping the timeline axis and markers fixed.
            if (id === "#waves" && pointerX !== null) {
              const dx = x - pointerX * w,
                dy = y - pointerY * h;
              const influence = Math.exp(-((dx / range) ** 2 + (dy / 42) ** 2));
              x -= dx * influence * 0.29;
              y -= dy * influence * 0.22;
            }
            let r = fn(x / w, y / h) * step;
            if (r > 0.22) {
              ctx.beginPath();
              ctx.arc(x, y, r, 0, Math.PI * 2);
              ctx.fill();
            }
          }
      }
      const x = pointerX ?? (selected ? (selected.offsetLeft + selected.offsetWidth / 2) / track.clientWidth : -1);
      const range = Math.min(track.clientWidth * 0.26, 66 + 105 * pointerY);
      if (!waveOnly) field("#strip", 5, (u, v) => 0.54 * u ** 1.4 * (0.88 + 0.12 * Math.cos(v * 6)));
      const width = track.clientWidth;
      field("#waves", 5, (u, v) => {
        let z = (v - 0.5) * 2,
          a = 0.18 + 0.61 * Math.pow(Math.sin(8 * u + 0.35), 2);
        return (
          (0.21 + u * 0.19) * Math.exp(-((z / a) ** 2) * 1.75) +
          (0.22 + 0.15 * pointerY) * Math.exp(-((((u - x) * width) / range) ** 2 + ((v - pointerY) * 2.6) ** 2))
        );
      });
    }
    const milestones = [
      ["Jul 2023", "IDSL", "Research Student", "Joined the Intelligent Digital System Design Lab at SEOULTECH. July–September 2023."],
      ["Sep 2023", "M.S.", "Started graduate studies", "Electrical and Information Engineering at SEOULTECH, advised by Prof. Hyun Kim."],
      [
        "Aug 2025",
        "M.S. · ICCD",
        "M.S. graduation & PriME acceptance",
        "Completed my M.S. at SEOULTECH. Our paper on PIM-aware embedding compression was accepted to ICCD 2025.",
      ],
      [
        "Jan 2026",
        "KETI",
        "Researcher",
        "Worked at the SoC Platform Research Center, Korea Electronics Technology Institute, from January to August 2026.",
      ],
      [
        "Sep 2026",
        "Ph.D.",
        "Ph.D. student · Present",
        "Joined the Ph.D. program in Electrical and Information Engineering at SEOULTECH in Prof. Hyun Kim’s IDSL Lab.",
      ],
    ];
    const journey = document.querySelector(".journey"),
      track = journey.querySelector(".track"),
      tip = document.getElementById("eventTip");
    journey.hidden = false;
    let active = null,
      pinned = null,
      timer;
    function hideEvent() {
      clearTimeout(timer);
      if (active) {
        active.classList.remove("active");
        active.removeAttribute("aria-describedby");
      }
      tip.hidden = true;
      active = null;
      draw();
    }
    function positionTip() {
      if (!active) return;
      const a = active.getBoundingClientRect(),
        box = journey.getBoundingClientRect(),
        x = a.left + a.width / 2 - box.left;
      if (x < 0 || x > box.width) {
        hideEvent();
        pinned = null;
        return;
      }
      tip.classList.toggle("below", box.top < tip.offsetHeight + 75 && innerHeight - box.bottom > box.top);
      const left = Math.max(0, Math.min(x - tip.offsetWidth / 2, box.width - tip.offsetWidth));
      tip.style.left = left + "px";
      tip.style.setProperty("--pin", x - left + "px");
    }
    function displayEvent(btn) {
      hideEvent();
      active = btn;
      const [date, label, title, detail] = milestones[+btn.dataset.n];
      tip.children[0].textContent = date;
      tip.children[1].textContent = title;
      tip.children[2].textContent = detail;
      btn.classList.add("active");
      btn.setAttribute("aria-describedby", tip.id);
      tip.hidden = false;
      positionTip();
      draw(btn);
    }
    function release() {
      clearTimeout(timer);
      timer = setTimeout(() => (pinned ? displayEvent(pinned) : hideEvent()), 140);
    }
    milestones.forEach(([date, label, title], n) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stop";
      btn.dataset.n = n;
      btn.innerHTML = "<b>" + label + '</b><i aria-hidden="true"></i><time>' + date + "</time>";
      btn.setAttribute("aria-label", date + ", " + label + ", " + title);
      btn.onpointerenter = (e) => {
        if (e.pointerType !== "touch") displayEvent(btn);
      };
      btn.onpointerleave = (e) => {
        if (e.pointerType !== "touch") release();
      };
      btn.onfocus = () => {
        if (btn.matches(":focus-visible")) displayEvent(btn);
      };
      btn.onblur = () => {
        if (pinned === btn) pinned = null;
        if (active === btn) release();
      };
      btn.onclick = () => {
        if (pinned === btn) {
          pinned = null;
          hideEvent();
        } else {
          pinned = btn;
          displayEvent(btn);
        }
      };
      btn.onkeydown = (e) => {
        const j = { ArrowRight: n + 1, ArrowLeft: n - 1, Home: 0, End: milestones.length - 1 }[e.key];
        if (j !== undefined) {
          e.preventDefault();
          track.children[j]?.focus();
        }
      };
      if (n === 4) btn.append(Object.assign(document.createElement("em"), { textContent: "Now" }));
      track.append(btn);
    });
    tip.onpointerenter = () => clearTimeout(timer);
    tip.onpointerleave = release;
    document.addEventListener("pointerdown", (e) => {
      if (!journey.contains(e.target)) {
        pinned = null;
        hideEvent();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        pinned = null;
        hideEvent();
      }
    });
    track.onscroll = positionTip;
    window.addEventListener("resize", positionTip);
    window.addEventListener("scroll", positionTip, { passive: true });
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let pointerX = null,
      pointerY = 0.5,
      frame = 0;
    function follow(event) {
      if (reduced.matches || event.pointerType === "touch") return;
      const rect = track.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / rect.width;
      pointerY = Math.max(0.12, Math.min(0.88, (event.clientY - rect.top) / rect.height));
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          draw(active, true);
        });
    }
    track.addEventListener("pointermove", follow);
    track.addEventListener("pointerleave", () => {
      pointerX = null;
      pointerY = 0.5;
      draw(pinned, true);
    });
    [...rows, ...tree.querySelectorAll("details")].forEach((row) => {
      const title = row.querySelector("summary"),
        body = row.querySelector(".fold-body,ul");
      let origin = 50,
        offsetY = 0;
      function locate(e) {
        const r = title.getBoundingClientRect();
        origin = e.type === "click" && !e.detail ? 50 : (100 * (e.clientX - r.left)) / r.width;
        const y = e.type === "click" && !e.detail ? 0.5 : Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
        offsetY = (1 - y) * r.height;
        title.style.setProperty("--dot", 0.95 + 1.05 * y + "px");
        title.style.setProperty("--pitch", 7.6 - 2.4 * y + "px");
        title.style.setProperty("--spread", Math.min(r.width * 0.68, 85 + (140 * origin) / 100) + "px");
        title.style.setProperty("--diameter", Math.min(670, r.width * 1.3) + "px");
        title.style.setProperty("--px", origin + "%");
        title.style.setProperty("--py", e.type === "click" && !e.detail ? "50%" : e.clientY - r.top + "px");
      }
      title.addEventListener("pointermove", (e) => {
        if (!reduced.matches && e.pointerType !== "touch") locate(e);
      });
      title.addEventListener("pointerleave", () => {
        title.style.removeProperty("--px");
        title.style.removeProperty("--py");
      });
      title.addEventListener("click", (e) => {
        locate(e);
        if (reduced.matches) return;
        const pulse = document.createElement("span");
        pulse.className = "pulse";
        pulse.setAttribute("aria-hidden", "true");
        pulse.style.setProperty("--px", origin + "%");
        pulse.style.setProperty("--py", title.style.getPropertyValue("--py"));
        title.append(pulse);
        const wave = pulse.animate(
          [
            { transform: "scale(.1)", opacity: 0.75 },
            { transform: "scale(1.85)", opacity: 0 },
          ],
          { duration: 520, easing: "ease-out" }
        );
        wave.onfinish = () => pulse.remove();
      });
      row.addEventListener("toggle", () => {
        body.getAnimations().forEach((a) => a.cancel());
        if (row.open && !row.classList.contains("direct-paper") && !reduced.matches) {
          const center = " at " + origin + "% -" + offsetY + "px)";
          const radius = Math.ceil(Math.hypot((body.scrollWidth * Math.max(origin, 100 - origin)) / 100, body.scrollHeight + offsetY)) + 6;
          const start = "circle(0px" + center,
            end = "circle(" + radius + "px" + center;
          body.animate(
            [
              { clipPath: start, opacity: 0.3 },
              { clipPath: end, opacity: 1 },
            ],
            { duration: 510, easing: "cubic-bezier(.21,.68,.27,1)" }
          );
        }
        origin = 50;
        offsetY = 0;
      });
    });
    const cv = document.querySelector(".jl-sidebar .cv");
    cv.addEventListener("pointermove", (e) => {
      if (reduced.matches) return;
      const box = cv.getBoundingClientRect();
      cv.style.setProperty("--cx", e.clientX - box.left + "px");
      cv.style.setProperty("--cy", e.clientY - box.top + "px");
    });
    new ResizeObserver(() => draw(active)).observe(track);
    new MutationObserver(() => draw(active)).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
    draw();
  }
})();
