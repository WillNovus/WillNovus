---
title: Trybe
org: Trybe
role: Founder & AI Engineer
summary: An AI-led social platform that gets to know people through a stateful conversational intake, then recommends on personality rather than keywords.
kind: product
stack: [LangGraph, FastAPI, DeepSeek, Gemini embeddings, Qdrant, Neo4j, PostgreSQL]
highlights:
  - { value: 'ANN', label: 'low-latency search over personality embeddings' }
  - { value: 'Graph', label: 'IDF-weighted Jaccard proximity clustering in Neo4j' }
  - { value: 'Live', label: 'in production at trybe.wiki' }
links:
  live: https://trybe.wiki
featured: true
order: 2
---

## The idea

Most social products match people on what they click. Trybe starts with who they are. An AI-led intake gets to know each person, and every recommendation is built on that understanding.

## The Gatekeeper agent

The front door is a **DeepSeek-powered Gatekeeper Agent** that runs therapeutic-style intake assessments. It is built as a **stateful, multi-turn LangGraph workflow** served through FastAPI. Session state is persisted **deterministically in PostgreSQL**, so a conversation can pause, resume or recover without losing its place.

## The recommendation engine

Intake output becomes **high-dimensional personality embeddings** generated with Gemini (`text-embedding-004`). Two complementary systems turn those into recommendations:

- **Qdrant** provides low-latency approximate nearest-neighbour search over the embeddings: who is this person *like*?
- **Neo4j** clusters a proximity graph using **IDF-weighted Jaccard similarity** over shared traits, so a rare trait two people share counts for more than a common one.

The vector index captures overall similarity. The graph captures the specific overlaps that make a connection meaningful.

## Stack

Python, FastAPI and LangGraph for orchestration. PostgreSQL for session persistence, Qdrant for vectors and Neo4j for the relationship graph.
