---
title: Deterministic routing for LLM agents
description: Why I put a structured-output classifier in front of every agent graph, and how confidence thresholds decide when to ask instead of guess.
pubDate: 2026-12-01
tags: [agents, langgraph]
draft: true
---

> **Draft outline.** Generated from the Solaa AI case study as a starting point. Replace the prompts below with your own words, then set `draft: false`.

## Why route at all

- What goes wrong when every request hits the full research graph? (cost, latency, over-engineering simple questions)
- The three paths: deep research, shallow web research, conversation.

## Structured outputs as a classifier

- Schema you used for the routing decision.
- Why a structured output rather than free-text tool choice.

## Confidence thresholds

- How you set τ. Did you calibrate it?
- What the clarifying question looks like in practice.

## What I'd do differently

- …
