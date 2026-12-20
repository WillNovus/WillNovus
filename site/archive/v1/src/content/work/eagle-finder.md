---
title: Eagle-Finder
org: Eagle-Finder
role: Designer & engineer
summary: A production-oriented facial recognition microservice for identity verification and multi-face recognition in a single request.
kind: lab
stack: [FastAPI, InsightFace, ArcFace, RetinaFace, FAISS, MongoDB]
highlights:
  - { value: 'Multi-face', label: 'recognition of several faces in one request' }
  - { value: 'FAISS', label: 'vector search over face embeddings' }
order: 5
---

## What it does

Eagle-Finder is a **facial recognition microservice** for two jobs: verifying that a face matches a known identity, and recognising **multiple faces in a single request**.

## Pipeline

1. **Detect** faces with RetinaFace.
2. **Embed** each face with ArcFace (via InsightFace).
3. **Search** for nearest identities in a **FAISS** vector index.
4. **Persist** identities and metadata in **MongoDB**.

Everything sits behind a **FastAPI** service, so it can drop into an onboarding or access-control flow as one more API call.

## Lineage

This builds on my KYC work at [Kite](/work/kite-tech), moving from DeepFace to InsightFace's ArcFace + RetinaFace stack and from per-request comparison to indexed vector search.
