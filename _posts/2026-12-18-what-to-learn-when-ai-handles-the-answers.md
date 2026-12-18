---
layout: post
title: "What to Learn When AI Handles the Answers"
date: 2026-12-18 11:30:00 -0500
---
A [recent paper](https://arxiv.org/abs/2612.28743) looked at 224 introductory machine learning courses across German universities and asked a blunt question: now that AI agents can write the code and run the experiments, what should students still learn?

The authors summarized the shift in six words: understanding stays, producing shrinks, and judging grows. One of their practical rules stood out immediately: passing a course should depend on a discussion without the agent.

That question goes well beyond university classrooms. Anyone building or making decisions alongside AI tools right now runs straight into the same problem: if execution gets cheap, what is actually worth spending years learning?

## Where LLMs Actually Sit on Bloom's Taxonomy

Education theory already has a clean map for this. Bloom's taxonomy breaks learning into six layers: remember, understand, apply, analyze, evaluate, and create.

Traditional courses spent most of their time on the bottom three: memorizing formulas, following recipes, and writing boilerplate. Modern LLMs mostly offload remembering and guide routine application. They still cannot do the rest of the ladder for you, especially real understanding.

That missing second layer is where the illusion creeps in. Because an agent can jump straight to a working output, it is easy to mistake receiving an answer for understanding it. Yet everything at the top of the ladder (analyzing why something broke, evaluating a trade-off, creating a new approach) depends on actually holding a mental model in your own head. An oral check without the tool is a simple, honest test of whether that understanding ever formed.

## Studying Lineage Instead of a Fixed Black Box

If the goal shifts toward the upper layers, studying *how a field evolved* belongs right next to the math and fundamentals. Educational psychologist Jerome Bruner argued decades ago that the most transferable part of any subject is its underlying structure: the core principles, the constraints earlier practitioners hit, and how they broke past them.

Machine learning is a vivid example right now. Because LLMs dominate every headline, it is easy for newcomers to equate the whole field with prompting a chatbot, forgetting that LLMs are one special case of deep learning, which is itself only one branch of machine learning.

When you only learn the API of today's models, the current architecture looks like a fixed black box. When you study the lineage, the picture changes completely. You see why earlier sequence models struggled with parallelization and long-range context, and how the Transformer solved those specific constraints through self-attention. You also see the same pattern still playing out today as multimodal models move away from stitching together text transcripts and isolated still frames toward direct audio tokenization, joint video frame encoding, and on-demand reading.

Seeing the constraints that produced today's stack turns it from dogma into a set of engineering trade-offs. That is where real creativity starts: once you know *why* a design exists, you can spot where it still strains and ask whether a better form is possible. The same pattern holds across almost any discipline, from software architecture to enterprise risk management.

## The Comfort Trap and Minimum Friction

There is one catch that cognitive science keeps pointing out: reading history and high-level principles without touching real friction turns you into a spectator rather than a builder. You still need direct contact with failure modes to develop judgment. That is also why newer courses like [Stanford CS 312: Deep Learning Alchemy](https://deep-learning-alchemy.github.io/) emphasize hands-on experimental intuition and predicting how models behave, noting that math and textbook knowledge alone are not enough to invent the next generation of architectures.

I caught myself slipping into the opposite habit on my own side projects. On my first AI-assisted project, I insisted on Python because I knew enough to read the code and keep a rough mental model of what was happening. On my second and third projects, I let agents build native tools in Swift, Go, and Kotlin, languages I cannot read line by line.

Looking back, how comfortable it felt to hand over more control just to keep moving fast is genuinely unsettling. Learning a new language takes real time and slows down short-term progress, while letting an agent handle everything feels effortless. Once you get used to that comfort, going back to grind through fundamentals feels brutal.

When I work in a language I cannot read directly, the only guardrail that keeps me from handing over the wheel completely is refusing to outsource the boundaries. I still force myself to own the module layout, permission limits, and failure or restore tests, and I treat the implementation as an untrusted black box that has to prove itself rather than assuming a clean run means it is safe.

At the same time, keeping at least a few core domains where you still do the slow, unassisted work matters more than ever. Studying fundamentals, understanding the history of how current ideas were invented, and staying close to real failure modes are what keep you capable of judging today's tools and imagining whatever comes after them.
