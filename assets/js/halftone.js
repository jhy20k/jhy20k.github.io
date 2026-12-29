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
            let r = fn(x / w, y / h) * step;
            if (r > 0.22) {
              ctx.beginPath();
              ctx.arc(x, y, r, 0, Math.PI * 2);
              ctx.fill();
            }
          }
      }
      const x = pointerX ?? (selected ? (selected.offsetLeft + selected.offsetWidth / 2) / track.clientWidth : -1);
      if (!waveOnly) field("#strip", 5, (u, v) => 0.54 * u ** 1.4 * (0.88 + 0.12 * Math.cos(v * 6)));
      field("#waves", 5, (u, v) => {
        let z = (v - 0.5) * 2,
          a = 0.18 + 0.61 * Math.pow(Math.sin(8 * u + 0.35), 2);
        return (0.21 + u * 0.19) * Math.exp(-((z / a) ** 2) * 1.75) + 0.33 * Math.exp(-(((u - x) * 14) ** 2 + z * z * 1.6));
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
      frame = 0;
    function follow(event) {
      if (reduced.matches || event.pointerType === "touch") return;
      const rect = track.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / rect.width;
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          draw(active, true);
        });
    }
    track.addEventListener("pointermove", follow);
    track.addEventListener("pointerleave", () => {
      pointerX = null;
      draw(pinned, true);
    });
    rows.forEach((row) => {
      const title = row.querySelector("summary"),
        body = row.querySelector(".fold-body");
      let origin = 50;
      function locate(e) {
        const r = title.getBoundingClientRect();
        origin = e.type === "click" && !e.detail ? 50 : (100 * (e.clientX - r.left)) / r.width;
        title.style.setProperty("--px", origin + "%");
        title.style.setProperty("--py", e.type === "click" && !e.detail ? "50%" : e.clientY - r.top + "px");
      }
      title.addEventListener("pointermove", locate);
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
        pulse.style.left = "calc(" + origin + "% - 160px)";
        pulse.style.top = "calc(" + title.style.getPropertyValue("--py") + " - 160px)";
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
        if (row.open && !reduced.matches) {
          const start = "circle(0% at " + origin + "% 0%)",
            end = "circle(150% at " + origin + "% 0%)";
          body.animate(
            [
              { clipPath: start, opacity: 0.3 },
              { clipPath: end, opacity: 1 },
            ],
            { duration: 440, easing: "cubic-bezier(.21,.68,.27,1)" }
          );
        }
        origin = 50;
      });
    });
    new ResizeObserver(() => draw(active)).observe(track);
    new MutationObserver(() => draw(active)).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
    draw();
  }
})();
