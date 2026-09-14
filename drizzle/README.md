# Database migrations

Drizzle-generated D1 migrations are committed in this directory. Domain tables begin with the private diary implementation so related privacy and festival constraints are introduced together rather than as an incomplete Phase 0 schema.

Generate a migration with `pnpm db:generate`, then apply it to the local D1 database with `pnpm db:migrate:local`.
