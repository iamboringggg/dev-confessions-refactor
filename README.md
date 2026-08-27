# Dev Confessions

A simple Node.js and Express API for anonymously posting and retrieving developer confessions.

## Refactoring Project

This repository contains the refactored version of the Dev Confessions application for Kalvium Challenge #6: Codebase Refactoring with AI Agents.

The original application contained routing, business logic, validation, data handling and server configuration inside a single `app.js` file.

The application has been reorganized to improve maintainability while preserving its existing API behavior.

## Refactoring Changes

The project includes:

- Meaningful variable names
- Single-responsibility functions
- MVC folder structure
- Environment variables
- Centralized category configuration
- Inline comments
- Refactoring documentation

## Project Structure

```text
dev-confessions-refactor/
│
├── routes/
│   └── confessionRoutes.js
│
├── controllers/
│   └── confessionController.js
│
├── services/
│   └── confessionService.js
│
├── app.js
├── AUDIT.md
├── CHANGES.md
├── .env.example
├── .gitignore
├── package.json
└── package-lock.json