(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  document.querySelectorAll(".course").forEach((course) => {
    const canvas = course.querySelector("canvas"),
      ctx = canvas.getContext("2d"),
      trail = course.classList.contains("ridge");
    const buttons = [...course.querySelectorAll("button")],
      details = course.nextElementSibling;
    // Image-space landmarks from the supplied Chuncheon course and Untangodo profile.
    const road =
      "M445 850 L421 856 Q407 816 383 822 T342 845 C331 866 373 894 324 865 Q282 878 269 904 C260 931 317 1024 247 977 Q203 943 184 963 T152 1005 L126 1000 C126 968 164 978 143 870 Q165 836 174 898 Q197 804 250 758 C295 732 260 717 320 695 L386 658 C425 643 413 666 440 628 L505 581 C558 560 524 537 591 526 S641 517 626 493 Q621 486 674 497 Q676 486 640 485 L628 400 C620 350 662 372 660 325 Q661 281 631 235 C573 151 518 65 542 40 Q552 26 586 60 L585 72 Q596 72 615 96 Q619 132 636 151 Q679 211 694 292 C742 425 699 377 733 432 Q747 454 718 494 C683 548 666 586 672 599 Q678 703 650 718 L600 746 Q485 757 487 811";
    const heights = [
      89, 85, 77, 78, 72, 76, 72, 70, 63, 46, 49, 41, 44, 36, 34, 42, 59, 69, 87, 101, 110, 103, 90, 74, 60, 44, 55, 62, 63, 61, 55, 52, 52, 54, 59,
      64, 68, 70, 65, 61, 64, 68, 66, 70, 73, 79, 85, 78, 76, 71, 69, 66, 62, 65, 73, 70, 78, 76, 81, 80, 93, 95,
    ];
    let selected = buttons.at(-1),
      w,
      h,
      points,
      frame,
      mouse,
      line,
      dots = [],
      waves = [];
    function build() {
      dots = [];
      waves = [];
      const sx = (w - 80) / 612,
        sy = (h - 102) / 970;
      const map = ([x, y]) => [40 + (x - 126) * sx, 22 + (y - 35) * sy];
      const end = +buttons.at(-1).dataset.km;
      const height = (x) => {
        const u = Math.max(0, Math.min(1, (x - 6) / (w - 58))) * (heights.length - 1),
          i = Math.min(heights.length - 2, Math.floor(u));
        return 107 + ((heights[i] + (heights[i + 1] - heights[i]) * (u - i) - 34) * (h - 127)) / 76;
      };
      line = new Path2D();
      if (trail) {
        for (let x = 6; x <= w - 52; x++) line.lineTo(x, height(x));
        points = buttons.map((el) => {
          const x = 6 + ((w - 58) * el.dataset.km) / end;
          return [x, height(x)];
        });
      } else {
        line.addPath(new Path2D(road), new DOMMatrix([sx, 0, 0, sy, 40 - 126 * sx, 22 - 35 * sy]));
        points = [
          [269, 904],
          [143, 870],
          [640, 485],
          [487, 811],
        ].map(map);
      }
      // Sample a soft band once, then animate only its dots.
      const buffer = document.createElement("canvas");
      buffer.width = w;
      buffer.height = h;
      const mask = buffer.getContext("2d");
      mask.lineJoin = mask.lineCap = "round";
      for (let i = 8; i >= 1; i--) {
        mask.lineWidth = i * 6;
        mask.strokeStyle = "rgba(0,0,0,.17)";
        mask.stroke(line);
      }
      const pixels = mask.getImageData(0, 0, w, h).data;
      for (let y = 1; y < h; y += 5)
        for (let x = 1; x < w; x += 5) {
          const shade = trail ? (x >= 6 && x <= w - 52 && y >= height(x) ? (h - y) / (h - height(x)) : 0) : pixels[(y * w + x) * 4 + 3] / 210;
          if (shade > 0) dots.push([x, y, 0.26 + shade * (1.38 + 0.34 * Math.cos(x * 0.04 + y * 0.031))]);
        }
      buttons.forEach((el, i) => {
        el.style.setProperty("--x", points[i][0] + "px");
        el.style.setProperty("--y", points[i][1] + "px");
      });
    }
    function ripple([x, y], force = false) {
      if (reduce.matches) return;
      const now = performance.now(),
        prev = waves.at(-1);
      if (!force && prev && (now - prev.time < 110 || Math.hypot(x - prev.x, y - prev.y) < 12)) return;
      waves.push({ x, y, time: now });
      if (waves.length > 5) waves.shift();
      schedule();
    }
    function render(now) {
      frame = 0;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ctx.strokeStyle = getComputedStyle(course).color;
      waves = waves.filter((v) => !reduce.matches && now - v.time < 800);
      function dot(x, y, r) {
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      for (const wave of waves) {
        const t = Math.max(0, (now - wave.time) / 800);
        wave.radius = t * 185;
        wave.strength = 1 - t;
        ctx.globalAlpha = 0.34 * (1 - t);
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < 120; i++) {
          const angle = (i * Math.PI) / 60;
          dot(wave.x + wave.radius * Math.cos(angle), wave.y + wave.radius * Math.sin(angle), 1.1);
        }
        ctx.fill();
      }
      ctx.beginPath();
      for (const [x, y, size] of dots) {
        let radius = size + (mouse ? Math.max(0, 1 - Math.hypot(x - mouse[0], y - mouse[1]) / 65) : 0);
        for (const v of waves) radius += v.strength * 2 * Math.max(0, 1 - Math.abs(Math.hypot(x - v.x, y - v.y) - v.radius) / 19);
        dot(x, y, Math.min(2.45, radius));
      }
      ctx.globalAlpha = trail ? 0.82 : 0.56;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.lineWidth = trail ? 2 : 2.6;
      ctx.lineJoin = "round";
      ctx.stroke(line);
      points.forEach(([x, y], i) => {
        if (trail) {
          ctx.save();
          ctx.setLineDash([2, 4]);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x, 92);
          ctx.lineTo(x, h);
          ctx.stroke();
          ctx.restore();
        }
        ctx.beginPath();
        dot(x, y, buttons[i] === selected ? 6 : 4);
        ctx.fill();
        if (buttons[i] === selected) {
          ctx.beginPath();
          ctx.lineWidth = 1.5;
          dot(x, y, 10);
          ctx.stroke();
        }
      });
      if (!trail) {
        const [x, y] = [40 + ((445 - 126) * (w - 80)) / 612, 22 + ((850 - 35) * (h - 102)) / 970];
        ctx.fillRect(x - 3, y - 3, 6, 6);
      }
      if (waves.length) schedule();
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function resize() {
      w = course.clientWidth;
      h = course.clientHeight;
      if (!w || !h) return;
      const scale = Math.min(devicePixelRatio, 2);
      canvas.width = w * scale;
      canvas.height = h * scale;
      ctx.scale(scale, scale);
      build();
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
      el.onclick = (e) => {
        select(el);
        if (!e.detail) ripple(points[buttons.indexOf(el)], true);
      };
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
    course.onpointerdown = (e) => ripple(locate(e), true);
    course.onpointermove = (e) => {
      if (!reduce.matches && e.pointerType === "mouse") {
        mouse = locate(e);
        ripple(mouse);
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
