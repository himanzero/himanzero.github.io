---
layout: default
title: Projects
permalink: /projects/
---
<section class="page-hero">
  <p class="eyebrow">NO. 02 · OPEN-SOURCE CRAFT</p>
  <h1 class="post-title">Local-First Native Tools.</h1>
  <p class="cover-lede">MIT-licensed utilities built around explicit privilege boundaries, fail-safe defaults, editorial visual craft, and real verification loops.</p>
</section>

<div class="project-grid single-col">
  <article class="project-card">
    <div class="project-visual portrait-frame" style="aspect-ratio: 16 / 9;">
      <img class="img-day" src="{{ '/assets/img/sleepcontrol-day.jpg' | relative_url }}" alt="SleepControl macOS awake editorial cover" loading="lazy">
      <img class="img-night" src="{{ '/assets/img/sleepcontrol-night.jpg' | relative_url }}" alt="SleepControl macOS sleeping editorial cover" loading="lazy">
    </div>
    <div class="project-body">
      <div class="project-top">
        <h2><a href="https://github.com/himanzero/macos-sleep-control">SleepControl</a></h2>
        <span class="eyebrow">v2.1.0 · macOS 14+ · MIT</span>
      </div>
      <p>A native macOS utility to keep MacBooks awake in clamshell mode without handing permanent root access to a background daemon. Pairs dual couture day/night covers with an expandable diagnostic console.</p>
      <div class="spec-grid">
        <div class="spec-cell">
          <p class="eyebrow">Privilege Boundary</p>
          <p>Scoped <code>visudo</code>-verified rule limited strictly to <code>/usr/bin/pmset</code> with one-click Revoke.</p>
        </div>
        <div class="spec-cell">
          <p class="eyebrow">Power Automation</p>
          <p>Event-driven IOKit AC/battery transitions with zero background CPU polling.</p>
        </div>
        <div class="spec-cell">
          <p class="eyebrow">Editorial Craft</p>
          <p>Dual Alabaster/Obsidian themes, haptic feedback, and 7 localized languages.</p>
        </div>
        <div class="spec-cell">
          <p class="eyebrow">Privacy</p>
          <p>100% local execution, zero telemetry, zero analytics, MIT open source.</p>
        </div>
      </div>
      <div class="card-actions">
        <a class="pill-btn pill-solid" href="https://github.com/himanzero/macos-sleep-control">
          <span class="pill-dot" aria-hidden="true"></span>
          <span>View Repository</span>
        </a>
        <a class="pill-btn pill-ghost" href="https://github.com/himanzero/macos-sleep-control/releases/latest">
          <span>Latest Release</span>
        </a>
      </div>
    </div>
  </article>

  <article class="project-card">
    <div class="project-visual" style="aspect-ratio: 16 / 10;">
      <img class="img-day" src="{{ '/assets/img/droidshadow-day.jpg' | relative_url }}" alt="DroidShadow desktop interface in pearl light theme" loading="lazy">
      <img class="img-night" src="{{ '/assets/img/droidshadow-night.jpg' | relative_url }}" alt="DroidShadow desktop interface in twilight dark theme" loading="lazy">
    </div>
    <div class="project-body">
      <div class="project-top">
        <h2><a href="https://github.com/himanzero/DroidShadow">DroidShadow</a></h2>
        <span class="eyebrow">v0.2.0 · Android + Desktop · MIT</span>
      </div>
      <p>A no-root, local encrypted Android-to-PC "Time Machine" built on one core premise: taking snapshots is the easy half of backups, and trust comes from painless recovery.</p>
      <div class="spec-grid">
        <div class="spec-cell">
          <p class="eyebrow">Verification First</p>
          <p>Built-in restore drills, in-memory BLAKE3 checksums, and a Safe Sandbox test-restore mode.</p>
        </div>
        <div class="spec-cell">
          <p class="eyebrow">Encryption &amp; Dedup</p>
          <p>FastCDC deduplication, Zstd compression, and AES-256-GCM encryption on your own hardware.</p>
        </div>
        <div class="spec-cell">
          <p class="eyebrow">Cross-Platform Stack</p>
          <p>Go core, Kotlin/Jetpack Compose Android companion, Swift macOS host, and React UI.</p>
        </div>
        <div class="spec-cell">
          <p class="eyebrow">Visual Craft</p>
          <p>10 curated palettes, 8 languages, zero cloud dependencies, zero backdoors.</p>
        </div>
      </div>
      <div class="card-actions">
        <a class="pill-btn pill-solid" href="https://github.com/himanzero/DroidShadow">
          <span class="pill-dot" aria-hidden="true"></span>
          <span>View Repository</span>
        </a>
        <a class="pill-btn pill-ghost" href="https://github.com/himanzero/DroidShadow/releases">
          <span>Releases</span>
        </a>
      </div>
    </div>
  </article>
</div>
