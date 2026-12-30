# Parc Fermé

A MotoGP companion web app made by a fan, for fans — built from scratch as a fullstack learning project aligned with the [Full Stack Open](https://fullstackopen.com/) curriculum.

## v1 Scope

A local-first, read-only championship standings app covering:

- **Seasons:** 2024–2026
- **Categories:** MotoGP, Moto2, Moto3
- **Series:** Riders, Constructors, Teams
- **Columns:** Position, name, points
- **Data updates:** One-command sync script combining static snapshots (2024–2025) with a live unofficial MotoGP feed (2026)

### Out of Scope for v1

- Extra standings columns (rider number, nationality, team/constructor links, gap to leader)
- Pre-2024 historical seasons
- Schedules, rider profiles, race-by-race results, live timing
- User accounts / authentication
- Public deployment & unattended post-race scheduling (planned for v1.5)

## Tech Stack (v1)

- **Frontend:** React + Vite (JavaScript, plain CSS)
- **Backend:** Node.js + Express (REST API)
- **Database:** PostgreSQL (plain SQL via `pg`, no ORM)
- **Testing:** Node built-in test runner (`node --test`) + `supertest`

## Project Structure

```text
parc-ferme/
├── frontend/   # React + Vite client (Milestone 1+)
└── backend/    # Express API, SQL schema, sync script (Milestone 2+)
```

## Status

Currently in **Milestone 0 (Workspace Setup & Local Toolchain)**. Setup and run instructions will be added as each layer is built.
