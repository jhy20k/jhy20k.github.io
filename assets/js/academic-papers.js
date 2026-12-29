(() => {
  const section = document.getElementById("Publications");
  if (!section) return;
  const topicData = {
    lee2025prime: {
      topics: ["memory", "compression"],
      summary:
        "PIM-aware compression for memory-bound embedding layers in small LLMs, jointly considering model representation and processing-in-memory hardware.",
    },
    lee2025xnc: {
      topics: ["compression"],
      summary:
        "A lossless XOR- and NOT-based compression approach for unquantized LLM embedding layers, targeting memory footprint without quantizing embedding values.",
    },
    hwang2025survey: {
      topics: ["memory", "simulation"],
      summary:
        "A survey of CPU and memory simulators for computer architecture, covering compiler integration and simulation approaches for emerging technologies.",
    },
  };
  const filters = section.querySelector(".jl-filters");
  const status = section.querySelector(".jl-filter-status");
  const groups = Array.from(section.querySelectorAll("ol.bibliography"));
  const cards = groups.flatMap((group) => Array.from(group.children).filter((item) => item.matches("li")));
  cards.forEach((card) => {
    const body = card.querySelector(".row > div[id]");
    const data = body && topicData[body.id];
    if (!data) return;
    card.dataset.topics = data.topics.join(" ");
    const links = body.querySelector(".links");
    const bib = body.querySelector("div.bibtex code");
    if (links && bib) {
      const copy = document.createElement("button");
      copy.type = "button";
      copy.textContent = "Copy BibTeX";
      copy.className = "copy-cite";
      copy.onclick = async () => {
        try {
          await navigator.clipboard.writeText(bib.textContent);
          copy.textContent = "Copied";
          setTimeout(() => (copy.textContent = "Copy BibTeX"), 1600);
        } catch {
          window.prompt("Copy BibTeX", bib.textContent);
        }
      };
      links.append(copy);
    }
    const title = body.querySelector(".title");
    const paper = links && Array.from(links.querySelectorAll("a[href]")).find((link) => link.textContent.trim() === "HTML");
    if (title && paper) {
      const link = document.createElement("a");
      link.href = paper.href;
      link.textContent = title.textContent.trim();
      link.target = paper.target;
      link.rel = paper.rel;
      title.replaceChildren(link);
    }
    const summary = document.createElement("p");
    summary.className = "jl-paper-summary";
    summary.textContent = data.summary;
    if (links) body.insertBefore(summary, links);
    else body.append(summary);
  });
  if (!cards.length || !filters || !status) return;
  const buttons = Array.from(filters.querySelectorAll("button[data-topic]"));
  const query = section.querySelector(".jl-query");
  let current = "all";
  const index = cards.map((card) =>
    Array.from(card.querySelectorAll(".title,.author,.periodical,abbr,.jl-paper-summary,code"))
      .map((el) => el.textContent)
      .join(" ")
      .toLowerCase()
  );
  function show(topic) {
    current = topic;
    const words = (query?.value || "").trim().toLowerCase().split(/\s+/);
    let count = 0;
    cards.forEach((card, i) => {
      card.hidden = (topic !== "all" && !(card.dataset.topics || "").split(" ").includes(topic)) || !words.every((word) => index[i].includes(word));
      if (!card.hidden) count++;
    });
    groups.forEach((group) => {
      group.hidden = !Array.from(group.children).some((item) => item.matches("li") && !item.hidden);
      const year = group.previousElementSibling;
      if (year && year.matches("h2.bibliography")) year.hidden = group.hidden;
    });
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.topic === topic)));
    status.textContent = count + " of " + cards.length + " publications";
  }
  buttons.forEach((button) => button.addEventListener("click", () => show(button.dataset.topic)));
  window.addEventListener("hashchange", () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.closest("li[hidden]")) {
      if (query) query.value = "";
      show("all");
      target.scrollIntoView();
    }
  });
  if (query) {
    query.hidden = false;
    query.addEventListener("input", () => show(current));
  }
  filters.hidden = false;
  status.hidden = false;
  show("all");
})();
