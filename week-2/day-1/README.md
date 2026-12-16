# Interview Status Tracking API

## Project Overview

The Interview Status Tracking API is a REST API developed using JavaScript, Node.js, and Express.js. It helps manage job applicants and track their interview pipeline stages.

## Technologies Used

- JavaScript (ES6)
- Node.js
- Express.js
- REST API
- Git and GitHub

## Installation

1. Install Node.js.
2. Open the project folder in the terminal.
3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
npm start
```

The server runs at:

`http://localhost:3000`

## Interview Pipeline Stages

- Screening
- Technical Round 1
- Technical Round 2
- HR Round
- Offered
- Rejected

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/applicants` | View all applicants |
| GET | `/applicants/:id` | View one applicant |
| POST | `/applicants` | Add a new applicant |
| PUT | `/applicants/:id/stage` | Update interview stage |
| GET | `/dashboard` | View applicant counts by stage |

## Features

- Add new applicants.
- View applicant details.
- Update interview pipeline stages.
- Validate applicant names and stages.
- Display dashboard counts for each stage.

## JavaScript Concepts Practised

- `var`, `let`, and `const`
- Data types
- Functions and parameters
- Arrow functions
- Template literals
- Scope

## Testing

The API endpoints were tested locally using HTTP requests. Applicant creation, applicant listing, stage updates, and dashboard counts were verified.

## Note

This version uses in-memory sample data. Applicant records reset when the server restarts. This project follows the Node.js and Express.js tutorial implementation.