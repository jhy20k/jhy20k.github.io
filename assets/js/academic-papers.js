(() => {
  const section = document.getElementById("Publications");
  if (!section) return;
  const topicData = {
    lee2025prime: {
      abstract:
        "With the growing demand for on-device AI, increasing efforts have been directed toward deploying lightweight small-scale large language models (sLLMs) on edge and mobile devices to enhance inference performance while minimizing computational cost and latency. As the number of decoder layers in sLLMs decreases, the embedding layer constitutes a substantial portion of the model’s overall parameters and memory consumption. Consequently, efficient data compression is crucial; however, existing methods, such as quantization and pruning, drastically degrade accuracy when applied to the error-sensitive embedding layers. Moreover, embedding layer computations exhibit low arithmetic intensity (operations per byte), rendering them memory-bound. This limitation necessitates a shift from conventional von Neumann architectures to processing-in-memory (PIM) architectures. To address these challenges, this paper proposes (1) XOR-based Masking Compression (XMC), a lossless compression algorithm specialized for sLLM embedding layers, and (2) PriME, which integrates XMC with PIM architecture to alleviate memory bottlenecks in embedding layers. XMC enhances zero-bit representation in 16-bit FP data using ADD and XOR masking, achieving an average compression ratio of 1.49× while being implementable with a 3-cycle decompression delay. PriME enables parallel processing of compressed data within PIM, accelerating embedding computations by an average of 4.0× and up to 5.26× compared to GPUs, while simultaneously reducing energy consumption by over 30%, leading to an average energy efficiency improvement of 6.29×. Designed for broad applicability, PriME is compatible with various sLLMs and holds scalability for extension to multimodal small vision language models, demonstrating its versatility for efficient AI acceleration.",
      topics: ["memory", "pim", "compression"],
      summary:
        "PIM-aware compression for memory-bound embedding layers in small LLMs, jointly considering model representation and processing-in-memory hardware.",
    },
    lee2025xnc: {
      abstract:
        "Although 4-bit quantized small LLMs have been proposed recently, many studies have retained FP16 precision for embedding layers, as they constitute a relatively small proportion of the overall model in existing LLMs and suffer from severe accuracy degradation when quantized. However, in quantized small LLMs, the embedding layer accounts for a substantial proportion of the total model parameters, necessitating its compression. Since embedding layers are sensitive to approximation, lossless compression is more desirable than lossy compression methods such as quantization. While existing lossless compression methods efficiently compress patterns such as zeros, narrow values, or frequently occurring values, embedding layers typically lack these patterns, making effective compression more challenging. In this paper, we propose XOR and NOT-based lossless compression (XNC), which applies XOR operations between adjacent 16-bit blocks and then performs a NOT operation on the result, effectively truncating the upper and lower bits to compress the embedding layer to 9-bit without any loss. The proposed method leverages XOR and NOT operations, enabling easy hardware implementation, with only four cycles required for compression and three cycles for decompression, ensuring efficient data compression without performance degradation. As a result, the proposed compression technique achieves an average compression ratio of 1.34× for the embedding layers of small LLMs without any loss, effectively reducing the model size of 4-bit quantized LLMs by an average of 9.91%. The code is available at https://github.com/IDSL-SeoulTech/XNC.",
      topics: ["compression"],
      summary:
        "A lossless XOR- and NOT-based compression approach for unquantized LLM embedding layers, targeting memory footprint without quantizing embedding values.",
    },
    hwang2025survey: {
      abstract:
        "In computer architecture studies, simulators are crucial for design verification, reducing research and development time and ensuring the high accuracy of verification results. Several studies have developed and employed a verification environment by designing a custom in-house simulator that verifies the performance improvement of the proposed architecture for each research purpose by integrating multiple simulators or modifying existing ones. Recent advancements in deep neural networks and increased computational complexity have prompted research into emerging technologies, such as GPUs, processing-in-memory (PIM), and neural processing units (NPUs). Recently, custom in-house simulators were developed and actively employed for performance verification. However, constructing proper custom in-house simulators requires a greater grasp of the support functions and characteristics of current architectural simulators, which constitute the backbone of simulator creation. To meet these criteria, a comprehensive comparative analysis was conducted by examining the structures and output metrics supported across various architecture simulators, including representative CPU and memory simulators. Furthermore, it analyzes actual case studies of in-house simulators developed in recent emerging technology research (i.e., GPUs, NPUs, PIM). Additionally, we examine the characteristics of compilers that support optimization for various recent workloads and simulators by analyzing case studies in which the integration of simulators and compilers has contributed to optimizing the overall simulator operations. Analyzing the overall verification process using these simulators, comparing each component, and confirming actual cases can provide essential insights for selecting and developing simulators suitable for computer architecture research. Consequently, this study contributes to maximizing the accuracy and efficiency of computer architecture research.",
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
    const ongoing = buttons.some((button) => button.dataset.topic === topic && button.dataset.ongoing === "true");
    const hasPublishedWork = cards.some((card) => (card.dataset.topics || "").split(" ").includes(topic));
    status.textContent = count + " of " + cards.length + " publications" + (ongoing && !hasPublishedWork ? " · Ongoing Research" : "");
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
