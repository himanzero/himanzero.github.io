---
layout: default
title: Home
---
<section class="intro">
  <p>Enterprise risk management leader and AI-native builder.</p>
  <p class="intro-sub">I write about judgment, risk boundaries, and directing AI agents without losing touch with what you ship, and I build local-first MIT open-source utilities for macOS and Android.</p>
</section>

<h2 class="section-label">Writing</h2>
<ul class="post-list">
  {% for post in site.posts %}
  <li>
    <a class="post-list-title" href="{{ post.url | relative_url }}">{{ post.title }}</a>
    <span class="post-list-date"><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%B %-d, %Y" }}</time></span>
  </li>
  {% endfor %}
</ul>

<h2 class="section-label">Open-Source Tools</h2>
<div class="project-grid">
  <div class="project-card">
    <h3><a href="https://github.com/himanzero/macos-sleep-control">SleepControl</a></h3>
    <p class="project-meta">macOS 14+ · Swift / SwiftUI / IOKit · MIT</p>
    <p>Keep MacBooks awake with the lid closed using a scoped, visudo-verified privilege boundary limited strictly to <code>/usr/bin/pmset</code> with one-click revoke and zero telemetry.</p>
  </div>
  <div class="project-card">
    <h3><a href="https://github.com/himanzero/DroidShadow">DroidShadow</a></h3>
    <p class="project-meta">Android + Desktop · Go / Kotlin / Swift / React · MIT</p>
    <p>No-root, local encrypted Android-to-PC backups built around painless restore drills, in-memory checksum verification, and a Safe Sandbox test-restore mode.</p>
  </div>
</div>
