---
layout: page
permalink: /cv/
title: CV
nav: true
nav_order: 2
description: Curriculum Vitae of Junghyeok Lee.
---

<link rel="stylesheet" href="{{ '/assets/css/academic-v4.css' | relative_url }}">
<div class="jl-site cv-view"><div class="cv-header">
<h1>Curriculum Vitae</h1>
<a class="jl-action" href="{{ site.data.socials.cv_pdf | relative_url }}" download>Download PDF</a></div>
<div class="cv-pdf-container" aria-label="CV PDF preview">
  <div id="cv-pdf-status" class="cv-pdf-status" role="status">Loading CV preview…</div>
  <div id="cv-pdf-pages" class="cv-pdf-pages"></div>
</div>

<p class="cv-pdf-fallback">
  If the preview does not load, <a href="{{ '/assets/pdf/CV_Junghyeok_Lee_2026_10.pdf' | relative_url }}" target="_blank" rel="noopener">open the CV PDF directly</a>.
</p>
</div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
<script>
  (async function () {
    const pdfUrl = "{{ '/assets/pdf/CV_Junghyeok_Lee_2026_10.pdf' | relative_url }}";
    const pages = document.getElementById("cv-pdf-pages");
    const status = document.getElementById("cv-pdf-status");

    try {
      if (!window.pdfjsLib) {
        throw new Error("PDF.js library unavailable");
      }

      pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

      const pdf = await pdfjsLib.getDocument(pdfUrl).promise;

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        status.textContent = "Rendering CV: " + pageNumber + " / " + pdf.numPages;

        const page = await pdf.getPage(pageNumber);
        const originalViewport = page.getViewport({ scale: 1 });
        const availableWidth = Math.max(240, pages.clientWidth - 28);
        const viewport = page.getViewport({
          scale: availableWidth / originalViewport.width,
        });
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        canvas.className = "cv-pdf-page";
        canvas.setAttribute("role", "img");
        canvas.setAttribute("aria-label", "CV page " + pageNumber);
        canvas.width = Math.ceil(viewport.width * pixelRatio);
        canvas.height = Math.ceil(viewport.height * pixelRatio);
        canvas.style.width = viewport.width + "px";
        canvas.style.height = viewport.height + "px";
        pages.appendChild(canvas);

        await page.render({
          canvasContext: context,
          viewport: viewport,
          transform: pixelRatio !== 1 ? [pixelRatio, 0, 0, pixelRatio, 0, 0] : undefined,
        }).promise;
      }

      status.hidden = true;
    } catch (error) {
      console.error("Unable to render CV with PDF.js:", error);
      status.textContent = "The interactive preview is unavailable. You can still view the PDF below or open it using the link.";
      pages.innerHTML = "";
      const iframe = document.createElement("iframe");
      iframe.src = pdfUrl + "#toolbar=1";
      iframe.title = "Junghyeok Lee CV PDF";
      iframe.loading = "lazy";
      pages.appendChild(iframe);
    }
  })();
</script>
