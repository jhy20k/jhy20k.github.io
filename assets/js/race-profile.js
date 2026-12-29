(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  document.querySelectorAll(".course").forEach((course) => {
    const canvas = course.querySelector("canvas"),
      ctx = canvas.getContext("2d"),
      trail = course.classList.contains("ridge");
    const buttons = [...course.querySelectorAll("button")],
      details = course.nextElementSibling;
    let selected = buttons.at(-1),
      w,
      h,
      points,
      frame,
      started,
      mouse;
    function render(now) {
      frame = 0;
      const t = reduce.matches ? 1 : Math.min(1, Math.max(0, (now - started) / 850));
      const active = points[buttons.indexOf(selected)];
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ctx.strokeStyle = getComputedStyle(course).color;
      const base = h - 6,
        mid = h / 2;
      const [[a, b], [c, d]] = points;
      const knots = [
        [0, base],
        [a * 0.26, base - (base - b) * 0.42],
        [a * 0.39, base - (base - b) * 0.3],
        [a * 0.68, base - (base - b) * 0.77],
        [a * 0.76, base - (base - b) * 0.68],
        [a, b],
        [a + (c - a) * 0.29, base - (base - b) * 0.35],
        [a + (c - a) * 0.57, base - (base - d) * 0.71],
        [a + (c - a) * 0.64, base - (base - d) * 0.63],
        [c, d],
        [w, base],
      ];
      function edge(x) {
        if (!trail) return mid;
        const i = knots.findIndex((k) => k[0] >= x);
        if (i <= 0) return base;
        const [l, y] = knots[i - 1],
          [r, z] = knots[i],
          u = (x - l) / (r - l);
        return y + (z - y) * u + Math.sin(Math.PI * u) * (2 * Math.sin(x * 0.24) + 1.5 * Math.cos(x * 0.49));
      }
      function dot(x, y, r) {
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) ctx.lineTo(x, edge(x));
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.beginPath();
      for (let x = 0; x < w; x += 5) {
        const y0 = edge(x);
        for (let y = trail ? Math.ceil(y0 / 5) * 5 : mid - 20; y <= (trail ? base : mid + 20); y += 5) {
          const shade = trail ? 1 - (y - y0) / Math.max(1, base - y0) : 1 - Math.abs(y - mid) / 25;
          const dist = Math.hypot(x - active[0], y - active[1]);
          const wave = (1 - t) * Math.exp(-(((dist - t * w) / 44) ** 2));
          const focus = mouse ? Math.max(0, 1 - Math.hypot(x - mouse[0], y - mouse[1]) / 92) : 0;
          dot(
            x,
            y,
            Math.min(2.45, 0.22 + shade * (1.1 + 0.45 * Math.cos(x * 0.037 + y * 0.024)) + 0.62 * Math.max(0, 1 - dist / 110) + 1.7 * wave + focus)
          );
        }
      }
      ctx.globalAlpha = 0.78;
      ctx.fill();
      ctx.globalAlpha = 1;
      points.forEach(([x, y], i) => {
        ctx.beginPath();
        dot(x, y, buttons[i] === selected ? 6 : 4);
        ctx.fill();
        if (buttons[i] === selected) {
          ctx.beginPath();
          dot(x, y, 9 + 12 * t * (1 - t));
          ctx.stroke();
        }
      });
      if (t < 1) schedule();
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function resize() {
      w = course.clientWidth;
      h = course.clientHeight;
      const scale = Math.min(devicePixelRatio, 2);
      canvas.width = w * scale;
      canvas.height = h * scale;
      ctx.scale(scale, scale);
      const end = +buttons.at(-1).dataset.km,
        highest = +buttons.at(-1).dataset.gain;
      points = buttons.map((el) => {
        const x = 8 + ((w - 59) * el.dataset.km) / end,
          y = trail ? h - 6 - ((h - 108) * el.dataset.gain) / highest : h / 2;
        el.style.setProperty("--x", x + "px");
        el.style.setProperty("--y", y + "px");
        return [x, y];
      });
      course.dataset.ready = "";
      schedule();
    }
    function select(el) {
      selected = el;
      buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === el)));
      const { km, date, event } = el.dataset;
      const secs = el
        .querySelector("strong")
        .textContent.split(":")
        .reduce((total, v) => total * 60 + Number(v), 0);
      const pace = Math.round(secs / km);
      const title = document.createElement("b"),
        meta = document.createElement("span");
      title.textContent = event;
      meta.textContent = date + "  ·  " + Math.floor(pace / 60) + ":" + String(pace % 60).padStart(2, "0") + " /km";
      details.replaceChildren(title, meta);
      started = performance.now();
      schedule();
    }
    buttons.forEach((el) => {
      el.setAttribute("aria-label", el.dataset.event + " " + el.innerText + " " + el.dataset.date);
      el.onpointerenter = (e) => {
        if (e.pointerType === "mouse" && el !== selected) select(el);
      };
      el.onfocus = () => {
        if (el !== selected) select(el);
      };
      el.onclick = () => select(el);
    });
    function locate(e) {
      const r = canvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    }
    canvas.onclick = (e) => {
      const [x, y] = locate(e);
      points.forEach(([a, b], i) => {
        if (Math.hypot(x - a, y - b) < 22) select(buttons[i]);
      });
    };
    course.onpointermove = (e) => {
      if (!reduce.matches && e.pointerType === "mouse") {
        mouse = locate(e);
        schedule();
      }
    };
    course.onpointerleave = () => {
      mouse = null;
      schedule();
    };
    new ResizeObserver(resize).observe(course);
    new MutationObserver(schedule).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
    resize();
    select(selected);
  });
})();
