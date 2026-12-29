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

<div class="jl-site jl-home"><div class="jl-shell">
<aside class="jl-sidebar" aria-label="Profile"><div class="identity"><h1>Junghyeok Lee</h1><p>Ph.D. Student · SEOULTECH</p></div>
<button class="plate" aria-label="Show original profile photo" aria-pressed="false"><canvas width="960" height="1120" aria-hidden="true"></canvas><img class="jl-portrait" src="/assets/img/jhlee.jpg" fetchpriority="high" alt="Junghyeok Lee in a mountain valley"><span>View photo</span></button>
<div class="contact"><p>Electrical and Information Engineering</p><a href="mailto:{{ site.data.socials.email }}">{{ site.data.socials.email }}</a>
<nav><a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}">Scholar</a><a href="https://github.com/{{ site.data.socials.github_username }}">GitHub</a><a href="https://www.linkedin.com/in/{{ site.data.socials.linkedin_username | strip }}/">LinkedIn</a></nav><div class="tags"><span>Computer Architecture</span><span>Memory Systems</span><span>PIM</span><span>LLM Inference</span><span>HW/SW Co-Design</span></div><a class="cv jl-action" href="/cv/">Curriculum Vitae</a></div></aside>
<div class="jl-main">
<div id="Introduction"><div class="heading"><h2>About me</h2><canvas id="strip" width="480" height="72" aria-hidden="true"></canvas></div><p>I am a Ph.D. student in the Department of Electrical and Information Engineering at <a href="https://www.seoultech.ac.kr/">Seoul National University of Science and Technology</a> (SEOULTECH), Korea, where I am a member of Prof. <a href="https://idsl.seoultech.ac.kr/?p=people#Prof">Hyun Kim</a>’s <a href="https://idsl.seoultech.ac.kr/index.php">IDSL Lab</a>.</p><p>My research focuses on memory architectures that enable AI systems to realize the full potential of advances in models and algorithms. I study how memory bottlenecks limit the accuracy, performance, and energy efficiency of AI inference, and how hardware–software co-design can overcome these limitations.</p><p>My recent work explores lossless compression, quantization, and processing-in-memory (PIM) for efficient large language model (LLM) inference. My current research extends these efforts to heterogeneous memory hierarchies for server and on-device AI systems, with a particular focus on enabling accurate, responsive, and energy-efficient AI agents through workload-driven architectural design and simulation.</p>
<div class="journey" role="group" aria-label="Academic timeline" hidden>
  <div class="range"><button type="button" aria-pressed="true">2016–26</button><button type="button" aria-pressed="false">2023–26</button></div>
  <div class="track"><div class="scale"><canvas aria-hidden="true"></canvas></div></div>
  <div id="eventTip" role="tooltip" hidden><time></time><strong></strong><span></span></div>
</div>
<button id="expand" type="button" hidden>Expand all</button></div>
<details id="Education" class="fold"><summary><h2>Education</h2><small>Ph.D. · SEOULTECH</small></summary>
<div class="fold-body"><ul class="jl-timeline">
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
      </div>
</details>
<details id="Experience" class="fold"><summary><h2>Experience</h2><small>KETI · IDSL</small></summary>
<div class="fold-body"><ul class="jl-timeline">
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
      </div>
</details>
<details id="News" class="fold" open><summary><h2>Latest News</h2><small>{% assign newest = site.news | sort: "date" | last %}{{ newest.date | date: "%b %Y" }}</small></summary>
<div class="fold-body">{% include_relative _parts/news.liquid %}
<a class="jl-more" href="/news/">All news</a></div>
</details>
<details id="Research" class="fold"><summary><h2>Research &amp; Publications</h2><small>{{ site.data.cv.cv.sections.Publications | size }} papers</small></summary>
<div class="fold-body"><div id="Publications">
{% include_relative _parts/papers.liquid %}
<a class="jl-more" href="/publications/">All publications</a></div></div>
</details>
<details id="Awards" class="fold"><summary><h2>Awards</h2><small>IEEE CASS</small></summary>
<div class="fold-body"><ul class="jl-records">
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
      </div>
</details>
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

<script defer src="/assets/js/halftone.js"></script>
