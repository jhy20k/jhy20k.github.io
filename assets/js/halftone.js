(() => {
  const rows = [...document.querySelectorAll(".fold")],
    expand = document.querySelector("#expand");
  const sync = () => (expand.textContent = rows.every((r) => r.open) ? "Collapse all" : "Expand all");
  rows.forEach((r) => (r.ontoggle = sync));
  expand.onclick = () => {
    const open = rows.some((r) => !r.open);
    rows.forEach((r) => (r.open = open));
  };
  function jump() {
    const id = location.hash.slice(1);
    const row = rows.find((r) => r.id === (id === "Publications" ? "Research" : id));
    if (row) {
      row.open = true;
      row.scrollIntoView();
    }
  }
  window.addEventListener("hashchange", jump);
  jump();
  expand.hidden = false;
  const plate = document.querySelector(".plate"),
    photo = plate.querySelector("img"),
    label = plate.querySelector("span");
  const disk = plate.querySelector("canvas"),
    strip = document.querySelector("#strip");
  function printPlate() {
    const ctx = disk.getContext("2d"),
      c = strip.getContext("2d");
    const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim();
    ctx.clearRect(0, 0, 960, 1120);
    c.clearRect(0, 0, 480, 72);
    ctx.fillStyle = c.fillStyle = ink;
    function dot(g, x, y, r) {
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
    const map = document.createElement("canvas");
    map.width = map.height = 150;
    const mc = map.getContext("2d", { willReadFrequently: true });
    const w = photo.naturalWidth,
      h = photo.naturalHeight,
      side = Math.min(w, h);
    if (side) mc.drawImage(photo, (w - side) / 2, (h - side) * 0.72, side, side, 0, 0, 150, 150);
    const bytes = mc.getImageData(0, 0, 150, 150).data;
    for (let j = -44; j <= 44; j++)
      for (let i = -44; i <= 44; i++) {
        const x = (i + j) * 8.3,
          y = (i - j) * 8.3,
          u = x / 456,
          v = y / 456;
        if (u * u + v * v > 1) continue;
        const k = 4 * (Math.floor((v + 1) * 74.9) * 150 + Math.floor((u + 1) * 74.9));
        const shade = 1 - (bytes[k] * 0.28 + bytes[k + 1] * 0.58 + bytes[k + 2] * 0.14) / 255;
        const density = Math.min(1, Math.max(0.122 + 0.055 * u, (shade - 0.22) * 1.22 + 0.095 * u + 0.04 * v));
        dot(ctx, 480 + x, 486 + y, 7.25 * Math.pow(density, 0.8));
      }
    for (let j = -5; j <= 5; j++)
      for (let i = -32; i <= 32; i++) {
        const v = 1 - ((i + j * 0.5) / 32) ** 2 - (j / 5.2) ** 2;
        if (v > 0) dot(ctx, 480 + (i + j * 0.5) * 15, 1024 + j * 10, 6.4 * v * v + 0.5);
      }
    for (let j = 0; j < 7; j++) for (let i = 0; i < 45; i++) dot(c, 6 + i * 10.5 + (j % 2) * 5, 5 + j * 10, 1 + 5.4 * (i / 44) ** 1.5);
  }
  photo.onload = printPlate;
  printPlate();
  new MutationObserver(printPlate).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
  plate.onclick = () => {
    const original = plate.getAttribute("aria-pressed") !== "true";
    plate.setAttribute("aria-pressed", original);
    plate.setAttribute("aria-label", original ? "Show halftone portrait" : "Show original profile photo");
    label.textContent = original ? "Halftone" : "View photo";
  };

  const milestones = [
    ["Mar 2016", "HUFS", "Started undergraduate studies", "Electronic Physics at Hankuk University of Foreign Studies."],
    ["Feb 2023", "B.S.", "B.S. in Electronic Physics", "Graduated from Hankuk University of Foreign Studies."],
    ["Jul 2023", "IDSL", "Research Student", "Joined the Intelligent Digital System Design Lab at SEOULTECH. July–September 2023."],
    ["Sep 2023", "M.S.", "Started graduate studies", "Electrical and Information Engineering at SEOULTECH, advised by Prof. Hyun Kim."],
    [
      "Aug 2025",
      "ICCD",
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
      "Started doctoral studies",
      "Joined the Ph.D. program in Electrical and Information Engineering at SEOULTECH in Prof. Hyun Kim’s IDSL Lab.",
    ],
  ];
  const journey = document.querySelector(".journey"),
    track = journey.querySelector(".track"),
    tip = document.getElementById("eventTip");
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
  }
  function positionTip() {
    if (!active) return;
    const a = active.querySelector("i").getBoundingClientRect(),
      box = journey.getBoundingClientRect(),
      x = a.left + a.width / 2 - box.left;
    if (x < 0 || x > box.width) {
      hideEvent();
      pinned = null;
      return;
    }
    tip.classList.toggle("below", box.top < tip.offsetHeight + 74 && innerHeight - box.bottom > box.top);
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
  }
  function release() {
    clearTimeout(timer);
    timer = setTimeout(() => (pinned ? displayEvent(pinned) : hideEvent()), 140);
  }
  const scale = track.querySelector(".scale"),
    ranges = journey.querySelectorAll(".range button"),
    band = scale.querySelector("canvas");
  const months = milestones.map(([date]) => {
    const [m, y] = date.split(" ");
    return Number(y) * 12 + "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ").indexOf(m);
  });
  let first = 0;
  journey.hidden = false;
  function render() {
    hideEvent();
    pinned = null;
    scale.classList.toggle("recent", first > 0);
    const from = months[first],
      span = months.at(-1) - from;
    const width = scale.clientWidth;
    const context = band.getContext("2d");
    band.width = width * 2;
    band.height = 92;
    context.scale(2, 2);
    context.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim();
    for (let x = 0; x < width; x += 5)
      for (let y = -4; y <= 4; y++) {
        const amplitude = (0.14 + (0.86 * x) / width) * (1 - Math.abs(y) / 5);
        context.beginPath();
        context.arc(x + (y % 2) * 2.5, 23 + y * 5, 0.25 + amplitude * 2, 0, Math.PI * 2);
        context.fill();
      }
    scale.querySelectorAll("button").forEach((b, i) => {
      // Stagger labels only. The markers stay on the continuous month scale.
      const offset = first ? 0 : [0, -24, 0, 24, -12, 0, 0][i];
      b.style.setProperty("--shift", offset + "px");
      b.hidden = i < first;
      b.style.left = ((months[i] - from) * 100) / span + "%";
      b.classList.toggle("start", i === first);
      b.classList.toggle("end", i === months.length - 1);
      b.classList.toggle("upper", i === 2 || i === 5);
    });
    scale.querySelectorAll(".tick").forEach((t) => t.remove());
    for (let m = from + 12; m < months.at(-1); m += 12) {
      if (first || m >= months[1] - 18 || (m - from) % 24) continue;
      const tick = document.createElement("span");
      tick.className = "tick";
      tick.style.left = ((m - from) * 100) / span + "%";
      tick.textContent = Math.floor(m / 12);
      scale.append(tick);
    }
    track.scrollLeft = first ? 0 : track.scrollWidth;
    journey.classList.toggle("scrollable", track.scrollWidth > track.clientWidth + 1);
    ranges.forEach((b, i) => b.setAttribute("aria-pressed", String(i === Number(first > 0))));
  }
  ranges.forEach(
    (b, i) =>
      (b.onclick = () => {
        first = i;

        render();
      })
  );
  new ResizeObserver(render).observe(scale);
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
  milestones.forEach(([date, label, title], n) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "stop";
    btn.dataset.n = n;
    btn.innerHTML = '<i aria-hidden="true"></i><span>' + label + "<time>" + date + "</time></span>";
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
      const j = { ArrowRight: n + 1, ArrowLeft: n - 1, Home: first, End: milestones.length - 1 }[e.key];
      if (j !== undefined) {
        e.preventDefault();
        scale.querySelectorAll("button:not([hidden])")[j - first]?.focus();
      }
    };
    scale.append(btn);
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

  render();
})();
