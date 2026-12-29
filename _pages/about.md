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

  .jl-home {
    --jl-ink: var(--global-text-color, #182b3a);
    --jl-muted: #526373;
    --jl-rule: var(--global-divider-color, #dbe3e8);
    --jl-accent: #245b79;
    --jl-soft: #f3f7fa;
    --jl-surface: var(--global-bg-color, #fff);
    color: var(--jl-ink);
    font-size: 0.98rem;
    line-height: 1.65;
    padding: 1.25rem 0 2.5rem;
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
    font-size: clamp(2.2rem, 5vw, 3.15rem);
    line-height: 1.12;
    font-weight: 700;
    letter-spacing: -0.045em;
    margin-bottom: 0.5rem;
  }

  .jl-home h2 {
    font-size: 1.52rem;
    line-height: 1.35;
    font-weight: 650;
    letter-spacing: -0.025em;
    margin-bottom: 1rem;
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
    grid-template-columns: minmax(0, 215px) minmax(0, 1fr);
    gap: 2.6rem;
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

  .jl-profile-name {
    font-size: 1.32rem;
    line-height: 1.3;
    font-weight: 700;
    letter-spacing: -0.025em;
    margin: 1rem 0 0.2rem;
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
    margin: 1.35rem 0 0.45rem;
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
    padding-top: 0.7rem;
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
    padding: 1.7rem 0;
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
    margin-bottom: 1.15rem;
  }

  .jl-lead {
    font-size: 1.02rem;
    line-height: 1.75;
  }

  .jl-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
    margin: 1.15rem 0 1.5rem;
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
    margin-bottom: 1.25rem;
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

  .jl-research-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.8rem;
    margin-top: 1.1rem;
  }

  .jl-research-card {
    border: 1px solid var(--jl-rule);
    border-left: 3px solid var(--jl-accent);
    border-radius: 5px;
    padding: 0.9rem 1rem;
  }

  .jl-research-card p {
    color: var(--jl-muted);
    font-size: 0.86rem;
    line-height: 1.55;
    margin: 0;
  }

  .jl-research-card:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }

  .jl-home .publications {
    margin-top: 1.1rem;
  }

  .jl-home .publications h2.bibliography {
    font-size: 1rem;
    color: var(--jl-muted);
    margin: 0.7rem 0;
  }

  .jl-home .publications ol.bibliography {
    padding-left: 0;
  }

  .jl-home .publications ol.bibliography > li {
    list-style: none;
  }

  /* The theme's legacy .row uses negative gutters; keep bibliography cards inside the new grid. */
  .jl-home .publications ol.bibliography .row {
    display: grid;
    grid-template-columns: minmax(0, 94px) minmax(0, 1fr);
    gap: 0.9rem;
    align-items: start;
    margin: 0;
  }

  .jl-home .publications ol.bibliography .row > div {
    width: auto;
    max-width: none;
    min-width: 0;
    padding: 0;
    overflow-wrap: anywhere;
  }

  .jl-home .publications pre {
    max-width: 100%;
    overflow-x: auto;
  }

  @media (max-width: 820px) {
    .jl-shell {
      grid-template-columns: minmax(0, 180px) minmax(0, 1fr);
      gap: 1.5rem;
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
    }

    .jl-profile-name {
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

    .jl-home .publications ol.bibliography .row {
      grid-template-columns: minmax(0, 72px) minmax(0, 1fr);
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
        <div class="jl-profile-name">Junghyeok Lee</div>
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
          I am a Ph.D. student in the Department of Electrical and Information Engineering at
          <a href="https://www.seoultech.ac.kr/">Seoul National University of Science and Technology (SEOULTECH)</a>,
          advised by Prof. <a href="https://idsl.seoultech.ac.kr/?p=people#Prof">Hyun Kim</a> in the
          <a href="https://idsl.seoultech.ac.kr/index.php">Intelligent Digital System Design Lab (IDSL)</a>.
        </p>
        <p>
          My research focuses on <strong>memory-centric AI systems</strong>: understanding how memory
          bottlenecks limit AI inference, and designing hardware–software co-optimizations that
          improve performance and energy efficiency while preserving model accuracy.
          I am particularly interested in memory architectures for large language models and AI agents,
          across both server and on-device systems.
        </p>
        <div class="jl-actions">
          <a class="jl-action" href="{{ '/cv/' | relative_url }}">Curriculum Vitae</a>
          <a class="jl-action" href="{{ site.data.socials.cv_pdf | relative_url }}">CV PDF</a>
          <a class="jl-action" href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}">Google Scholar</a>
        </div>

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
      </section>

      <section id="News" class="jl-section" aria-labelledby="jl-news-heading">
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

      <section id="Research" class="jl-section" aria-labelledby="jl-research-heading">
        <h2 id="jl-research-heading">Research</h2>
        <p>
          I investigate the interplay between AI workloads, memory-system behavior, and architecture design.
          My work connects algorithm-level optimization with hardware design and system-level evaluation.
        </p>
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
      </section>

      <section id="Publications" class="jl-section" aria-labelledby="jl-publications-heading">
        <div class="jl-heading-row">
          <h2 id="jl-publications-heading">Publications</h2>
          <a class="jl-more" href="{{ '/publications/' | relative_url }}">All publications</a>
        </div>
        <p class="jl-section-note">Peer-reviewed research in computer architecture, memory systems, and efficient AI inference. * Equal contribution.</p>
        <div class="publications">
          {% bibliography %}
        </div>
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
