---
layout: page
title: Home
permalink: /
nav: false
description: Junghyeok Lee — Ph.D. student researching memory-centric AI systems, computer architecture, and hardware–software co-design.
---

<link rel="stylesheet" href="{{ '/assets/css/academic.css' | relative_url }}">

{% assign cv = site.data.cv.cv %}
{% assign cv_sections = cv.sections %}
{% assign service = cv_sections["Academic Service"] %}

<div class="jl-home jl-site">
  <div class="jl-shell">
    <aside class="jl-sidebar" aria-label="Profile">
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
        </div>
      </section>

      <section class="jl-section" id="Education">
        <h2>Education</h2>
        <ul class="jl-timeline">
          {% for entry in cv_sections.Education %}
          <li>
            <div class="jl-date">{{ entry.date }}</div>
            <div>
              <div class="jl-entry-title">{{ entry.studyType }}, {{ entry.area }}</div>
              <div class="jl-entry-detail">{{ entry.institution }}</div>
            </div>
          </li>
          {% endfor %}
        </ul>
      </section>

      <section class="jl-section" id="Experience">
        <h2>Experience</h2>
        <ul class="jl-timeline">
          {% for entry in cv_sections.Experience %}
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

      <section id="News" class="jl-section" aria-labelledby="jl-news-heading">
        <div class="jl-heading-row">
          <h2 id="jl-news-heading">Latest News</h2>
          <a class="jl-more" href="{{ '/news/' | relative_url }}">All news</a>
        </div>
        {% include_relative _parts/news.liquid %}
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
          {% include_relative _parts/papers.liquid %}
        </section>
      </section>

      <section id="Awards" class="jl-section" aria-labelledby="jl-awards-heading">
        <h2 id="jl-awards-heading">Awards</h2>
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
