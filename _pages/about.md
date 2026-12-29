---
layout: page
title: Home
permalink: /
nav: false
description: Junghyeok Lee — Ph.D. student researching memory-centric AI systems, computer architecture, and hardware–software co-design.
---

<style>
  body:has(.jl-home) .post-header {
    display: none;
  }

  /* Let the academic home use the browser width; keep dedicated CV and other pages unchanged. */
  body:has(.jl-home) .container[role="main"],
  body:has(.jl-home) #navbar .container {
    width: 100%;
    max-width: none;
    padding-inline: clamp(1rem, 3vw, 4rem);
  }

  body:has(.jl-home) .container[role="main"] {
    margin-top: 0.85rem !important;
  }

  body:has(.jl-home) footer.fixed-bottom {
    position: static;
  }

  .jl-home {
    --jl-ink: var(--global-text-color, #182b3a);
    --jl-muted: #526373;
    --jl-rule: var(--global-divider-color, #dbe3e8);
    --jl-accent: #245b79;
    --jl-soft: #f3f7fa;
    --jl-surface: var(--global-bg-color, #fff);
    color: var(--jl-ink);
    font-size: 0.94rem;
    line-height: 1.6;
    padding: 0.45rem 0 2rem;
  }

  html[data-theme="dark"] .jl-home,
  html.dark .jl-home,
  body.dark .jl-home {
    --jl-accent: #8fc9e6;
    --jl-muted: #b5c2cc;
    --jl-soft: #26323e;
  }

  .jl-home a {
    color: var(--jl-accent);
    text-underline-offset: 3px;
  }

  .jl-home a:focus-visible {
    outline: 2px solid var(--jl-accent);
    outline-offset: 4px;
    border-radius: 2px;
  }

  .jl-home h1,
  .jl-home h2,
  .jl-home h3,
  .jl-home p {
    margin-top: 0;
  }

  .jl-home h1,
  .jl-home h2,
  .jl-home h3 {
    color: var(--jl-ink);
  }

  .jl-home h1 {
    font-size: clamp(1.95rem, 2.8vw, 2.65rem);
    line-height: 1.12;
    font-weight: 700;
    letter-spacing: -0.045em;
    margin-bottom: 0.3rem;
  }

  .jl-home h2 {
    font-size: 1.4rem;
    line-height: 1.35;
    font-weight: 650;
    letter-spacing: -0.025em;
    margin-bottom: 0.65rem;
  }

  .jl-home h3 {
    font-size: 1rem;
    font-weight: 650;
    line-height: 1.4;
    margin-bottom: 0.35rem;
  }

  .jl-home p {
    margin-bottom: 0.9rem;
  }

  .jl-shell {
    display: grid;
    grid-template-columns: clamp(170px, 15vw, 220px) minmax(0, 1fr);
    gap: clamp(1.35rem, 3vw, 3.5rem);
    align-items: start;
  }

  .jl-sidebar {
    position: sticky;
    top: 5.5rem;
    max-height: calc(100vh - 8rem);
    overflow-y: auto;
    scrollbar-width: thin;
    min-width: 0;
    padding-right: 0.2rem;
  }

  .jl-portrait {
    display: block;
    width: 100%;
    max-width: 215px;
    height: auto;
    border: 1px solid var(--jl-rule);
    border-radius: 7px;
  }

  .jl-profile {
    margin-top: 0.55rem;
  }

  .jl-profile-meta {
    font-size: 0.88rem;
    color: var(--jl-muted);
    line-height: 1.5;
  }

  .jl-sidebar-heading {
    color: var(--jl-muted);
    font-size: 0.72rem;
    letter-spacing: 0.085em;
    font-weight: 700;
    text-transform: uppercase;
    margin: 1rem 0 0.3rem;
  }

  .jl-contact,
  .jl-interests,
  .jl-index,
  .jl-timeline,
  .jl-news,
  .jl-records {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .jl-contact li,
  .jl-interests li,
  .jl-index li {
    padding: 0.16rem 0;
    font-size: 0.86rem;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }

  .jl-contact-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 0.75rem;
  }

  .jl-contact-links a {
    white-space: nowrap;
  }

  .jl-index {
    border-top: 1px solid var(--jl-rule);
    padding-top: 0.45rem;
  }

  .jl-index a {
    display: inline-block;
    color: var(--jl-muted);
    text-decoration: none;
    transition: color 0.15s ease;
  }

  .jl-index a:hover,
  .jl-index a:focus-visible {
    color: var(--jl-accent);
    text-decoration: underline;
  }

  .jl-main {
    min-width: 0;
  }

  .jl-section {
    scroll-margin-top: 5.5rem;
    padding: 1.25rem 0;
    border-top: 1px solid var(--jl-rule);
  }

  .jl-section:first-child {
    border: 0;
    padding-top: 0;
  }

  .jl-subtitle {
    color: var(--jl-muted);
    font-size: 1.08rem;
    line-height: 1.5;
    margin-bottom: 0.65rem;
  }

  .jl-lead {
    font-size: 0.97rem;
    line-height: 1.6;
    margin-bottom: 0.5rem;
    max-width: 108ch;
  }

  .jl-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
    margin: 0.75rem 0 1rem;
  }

  .jl-action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.35rem 0.8rem;
    font-size: 0.85rem;
    font-weight: 600;
    border: 1px solid var(--jl-rule);
    border-radius: 5px;
    text-decoration: none;
  }

  .jl-action:hover {
    background: var(--jl-soft);
    border-color: var(--jl-accent);
    text-decoration: none;
  }

  .jl-timeline {
    margin-bottom: 0;
  }

  .jl-timeline:last-child {
    margin-bottom: 0;
  }

  .jl-timeline li,
  .jl-records li {
    display: grid;
    grid-template-columns: 125px minmax(0, 1fr);
    gap: 0.95rem;
    padding: 0.65rem 0;
    border-bottom: 1px solid var(--jl-rule);
  }

  .jl-timeline li:last-child,
  .jl-records li:last-child {
    border-bottom: 0;
  }

  .jl-date {
    color: var(--jl-muted);
    font-size: 0.78rem;
    font-variant-numeric: tabular-nums;
    padding-top: 0.16rem;
  }

  .jl-entry-title {
    font-weight: 650;
    font-size: 0.94rem;
    line-height: 1.45;
    margin-bottom: 0.12rem;
  }

  .jl-entry-detail,
  .jl-section-note {
    color: var(--jl-muted);
    font-size: 0.85rem;
    line-height: 1.5;
  }

  .jl-news li {
    display: grid;
    grid-template-columns: 86px minmax(0, 1fr);
    gap: 0.8rem;
    align-items: baseline;
    padding: 0.4rem 0;
  }

  .jl-news p {
    margin: 0;
    font-size: 0.91rem;
  }

  .jl-heading-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.25rem 0.8rem;
    margin-bottom: 0.35rem;
  }

  .jl-heading-row h2 {
    margin-bottom: 0.55rem;
  }

  .jl-more {
    font-size: 0.8rem;
    font-weight: 600;
    white-space: nowrap;
  }

  .jl-overview-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(0.9rem, 1.6vw, 1.65rem);
    align-items: start;
    padding-top: 0.8rem;
    border-top: 1px solid var(--jl-rule);
  }

  .jl-overview-grid > * {
    min-width: 0;
  }

  .jl-overview-grid h2,
  .jl-overview-grid h3 {
    font-size: 1.05rem;
    margin-bottom: 0.4rem;
  }

  .jl-overview-grid .jl-timeline li {
    display: block;
    padding: 0.45rem 0;
  }

  .jl-overview-grid .jl-date {
    display: block;
    margin-bottom: 0.12rem;
    padding: 0;
    line-height: 1.35;
  }

  .jl-overview-grid .jl-entry-title {
    font-size: 0.88rem;
  }

  .jl-overview-grid .jl-entry-detail {
    font-size: 0.81rem;
  }

  .jl-overview-news {
    scroll-margin-top: 5.5rem;
  }

  .jl-overview-news .jl-heading-row {
    gap: 0.15rem 0.35rem;
    margin-bottom: 0;
  }

  .jl-overview-news .jl-news li {
    grid-template-columns: 4.5rem minmax(0, 1fr);
    gap: 0.5rem;
    padding: 0.36rem 0;
    border-bottom: 1px solid var(--jl-rule);
  }

  .jl-overview-news .jl-news li:last-child {
    border-bottom: 0;
  }

  .jl-overview-news .jl-news p {
    font-size: 0.83rem;
    line-height: 1.5;
  }

  .jl-research-statement {
    margin: 0.55rem 0 0.9rem;
  }

  .jl-research-statement summary {
    color: var(--jl-accent);
    font-size: 0.88rem;
    font-weight: 600;
    cursor: pointer;
  }

  .jl-research-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.8rem;
    margin-top: 0.65rem;
  }

  .jl-research-card {
    border: 1px solid var(--jl-rule);
    border-radius: 5px;
    padding: 0.75rem 0.9rem;
  }

  .jl-research-card p {
    color: var(--jl-muted);
    font-size: 0.85rem;
    line-height: 1.5;
    margin: 0;
  }

  .jl-publication-section {
    scroll-margin-top: 5.5rem;
  }

  .jl-publication-section .jl-heading-row {
    margin-top: 0.85rem;
    margin-bottom: 0;
  }

  .jl-filters {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.4rem;
    margin: 0.65rem 0 0.2rem;
  }

  .jl-filters[hidden],
  .jl-home .publications [hidden] {
    display: none !important;
  }

  .jl-filter {
    appearance: none;
    border: 1px solid var(--jl-rule);
    background: var(--jl-surface);
    color: var(--jl-muted);
    border-radius: 5px;
    padding: 0.34rem 0.72rem;
    font: inherit;
    font-size: 0.84rem;
    font-weight: 600;
    cursor: pointer;
  }

  .jl-filter:hover,
  .jl-filter[aria-pressed="true"] {
    border-color: var(--jl-accent);
    background: var(--jl-soft);
    color: var(--jl-accent);
  }

  .jl-filter:focus-visible {
    outline: 2px solid var(--jl-accent);
    outline-offset: 3px;
  }

  .jl-filter-status {
    color: var(--jl-muted);
    font-size: 0.78rem;
    margin: 0 0 0.4rem;
  }

  .jl-home .publications {
    margin-top: 0.35rem;
  }

  .jl-home .publications h2.bibliography {
    font-size: 0.92rem;
    color: var(--jl-muted);
    margin: 0.55rem 0 0.4rem;
  }

  .jl-home .publications ol.bibliography {
    padding-left: 0;
  }

  .jl-home .publications ol.bibliography > li {
    list-style: none;
    border: 1px solid var(--jl-rule);
    border-radius: 7px;
    padding: clamp(0.85rem, 1.5vw, 1.4rem);
    margin: 0 0 0.7rem;
    background: var(--jl-surface);
  }

  /* Keep the original bibliography links and expandable citations, with the paper figure at right. */
  .jl-home .publications ol.bibliography .row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) clamp(140px, 18vw, 235px);
    gap: 0.75rem 1.3rem;
    align-items: start;
    margin: 0;
  }

  .jl-home .publications ol.bibliography .row > div {
    width: auto;
    max-width: none;
    min-width: 0;
    padding: 0;
    overflow-wrap: anywhere;
    grid-row: 1;
    grid-column: 1;
  }

  .jl-home .publications ol.bibliography .row > .abbr {
    grid-column: 2;
    grid-row: 1;
    margin-bottom: 0;
    text-align: center;
  }

  .jl-home .publications ol.bibliography .abbr abbr {
    width: auto !important;
    margin: 0 0 0.4rem;
    background-color: var(--jl-accent) !important;
  }

  html[data-theme="dark"] .jl-home .publications ol.bibliography .abbr abbr,
  html.dark .jl-home .publications ol.bibliography .abbr abbr,
  body.dark .jl-home .publications ol.bibliography .abbr abbr {
    background-color: #245b79 !important;
  }

  .jl-home .publications ol.bibliography .abbr figure {
    margin: 0;
  }

  .jl-home .publications ol.bibliography .preview {
    display: block;
    width: 100%;
    height: auto;
    max-height: 180px;
    object-fit: contain;
    background: #fff;
    padding: 0.12rem;
    border: 1px solid var(--jl-rule);
    box-shadow: none !important;
  }

  .jl-home .publications ol.bibliography li .title {
    font-size: 1.04rem;
    line-height: 1.45;
    margin-bottom: 0.25rem;
  }

  .jl-home .publications ol.bibliography li .title a {
    color: var(--jl-ink);
    text-decoration: none;
  }

  .jl-home .publications ol.bibliography li .title a:hover {
    color: var(--jl-accent);
    text-decoration: underline;
  }

  .jl-home .publications ol.bibliography .author,
  .jl-home .publications ol.bibliography .periodical {
    font-size: 0.86rem;
    line-height: 1.45;
  }

  .jl-home .publications ol.bibliography .periodical {
    color: var(--jl-muted);
    margin-top: 0.1rem;
  }

  .jl-paper-summary {
    margin: 0.55rem 0 0.5rem !important;
    max-width: 100ch;
    font-size: 0.88rem;
    line-height: 1.55;
  }

  .jl-home .publications ol.bibliography .links {
    display: flex;
    gap: 0.38rem;
    flex-wrap: wrap;
    margin-top: 0.4rem;
  }

  .jl-home .publications ol.bibliography .links a.btn {
    padding: 0.22rem 0.6rem;
    margin: 0;
    border: 1px solid var(--jl-rule);
    color: var(--jl-accent);
    font-size: 0.74rem;
    border-radius: 4px;
  }

  .jl-home .publications pre {
    max-width: 100%;
    overflow-x: auto;
  }

  @media (min-width: 1161px) {
    .jl-index {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0 0.5rem;
    }
  }

  @media (max-width: 1160px) {
    .jl-overview-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .jl-overview-news {
      grid-column: 1 / -1;
    }

    .jl-overview-news .jl-news {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0 1rem;
    }
  }

  @media (max-width: 820px) {
    .jl-shell {
      grid-template-columns: minmax(0, 158px) minmax(0, 1fr);
      gap: 1.2rem;
    }

    .jl-overview-news .jl-news,
    .jl-research-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 760px) {
    .jl-home {
      padding-top: 0.5rem;
    }

    .jl-shell {
      display: block;
    }

    .jl-sidebar {
      position: static;
      max-height: none;
      overflow: visible;
      padding-right: 0;
      display: grid;
      grid-template-columns: 106px minmax(0, 1fr);
      gap: 0 1rem;
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--jl-rule);
    }

    .jl-portrait {
      grid-column: 1;
      grid-row: 1;
    }

    .jl-profile {
      grid-column: 2;
      grid-row: 1;
      margin-top: 0;
    }

    .jl-profile .jl-sidebar-heading {
      margin-top: 0.7rem;
    }

    .jl-sidebar-interests {
      display: none;
    }

    .jl-sidebar-nav {
      grid-column: 1 / -1;
      margin-top: 0.6rem;
    }

    .jl-index {
      display: flex;
      flex-wrap: wrap;
      gap: 0.2rem 0.9rem;
      border-top: 0;
      padding-top: 0;
    }

    .jl-research-grid {
      grid-template-columns: 1fr;
    }

    .jl-overview-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.85rem;
    }

    .jl-home .publications ol.bibliography .row {
      grid-template-columns: minmax(0, 1fr) minmax(125px, 30%);
      gap: 0.65rem;
    }

    .jl-timeline li,
    .jl-records li {
      grid-template-columns: 1fr;
      gap: 0.1rem;
    }

    .jl-section {
      scroll-margin-top: 5rem;
    }
  }

  @media (max-width: 520px) {
    .jl-overview-grid {
      grid-template-columns: 1fr;
    }

    .jl-home .publications ol.bibliography .row {
      grid-template-columns: minmax(0, 1fr);
    }

    .jl-home .publications ol.bibliography .row > .abbr {
      grid-row: 2;
      grid-column: 1;
      width: min(100%, 235px);
      justify-self: start;
      text-align: left;
    }

    .jl-home .publications ol.bibliography .preview {
      max-height: 145px;
    }
  }

  @media print {
    .jl-sidebar {
      position: static;
      max-height: none;
      overflow: visible;
    }

    .jl-sidebar-nav,
    .jl-actions {
      display: none;
    }
  }
</style>

{% assign cv = site.data.cv.cv %}
{% assign cv_sections = cv.sections %}
{% assign service = cv_sections["Academic Service"] %}

<div class="jl-home">
  <div class="jl-shell">
    <aside class="jl-sidebar" aria-label="Profile and section navigation">
      <img class="jl-portrait" src="{{ '/assets/img/jhlee.jpg' | relative_url }}" alt="Portrait of Junghyeok Lee" fetchpriority="high">
      <div class="jl-profile">
        <div class="jl-profile-meta">Ph.D. Student<br>Electrical and Information Engineering<br>SEOULTECH · Seoul, Korea</div>
        <div class="jl-sidebar-heading">Contact</div>
        <ul class="jl-contact">
          <li><a href="mailto:{{ site.data.socials.email }}">{{ site.data.socials.email }}</a></li>
          <li class="jl-contact-links">
            <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}">Google Scholar</a>
            <a href="https://github.com/{{ site.data.socials.github_username }}">GitHub</a>
            <a href="https://www.linkedin.com/in/{{ site.data.socials.linkedin_username | strip }}/">LinkedIn</a>
          </li>
        </ul>
      </div>
      <nav class="jl-sidebar-nav" aria-label="On this page">
        <div class="jl-sidebar-heading">On this page</div>
        <ul class="jl-index">
          <li><a href="#Introduction">Introduction</a></li>
          <li><a href="#News">Latest News</a></li>
          <li><a href="#Research">Research</a></li>
          <li><a href="#Publications">Publications</a></li>
          <li><a href="#Projects">Projects</a></li>
          <li><a href="#Awards">Awards &amp; Funding</a></li>
          {% if service and service.size > 0 %}
          <li><a href="#Service">Academic Service</a></li>
          {% endif %}
        </ul>
      </nav>
      <div class="jl-sidebar-interests">
        <div class="jl-sidebar-heading">Research Interests</div>
        <ul class="jl-interests">
          <li>Computer Architecture</li>
          <li>Memory Systems &amp; PIM</li>
          <li>LLM Inference &amp; Serving</li>
          <li>Hardware–Software Co-Design</li>
        </ul>
      </div>
    </aside>

    <div class="jl-main">
      <section id="Introduction" class="jl-section" aria-labelledby="jl-intro-heading">
        <h1 id="jl-intro-heading">Junghyeok Lee</h1>
        <p class="jl-subtitle">Ph.D. Student · Computer Architecture &amp; AI Systems</p>
        <p class="jl-lead">
          I am a Ph.D. student at
          <a href="https://www.seoultech.ac.kr/">Seoul National University of Science and Technology (SEOULTECH)</a>,
          advised by Prof. <a href="https://idsl.seoultech.ac.kr/?p=people#Prof">Hyun Kim</a> in the
          <a href="https://idsl.seoultech.ac.kr/index.php">Intelligent Digital System Design Lab (IDSL)</a>.
          I design <strong>memory-centric AI systems</strong>, combining computer architecture and hardware–software co-design
          to make LLM and AI-agent inference faster and more energy-efficient, from servers to on-device systems.
        </p>
        <div class="jl-actions">
          <a class="jl-action" href="{{ '/cv/' | relative_url }}">Curriculum Vitae</a>
          <a class="jl-action" href="{{ site.data.socials.cv_pdf | relative_url }}">CV PDF</a>
        </div>

        <div class="jl-overview-grid">
          <div>
            <h3>Education</h3>
            <ul class="jl-timeline">
              {% for entry in cv_sections.Education %}
              <li>
                <div class="jl-date">{{ entry.date }}</div>
                <div>
                  <div class="jl-entry-title">{{ entry.studyType }}, {{ entry.area }}</div>
                  <div class="jl-entry-detail">{{ entry.institution }}</div>
                  {% if entry.summary %}<div class="jl-entry-detail">{{ entry.summary }}</div>{% endif %}
                </div>
              </li>
              {% endfor %}
            </ul>
          </div>
          <div>
            <h3>Experience</h3>
            <ul class="jl-timeline">
              {% for entry in cv_sections.Experience %}
              <li>
                <div class="jl-date">{{ entry.date }}</div>
                <div>
                  <div class="jl-entry-title">{{ entry.position }}</div>
                  <div class="jl-entry-detail">{{ entry.company }}</div>
                  {% if entry.summary %}<div class="jl-entry-detail">{{ entry.summary }}</div>{% endif %}
                </div>
              </li>
              {% endfor %}
            </ul>
          </div>

          <section id="News" class="jl-overview-news" aria-labelledby="jl-news-heading">
            <div class="jl-heading-row">
              <h2 id="jl-news-heading">Latest News</h2>
              <a class="jl-more" href="{{ '/news/' | relative_url }}">All news</a>
            </div>
            {% assign recent_news = site.news | sort: "date" | reverse %}
            <ul class="jl-news">
              {% for item in recent_news limit:5 %}
              <li>
                <time class="jl-date" datetime="{{ item.date | date: '%Y-%m-%d' }}">{{ item.date | date: "%b %Y" }}</time>
                <div>
                  {% if item.inline %}
                  {{ item.content | replace: ':smile:', '' | replace: ':sparkles:', '' | replace: ':mortar_board:', '' | replace: '💼', '' | markdownify }}
                  {% else %}
                  <a href="{{ item.url | relative_url }}">{{ item.title }}</a>
                  {% endif %}
                </div>
              </li>
              {% endfor %}
            </ul>
          </section>
        </div>
      </section>

      <section id="Research" class="jl-section" aria-labelledby="jl-research-heading">
        <h2 id="jl-research-heading">Research</h2>
        <p class="jl-lead">Memory architectures, efficient model representations, and system-level evaluation for AI inference.</p>
        <details class="jl-research-statement">
          <summary>Research directions</summary>
          <div class="jl-research-grid">
            <article class="jl-research-card">
              <h3>Memory-Centric AI Architecture</h3>
              <p>Processing-in-memory, memory-system architecture, AI accelerators, and workload-driven design-space exploration.</p>
            </article>
            <article class="jl-research-card">
              <h3>Hardware-Aware Model Optimization</h3>
              <p>Lossless compression, quantization, and hardware–software co-design for efficient LLM inference.</p>
            </article>
            <article class="jl-research-card">
              <h3>Heterogeneous Inference &amp; Serving</h3>
              <p>Heterogeneous memory hierarchies, GPU–PIM systems, and resource-efficient inference for server and on-device AI workloads, including AI agents.</p>
            </article>
          </div>
        </details>

        <section id="Publications" class="jl-publication-section" aria-labelledby="jl-publications-heading">
          <div class="jl-heading-row">
            <h2 id="jl-publications-heading">Publications</h2>
            <a class="jl-more" href="{{ '/publications/' | relative_url }}">All publications</a>
          </div>
          <p class="jl-section-note">* Equal contribution.</p>
          <div class="jl-filters" role="group" aria-label="Filter publications by research topic" hidden>
            <button type="button" class="jl-filter" data-topic="all" aria-pressed="true" aria-controls="jl-publication-list">All</button>
            <button type="button" class="jl-filter" data-topic="memory" aria-pressed="false" aria-controls="jl-publication-list">Memory Systems &amp; PIM</button>
            <button type="button" class="jl-filter" data-topic="compression" aria-pressed="false" aria-controls="jl-publication-list">LLM Compression</button>
            <button type="button" class="jl-filter" data-topic="simulation" aria-pressed="false" aria-controls="jl-publication-list">Architecture &amp; Simulation</button>
          </div>
          <p class="jl-filter-status" role="status" hidden></p>
          <div id="jl-publication-list" class="publications">
            {% bibliography %}
          </div>
        </section>
      </section>

      <section id="Projects" class="jl-section" aria-labelledby="jl-projects-heading">
        <h2 id="jl-projects-heading">Research Projects</h2>
        <ul class="jl-records">
          {% assign projects = cv_sections.Projects | reverse %}
          {% for entry in projects %}
          <li>
            <div class="jl-date">{{ entry.date }}</div>
            <div>
              <div class="jl-entry-title">{{ entry.position }}</div>
              <div class="jl-entry-detail">{{ entry.company }}</div>
            </div>
          </li>
          {% endfor %}
        </ul>
      </section>

      <section id="Awards" class="jl-section" aria-labelledby="jl-awards-heading">
        <h2 id="jl-awards-heading">Awards &amp; Funding</h2>
        <h3>Awards</h3>
        <ul class="jl-records">
          {% for entry in cv_sections.Awards %}
          <li>
            <div class="jl-date">{{ entry.date }}</div>
            <div>
              <div class="jl-entry-title">{{ entry.position }}</div>
              <div class="jl-entry-detail">{{ entry.company }}</div>
              {% if entry.summary %}<div class="jl-entry-detail">{{ entry.summary }}</div>{% endif %}
            </div>
          </li>
          {% endfor %}
        </ul>
        <h3 style="margin-top: 1.2rem;">Scholarships &amp; Research Support</h3>
        <ul class="jl-records">
          {% for entry in cv_sections["Scholarships and Supports"] %}
          <li>
            <div class="jl-date">{{ entry.date }}</div>
            <div>
              <div class="jl-entry-title">{{ entry.position }}</div>
              <div class="jl-entry-detail">{{ entry.company }}</div>
            </div>
          </li>
          {% endfor %}
        </ul>
      </section>

      {% if service and service.size > 0 %}
      <section id="Service" class="jl-section" aria-labelledby="jl-service-heading">
        <h2 id="jl-service-heading">Academic Service</h2>
        <ul class="jl-records">
          {% for entry in service %}
          <li>
            <div class="jl-date">{{ entry.date }}</div>
            <div>
              <div class="jl-entry-title">{{ entry.position }}</div>
              <div class="jl-entry-detail">{{ entry.company }}</div>
              {% if entry.summary %}<div class="jl-entry-detail">{{ entry.summary }}</div>{% endif %}
            </div>
          </li>
          {% endfor %}
        </ul>
      </section>
      {% endif %}
    </div>

  </div>
</div>

<script>
  (() => {
    const section = document.getElementById("Publications");
    if (!section) return;
    const topicData = {
      lee2025prime: {
        topics: ["memory", "compression"],
        summary: "PIM-aware compression for memory-bound embedding layers in small LLMs, jointly considering model representation and processing-in-memory hardware."
      },
      lee2025xnc: {
        topics: ["compression"],
        summary: "A lossless XOR- and NOT-based compression approach for unquantized LLM embedding layers, targeting memory footprint without quantizing embedding values."
      },
      hwang2025survey: {
        topics: ["memory", "simulation"],
        summary: "A survey of CPU and memory simulators for computer architecture, covering compiler integration and simulation approaches for emerging technologies."
      }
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
    function show(topic) {
      let count = 0;
      cards.forEach((card) => {
        card.hidden = topic !== "all" && !(card.dataset.topics || "").split(" ").includes(topic);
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
      if (target && target.closest("li[hidden]")) show("all");
    });
    filters.hidden = false;
    status.hidden = false;
    show("all");
  })();
</script>
