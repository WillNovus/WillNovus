---
title: Autolytica
org: Autolytica
role: Designer & engineer
summary: An anti-money-laundering intelligence platform where AI data agents screen transactions, score risk in real time and answer investigators' questions in plain English.
kind: lab
stack: [LangGraph, LangChain, NL2SQL, FastAPI, Next.js, SQLite, Semantic caching]
highlights:
  - { value: 'NL2SQL', label: 'self-correcting, multi-agent query generation' }
  - { value: 'Real-time', label: 'transaction screening and risk scoring' }
featured: true
order: 4
---

## The problem

AML teams spend their days screening transactions and writing queries to chase down suspicious patterns. Both jobs are repetitive, and the second one needs SQL skills that investigators often don't have.

## Data agents for screening

Autolytica is a unified AML intelligence platform built with **Python and LangGraph**. AI-powered data agents run **automated transaction screening** and **real-time risk scoring**.

## Ask the database in plain English

The investigation layer is an **NL2SQL engine built with LangChain**. A **self-correcting multi-agent workflow** drafts a query, checks it against the schema and results, and repairs it when it fails. **Semantic caching** answers repeat questions instantly.

## Architecture

A Next.js frontend, a FastAPI backend and SQLite storage, covering end-to-end data ingestion through to **automated, LLM-assisted reporting**.
