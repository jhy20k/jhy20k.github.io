(() => {
  const section = document.getElementById("Publications");
  if (!section) return;
  const topicData = {
    lee2025prime: {
      abstract:
        "With the growing demand for on-device AI, increasing efforts have been directed toward deploying lightweight small-scale large language models (sLLMs) on edge and mobile devices to enhance inference performance while minimizing computational cost and latency. As the number of decoder layers in sLLMs decreases, the embedding layer constitutes a substantial portion of the model’s overall parameters and memory consumption. Consequently, efficient data compression is crucial; however, existing methods, such as quantization and pruning, drastically degrade accuracy when applied to the error-sensitive embedding layers. Moreover, embedding layer computations exhibit low arithmetic intensity (operations per byte), rendering them memory-bound. This limitation necessitates a shift from conventional von Neumann architectures to processing-in-memory (PIM) architectures. To address these challenges, this paper proposes (1) XOR-based Masking Compression (XMC), a lossless compression algorithm specialized for sLLM embedding layers, and (2) PriME, which integrates XMC with PIM architecture to alleviate memory bottlenecks in embedding layers. XMC enhances zero-bit representation in 16-bit FP data using ADD and XOR masking, achieving an average compression ratio of 1.49× while being implementable with a 3-cycle decompression delay. PriME enables parallel processing of compressed data within PIM, accelerating embedding computations by an average of 4.0× and up to 5.26× compared to GPUs, while simultaneously reducing energy consumption by over 30%, leading to an average energy efficiency improvement of 6.29×. Designed for broad applicability, PriME is compatible with various sLLMs and holds scalability for extension to multimodal small vision language models, demonstrating its versatility for efficient AI acceleration.",
      topics: ["memory", "compression"],
      summary:
        "PIM-aware compression for memory-bound embedding layers in small LLMs, jointly considering model representation and processing-in-memory hardware.",
    },
    lee2025xnc: {
      abstract:
        "Quantizing a small language model to four bits can leave a substantial share of its storage in the embedding table. These weights often remain in FP16 to preserve accuracy, yet they contain few of the zeros, small values or repeated patterns that conventional lossless compressors exploit. XNC transforms neighboring 16-bit blocks with XOR and inverts the result. When the resulting pattern permits, the encoder omits predictable bits and represents a block in nine bits. Decoding restores the original weights exactly. The hardware takes four cycles to compress a block and three to decompress it. Across the evaluated models, XNC achieves an average compression ratio of 1.34× for embeddings and reduces overall model size by 9.91%.",
      topics: ["compression"],
      summary:
        "A lossless XOR- and NOT-based compression approach for unquantized LLM embedding layers, targeting memory footprint without quantizing embedding values.",
    },
    hwang2025survey: {
      abstract:
        "Computer architects often need to model a processor, its memory hierarchy and an accelerator together. Which simulator can answer a particular design question, and when must several tools work together? This survey compares how CPU and memory simulators represent hardware, which operations they support and what performance metrics they report. Case studies examine how researchers modify existing simulators or combine them to model GPUs, neural processing units and processing-in-memory architectures. The survey also considers how compiler integration can help evaluate optimizations across hardware and software. These comparisons guide researchers in choosing or building a simulation environment for complex workloads.",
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
    if (section.classList.contains("jl-catalog") && links) {
      const toggle = document.createElement("button"),
        panel = document.createElement("div"),
        text = document.createElement("p");
      toggle.type = "button";
      toggle.className = "jl-abs-toggle";
      toggle.textContent = "Abstract";
      panel.className = "jl-abs-panel";
      panel.id = "abstract-" + body.id;
      panel.hidden = true;
      text.textContent = data.abstract;
      panel.append(text);
      if (body.id !== "lee2025prime" && paper) {
        const source = document.createElement("a");
        source.href = paper.href;
        source.textContent = "Adapted from the published abstract ↗";
        source.target = "_blank";
        source.rel = "noopener";
        panel.append(source);
      }
      toggle.setAttribute("aria-controls", panel.id);
      toggle.setAttribute("aria-expanded", "false");
      toggle.onclick = () => {
        panel.hidden = !panel.hidden;
        toggle.setAttribute("aria-expanded", String(!panel.hidden));
      };
      links.prepend(toggle);
      links.after(panel);
    } else {
      const summary = document.createElement("p");
      summary.className = "jl-paper-summary";
      summary.textContent = data.summary;
      if (links) body.insertBefore(summary, links);
      else body.append(summary);
    }
  });
  if (!cards.length || !filters || !status) return;
  const buttons = Array.from(filters.querySelectorAll("button[data-topic]"));
  const query = section.querySelector(".jl-query");
  let current = "all";
  const index = cards.map((card) =>
    Array.from(card.querySelectorAll(".title,.author,.periodical,abbr,.jl-paper-summary,.jl-abs-panel p,code"))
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
