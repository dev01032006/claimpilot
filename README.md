# ClaimPilot

An AI-powered warranty claim analyser that extracts text from purchase invoices and warranty policy PDFs, evaluates coverage using Gemma 4, highlights missing evidence, and drafts a ready-to-send claim letter.

## Tech Stack
- **Frontend:** Angular, TypeScript
- **Backend:** Node.js, Express, `pdf2json`
- **Database:** MongoDB
- **AI:** Gemma 4 (`gemma-4-26b-a4b-it` with fallback to `gemma-4-31b-it`)

## Setup & Running Locally

### 1. Backend
```bash
cd backend
npm install
