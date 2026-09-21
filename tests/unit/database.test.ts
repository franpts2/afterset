import { env } from "cloudflare:workers";
import { beforeEach, describe, expect, it } from "vitest";

const expectedTables = [
  "accounts",
  "artists",
  "event_artists",
  "events",
  "profiles",
  "sessions",
  "user_events",
  "users",
  "venues",
  "verifications",
];

async function insertCatalogFixture() {
  const startsAt = Date.UTC(2026, 10, 14, 20, 30);

  await env.DB.batch([
    env.DB.prepare("INSERT INTO users (id, name, email) VALUES (?, ?, ?)").bind(
      "user-1",
      "Francisca",
      "francisca@example.com",
    ),
    env.DB.prepare(
      "INSERT INTO profiles (user_id, username, display_name) VALUES (?, ?, ?)",
    ).bind("user-1", "francisca", "Francisca"),
    env.DB.prepare(
      "INSERT INTO venues (id, name, normalized_name, city, normalized_city, country_code, timezone) VALUES (?, ?, ?, ?, ?, ?, ?)",
    ).bind(
      "venue-1",
      "Campo Pequeno",
      "campo pequeno",
      "Lisbon",
      "lisbon",
      "PT",
      "Europe/Lisbon",
    ),
    env.DB.prepare(
      "INSERT INTO artists (id, name, normalized_name) VALUES (?, ?, ?)",
    ).bind("artist-1", "Japanese Breakfast", "japanese breakfast"),
    env.DB.prepare(
      "INSERT INTO events (id, kind, title, normalized_title, venue_id, starts_at, timezone, created_by_user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    ).bind(
      "event-1",
      "concert",
      "Japanese Breakfast at Campo Pequeno",
      "japanese breakfast at campo pequeno",
      "venue-1",
      startsAt,
      "Europe/Lisbon",
      "user-1",
    ),
    env.DB.prepare(
      "INSERT INTO event_artists (event_id, artist_id, role) VALUES (?, ?, ?)",
    ).bind("event-1", "artist-1", "headliner"),
  ]);
}

describe("database schema", () => {
  beforeEach(async () => {
    await env.DB.batch([
      env.DB.prepare("DELETE FROM sessions"),
      env.DB.prepare("DELETE FROM accounts"),
      env.DB.prepare("DELETE FROM verifications"),
      env.DB.prepare("DELETE FROM user_events"),
      env.DB.prepare("DELETE FROM event_artists"),
      env.DB.prepare("DELETE FROM events"),
      env.DB.prepare("DELETE FROM artists"),
      env.DB.prepare("DELETE FROM venues"),
      env.DB.prepare("DELETE FROM profiles"),
      env.DB.prepare("DELETE FROM users"),
    ]);
  });

  it("applies every Phase 1 foundation table", async () => {
    const result = await env.DB.prepare(
      "SELECT name FROM sqlite_schema WHERE type = 'table' ORDER BY name",
    ).all<{ name: string }>();
    const names = result.results.map(({ name }) => name);

    expect(names).toEqual(expect.arrayContaining(expectedTables));
  });

  it("stores a private diary entry across the catalog graph", async () => {
    await insertCatalogFixture();
    await env.DB.prepare(
      "INSERT INTO user_events (id, user_id, event_id, status, notes) VALUES (?, ?, ?, ?, ?)",
    )
      .bind(
        "entry-1",
        "user-1",
        "event-1",
        "going",
        "First Lisbon show of the autumn.",
      )
      .run();

    const entry = await env.DB.prepare(
      `SELECT ue.status, ue.visibility, e.title, a.name AS artist
       FROM user_events ue
       JOIN events e ON e.id = ue.event_id
       JOIN event_artists ea ON ea.event_id = e.id
       JOIN artists a ON a.id = ea.artist_id
       WHERE ue.id = ?`,
    )
      .bind("entry-1")
      .first<{
        status: string;
        visibility: string;
        title: string;
        artist: string;
      }>();

    expect(entry).toEqual({
      status: "going",
      visibility: "private",
      title: "Japanese Breakfast at Campo Pequeno",
      artist: "Japanese Breakfast",
    });
  });

  it("rejects invalid privacy, duplicate entries, and reversed dates", async () => {
    await insertCatalogFixture();

    await expect(
      env.DB.prepare(
        "INSERT INTO user_events (id, user_id, event_id, status, visibility) VALUES (?, ?, ?, ?, ?)",
      )
        .bind("entry-invalid", "user-1", "event-1", "going", "friends")
        .run(),
    ).rejects.toThrow(/CHECK constraint failed/);

    await env.DB.prepare(
      "INSERT INTO user_events (id, user_id, event_id, status) VALUES (?, ?, ?, ?)",
    )
      .bind("entry-1", "user-1", "event-1", "attended")
      .run();

    await expect(
      env.DB.prepare(
        "INSERT INTO user_events (id, user_id, event_id, status) VALUES (?, ?, ?, ?)",
      )
        .bind("entry-2", "user-1", "event-1", "attended")
        .run(),
    ).rejects.toThrow(/UNIQUE constraint failed/);

    await expect(
      env.DB.prepare(
        "INSERT INTO events (id, kind, title, normalized_title, starts_at, ends_at, timezone) VALUES (?, ?, ?, ?, ?, ?, ?)",
      )
        .bind(
          "event-invalid",
          "concert",
          "Impossible show",
          "impossible show",
          2,
          1,
          "Europe/Lisbon",
        )
        .run(),
    ).rejects.toThrow(/CHECK constraint failed/);
  });

  it("enforces canonical identities without conflating display names", async () => {
    await expect(
      env.DB.prepare("INSERT INTO users (id, name, email) VALUES (?, ?, ?)")
        .bind("user-invalid", "Invalid", "MixedCase@example.com")
        .run(),
    ).rejects.toThrow(/CHECK constraint failed/);

    await env.DB.prepare(
      "INSERT INTO artists (id, name, normalized_name) VALUES (?, ?, ?), (?, ?, ?)",
    )
      .bind(
        "artist-1",
        "The National",
        "the national",
        "artist-2",
        "The National",
        "the national",
      )
      .run();

    const count = await env.DB.prepare(
      "SELECT count(*) AS count FROM artists WHERE normalized_name = ?",
    )
      .bind("the national")
      .first<number>("count");

    expect(count).toBe(2);
  });

  it("rejects duplicate provider account identities", async () => {
    await env.DB.prepare(
      "INSERT INTO users (id, name, email) VALUES (?, ?, ?), (?, ?, ?)",
    )
      .bind(
        "user-1",
        "Francisca",
        "francisca@example.com",
        "user-2",
        "Someone Else",
        "someone@example.com",
      )
      .run();
    await env.DB.prepare(
      "INSERT INTO accounts (id, account_id, provider_id, user_id) VALUES (?, ?, ?, ?)",
    )
      .bind("account-1", "google-user-1", "google", "user-1")
      .run();

    await expect(
      env.DB.prepare(
        "INSERT INTO accounts (id, account_id, provider_id, user_id) VALUES (?, ?, ?, ?)",
      )
        .bind("account-2", "google-user-1", "google", "user-2")
        .run(),
    ).rejects.toThrow(/UNIQUE constraint failed/);
  });

  it("cascades private data while preserving shared catalog events", async () => {
    await insertCatalogFixture();
    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO user_events (id, user_id, event_id, status) VALUES (?, ?, ?, ?)",
      ).bind("entry-1", "user-1", "event-1", "attended"),
      env.DB.prepare(
        "INSERT INTO accounts (id, account_id, provider_id, user_id) VALUES (?, ?, ?, ?)",
      ).bind("account-1", "google-user-1", "google", "user-1"),
      env.DB.prepare(
        "INSERT INTO sessions (id, expires_at, token, user_id) VALUES (?, ?, ?, ?)",
      ).bind("session-1", Date.now() + 60_000, "session-token-1", "user-1"),
    ]);

    await env.DB.prepare("DELETE FROM users WHERE id = ?").bind("user-1").run();

    const profileCount = await env.DB.prepare(
      "SELECT count(*) AS count FROM profiles",
    ).first<number>("count");
    const entryCount = await env.DB.prepare(
      "SELECT count(*) AS count FROM user_events",
    ).first<number>("count");
    const accountCount = await env.DB.prepare(
      "SELECT count(*) AS count FROM accounts",
    ).first<number>("count");
    const sessionCount = await env.DB.prepare(
      "SELECT count(*) AS count FROM sessions",
    ).first<number>("count");
    const event = await env.DB.prepare(
      "SELECT created_by_user_id AS createdByUserId FROM events WHERE id = ?",
    )
      .bind("event-1")
      .first<{ createdByUserId: string | null }>();

    expect(profileCount).toBe(0);
    expect(entryCount).toBe(0);
    expect(accountCount).toBe(0);
    expect(sessionCount).toBe(0);
    expect(event).toEqual({ createdByUserId: null });
  });
});
