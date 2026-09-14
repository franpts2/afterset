# Database migrations

Drizzle-generated D1 migrations are committed in this directory. The first migration establishes users, profiles, the shared concert catalog, and privacy-aware personal entries. Festival schedule, social, and media tables are introduced with their product features.

Generate a migration with `pnpm db:generate`, then apply it to the local D1 database with `pnpm db:migrate:local`.
