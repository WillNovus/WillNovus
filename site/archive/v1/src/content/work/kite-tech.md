---
title: Kite Financial
org: Kite Tech Ltd, UK
role: Data Engineer / R&D
period: Feb 2022 – Nov 2023
summary: KYC face verification, document OCR and customer analytics for a seed-stage web3 exchange focused on bringing grassroots Africans into digital finance.
kind: client
stack: [DeepFace, PyTesseract, Python, Pandas, Time series, RFM analysis]
highlights:
  - { value: '~33%', label: 'lower cosine-similarity loss on KYC face matching' }
  - { value: 'OCR', label: 'automated document validation in onboarding' }
links:
  live: https://kitefinancial.io
featured: true
order: 3
---

## Context

Kite was a seed-stage web3 startup building an exchange platform and companion products for escrow transactions, aimed at bringing grassroots Africans into the blockchain market. I worked alongside the founder and product manager on research and data engineering across the platform.

## Face verification for KYC

The previous verification path, built on the Google Cloud Vision API, underperformed on **grayscale images** and on landmarks across varied facial IDs. I led the iteration of **DeepFace**-based recognition models for the KYC flow, **reducing cosine-similarity losses by roughly 33%**.

## Document validation

Alongside face matching, I used **OCR (PyTesseract)** to validate identity documents during onboarding.

## Customer analytics

On the analytics side I ran exploratory analysis on time-series data and engineered features for **RFM analysis**, which fed customer segmentation, audience personas and **churn forecasting**.
