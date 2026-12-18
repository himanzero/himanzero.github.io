---
layout: default
title: Projects
permalink: /projects/
---
<h1 class="post-title" style="margin-bottom: 1.5rem;">Projects</h1>

<p>Everything here is MIT-licensed, local-first, and built around explicit privilege boundaries, fail-safe defaults, and real verification loops.</p>

<div class="project-grid">
  <div class="project-card">
    <h2><a href="https://github.com/himanzero/macos-sleep-control">SleepControl</a></h2>
    <p class="project-meta">v2.1.0 · macOS 14+ · Swift / SwiftUI / AppKit / IOKit · MIT</p>
    <p>A native macOS utility to keep MacBooks awake in clamshell mode without handing permanent root access to a background daemon.</p>
    <p>Uses a scoped, <code>visudo</code>-verified rule restricted to <code>/usr/bin/pmset</code>, one-click privilege revoke, fail-safe AC/battery automation, 7 languages, and zero telemetry.</p>
  </div>

  <div class="project-card">
    <h2><a href="https://github.com/himanzero/DroidShadow">DroidShadow</a></h2>
    <p class="project-meta">v0.2.0 · Android + macOS/Desktop · Go / Kotlin / Jetpack Compose / Swift / React · MIT</p>
    <p>A no-root, local encrypted Android-to-PC "Time Machine" with zero cloud dependencies.</p>
    <p>Taking snapshots is the easy half of backups; trust comes from recovery. DroidShadow pairs FastCDC/BLAKE3 encrypted backups with built-in restore drills, in-memory verification, a Safe Sandbox test-restore mode, 10 palettes, and 8 languages.</p>
  </div>
</div>
