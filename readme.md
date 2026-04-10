# Emberly Website

Static marketing website for Emberly, a B2B iGaming software infrastructure brand.

## Project Overview

This repository contains a multi-page static website built with:

- HTML
- CSS
- Vanilla JavaScript

The site includes a homepage, product detail pages, a contact page, and shared UI styling/scripts.

## File Structure

- `index.html` - Main landing page
- `payment-module.html` - Payment solution page
- `affiliate-platform.html` - Affiliate platform page
- `aml-anti-fraud.html` - AML and anti-fraud page
- `analytics.html` - Analytics page
- `contact.html` - Contact page
- `style.css` - Shared styling across all pages
- `legal-modals.js` - JavaScript for legal modals/interactions

## Run Locally

Because this is a static site, you can run it in either of these ways:

1. Open `index.html` directly in your browser.
2. Serve the folder with a local static server (recommended).

Example using Node.js:

```bash
npx serve .
```

Then open the local URL shown in your terminal.

## Development Notes

- Keep shared styles in `style.css` to avoid duplication.
- Keep page-specific content in each HTML file.
- Reuse common button, card, and section patterns for consistency.

## Git Quick Start

If this is your first commit for the repo:

```bash
git add .
git commit -m "Initial commit"
```

Check status any time with:

```bash
git status
```
