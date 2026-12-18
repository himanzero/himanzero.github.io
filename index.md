---
layout: default
title: Home
---
<section class="cover-hero">
  <p class="eyebrow cover-kicker">
    <span>EDITION 2026</span>
    <span class="sep">·</span>
    <span>RISK · ARCHITECTURE · CRAFT</span>
  </p>
  <h1 class="cover-title">Himan Zero.</h1>
  <p class="cover-subtitle">Enterprise Risk Leader · AI-Native Builder</p>
  <p class="cover-lede">Essays on human judgment, learning in the age of AI agents, and directing local-first native tools without losing touch with the boundaries that keep them safe.</p>
  <div class="pill-row">
    <a class="pill-btn pill-solid" href="#writing">
      <span class="pill-dot" aria-hidden="true"></span>
      <span>Read Essays · {{ site.posts | size | prepend: '0' | slice: -2, 2 }}</span>
    </a>
    <a class="pill-btn pill-ghost" href="{{ '/projects/' | relative_url }}">
      <span class="pill-star" aria-hidden="true">✦</span>
      <span>Explore Open-Source Tools</span>
    </a>
  </div>
</section>

<section id="writing">
  <div class="section-head">
    <h2>NO. 01 · Writing</h2>
    <a class="section-more" href="{{ '/feed.xml' | relative_url }}">Atom RSS &rarr;</a>
  </div>

  <ol class="post-list">
    {% assign total_posts = site.posts | size %}
    {% for post in site.posts %}
    {% assign num = total_posts | minus: forloop.index0 %}
    {% assign words = post.content | number_of_words %}
    {% assign mins = words | divided_by: 210 %}
    {% if mins < 1 %}{% assign mins = 1 %}{% endif %}
    <li class="post-item">
      <a class="post-row" href="{{ post.url | relative_url }}">
        <span class="post-num">{% if num < 10 %}0{% endif %}{{ num }}</span>
        <div class="post-row-body">
          <span class="post-row-title">{{ post.title }}</span>
          <p class="post-row-excerpt">{{ post.excerpt | strip_html | normalize_whitespace | truncate: 148 }}</p>
          <span class="eyebrow">
            <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%b %-d, %Y" | upcase }}</time>
            <span class="sep">·</span>
            <span>{{ mins }} MIN READ</span>
          </span>
        </div>
        <span class="post-row-arrow" aria-hidden="true">&rarr;</span>
      </a>
    </li>
    {% endfor %}
  </ol>
</section>

<section id="tools">
  <div class="section-head">
    <h2>NO. 02 · Open-Source Tools</h2>
    <a class="section-more" href="{{ '/projects/' | relative_url }}">Full Showcase &rarr;</a>
  </div>

  <div class="project-grid">
    <article class="project-card">
      <div class="project-visual portrait-frame">
        <img class="img-day" src="{{ '/assets/img/sleepcontrol-day.jpg' | relative_url }}" alt="SleepControl macOS editorial interface in warm alabaster awake theme" loading="lazy">
        <img class="img-night" src="{{ '/assets/img/sleepcontrol-night.jpg' | relative_url }}" alt="SleepControl macOS editorial interface in obsidian velvet sleeping theme" loading="lazy">
      </div>
      <div class="project-body">
        <div class="project-top">
          <h3><a href="https://github.com/himanzero/macos-sleep-control">SleepControl</a></h3>
          <span class="eyebrow">v2.1.0 · MIT</span>
        </div>
        <p>Keep MacBooks awake with the lid closed via a scoped, <code>visudo</code>-verified rule restricted strictly to <code>/usr/bin/pmset</code>, one-click revoke, and zero telemetry.</p>
        <div class="tag-row">
          <span class="tag-pill">macOS 14+</span>
          <span class="tag-pill">SwiftUI</span>
          <span class="tag-pill">Zero Polling</span>
        </div>
      </div>
    </article>

    <article class="project-card">
      <div class="project-visual">
        <img class="img-day" src="{{ '/assets/img/droidshadow-day.jpg' | relative_url }}" alt="DroidShadow desktop interface in pearl light theme" loading="lazy">
        <img class="img-night" src="{{ '/assets/img/droidshadow-night.jpg' | relative_url }}" alt="DroidShadow desktop interface in twilight dark theme" loading="lazy">
      </div>
      <div class="project-body">
        <div class="project-top">
          <h3><a href="https://github.com/himanzero/DroidShadow">DroidShadow</a></h3>
          <span class="eyebrow">v0.2.0 · MIT</span>
        </div>
        <p>No-root, local encrypted Android-to-PC backups built around painless restore drills, in-memory BLAKE3 verification, and a Safe Sandbox test-restore mode.</p>
        <div class="tag-row">
          <span class="tag-pill">Go + Kotlin</span>
          <span class="tag-pill">AES-256-GCM</span>
          <span class="tag-pill">Local-First</span>
        </div>
      </div>
    </article>
  </div>
</section>
