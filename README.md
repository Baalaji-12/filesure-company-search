# FileSure Company Search

A responsive company-search interface built with React, TypeScript, Vite and Fuse.js. It uses the supplied 600-row fictional company dataset.

## Dataset

- `public/companies.csv` — original uploaded CSV, copied without changing its rows.
- `src/data/companies.json` — JSON representation used by the frontend.
- Fields: `company_number`, `name`, `old_name`, `state`, `incorporated`, `status`, `paid_up_capital_inr`.

The dataset contains 600 records, 10 states and 4 status values. `old_name` is blank for 510 records. Company registration numbers are unique. Current company names are not all unique, so the UI shows registration number, state, incorporation date and capital to help distinguish records.

## Requirements

Node.js 20.19+ or 22.12+ recommended.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build and test

```bash
npm test
npm run build
npm run preview
```

## Search approach

1. Normalize text to lowercase, remove punctuation, and collapse whitespace.
2. Put exact and substring matches for current names, previous names and company numbers first.
3. Use Fuse.js for typo-tolerant matching across current name, previous name, registration number and state.
4. Apply state and status filters to the combined results.
5. Limit the query length to 120 characters and render results in batches of 20.

Fuse.js threshold is set to `0.38`; this balances typo tolerance with avoiding overly broad matches. Adjust it after trying real dataset examples.

## Deployment

### Vercel
1. Push this folder to a public GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy. No environment variables are required.

### Netlify
1. Push the project to GitHub and import it in Netlify.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Deploy.

## GitHub

```bash
git init
git add .
git commit -m "Build FileSure company search"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/filesure-company-search.git
git push -u origin main
```

## Test coverage

`tests/search.test.ts` covers normalization, partial current-name lookup, previous-name lookup, registration-number lookup, combined filters, empty results and empty query behavior. Run with `npm test`.

Before submission, also manually test the deployed app on a phone and desktop using actual company names from `public/companies.csv`, including misspellings and records with duplicate current names.

## Important notes

- The company dataset is fictional and is not an official government register.
- The frontend is a static client-side demonstration; no backend or user accounts are needed.
- The app does not claim that every fuzzy result is a confirmed match. Users should compare the displayed company number and other identifiers.
