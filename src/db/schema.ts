import { sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  primaryKey,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

export const entryStatuses = ["interested", "going", "attended"] as const;
export const entryVisibilities = ["private", "followers", "public"] as const;
export const eventKinds = ["concert", "festival"] as const;
export const artistRoles = ["headliner", "support", "lineup"] as const;

function recordTimestamps() {
  return {
    createdAt: integer("created_at", { mode: "timestamp_ms" })
      .notNull()
      .default(sql`(unixepoch() * 1000)`),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" })
      .notNull()
      .default(sql`(unixepoch() * 1000)`)
      .$onUpdate(() => new Date()),
  };
}

// These fields match Better Auth's user contract and plural table mapping.
export const users = sqliteTable(
  "users",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
    emailVerified: integer("email_verified", { mode: "boolean" })
      .notNull()
      .default(false),
    image: text("image"),
    ...recordTimestamps(),
  },
  (table) => [
    check("users_name_not_blank", sql`length(trim(${table.name})) > 0`),
    check("users_name_length", sql`length(${table.name}) <= 200`),
    check("users_email_not_blank", sql`length(trim(${table.email})) > 0`),
    check(
      "users_email_normalized",
      sql`${table.email} = lower(trim(${table.email}))`,
    ),
    check("users_email_length", sql`length(${table.email}) <= 320`),
    check(
      "users_image_length",
      sql`${table.image} is null or length(${table.image}) <= 2048`,
    ),
  ],
);

export const sessions = sqliteTable(
  "sessions",
  {
    id: text("id").primaryKey(),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
    token: text("token").notNull().unique(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    ...recordTimestamps(),
  },
  (table) => [index("sessions_user_id_idx").on(table.userId)],
);

export const accounts = sqliteTable(
  "accounts",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: integer("access_token_expires_at", {
      mode: "timestamp_ms",
    }),
    refreshTokenExpiresAt: integer("refresh_token_expires_at", {
      mode: "timestamp_ms",
    }),
    scope: text("scope"),
    password: text("password"),
    ...recordTimestamps(),
  },
  (table) => [
    index("accounts_user_id_idx").on(table.userId),
    uniqueIndex("accounts_provider_account_unique").on(
      table.providerId,
      table.accountId,
    ),
  ],
);

export const verifications = sqliteTable(
  "verifications",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
    ...recordTimestamps(),
  },
  (table) => [index("verifications_identifier_idx").on(table.identifier)],
);

export const profiles = sqliteTable(
  "profiles",
  {
    userId: text("user_id")
      .primaryKey()
      .references(() => users.id, { onDelete: "cascade" }),
    username: text("username").notNull(),
    displayName: text("display_name").notNull(),
    biography: text("biography"),
    avatarUrl: text("avatar_url"),
    defaultVisibility: text("default_visibility", {
      enum: entryVisibilities,
    })
      .notNull()
      .default("private"),
    ...recordTimestamps(),
  },
  (table) => [
    uniqueIndex("profiles_username_unique").on(table.username),
    check(
      "profiles_username_normalized",
      sql`${table.username} = lower(${table.username})`,
    ),
    check(
      "profiles_username_characters",
      sql`${table.username} not glob '*[^a-z0-9_]*'`,
    ),
    check(
      "profiles_username_length",
      sql`length(${table.username}) between 3 and 32`,
    ),
    check(
      "profiles_display_name_not_blank",
      sql`length(trim(${table.displayName})) > 0`,
    ),
    check(
      "profiles_display_name_length",
      sql`length(${table.displayName}) <= 100`,
    ),
    check(
      "profiles_biography_length",
      sql`${table.biography} is null or length(${table.biography}) <= 500`,
    ),
    check(
      "profiles_avatar_url_length",
      sql`${table.avatarUrl} is null or length(${table.avatarUrl}) <= 2048`,
    ),
    check(
      "profiles_default_visibility_valid",
      sql`${table.defaultVisibility} in ('private', 'followers', 'public')`,
    ),
  ],
);

export const artists = sqliteTable(
  "artists",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    normalizedName: text("normalized_name").notNull(),
    imageUrl: text("image_url"),
    ...recordTimestamps(),
  },
  (table) => [
    index("artists_normalized_name_idx").on(table.normalizedName),
    check("artists_name_not_blank", sql`length(trim(${table.name})) > 0`),
    check("artists_name_length", sql`length(${table.name}) <= 200`),
    check(
      "artists_normalized_name_not_blank",
      sql`length(trim(${table.normalizedName})) > 0`,
    ),
    check(
      "artists_normalized_name_canonical",
      sql`${table.normalizedName} = lower(trim(${table.normalizedName}))`,
    ),
    check(
      "artists_image_url_length",
      sql`${table.imageUrl} is null or length(${table.imageUrl}) <= 2048`,
    ),
  ],
);

export const venues = sqliteTable(
  "venues",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    normalizedName: text("normalized_name").notNull(),
    city: text("city").notNull(),
    normalizedCity: text("normalized_city").notNull(),
    countryCode: text("country_code").notNull(),
    timezone: text("timezone").notNull(),
    ...recordTimestamps(),
  },
  (table) => [
    index("venues_name_location_idx").on(
      table.normalizedName,
      table.normalizedCity,
      table.countryCode,
    ),
    index("venues_city_country_idx").on(
      table.normalizedCity,
      table.countryCode,
    ),
    check("venues_name_not_blank", sql`length(trim(${table.name})) > 0`),
    check("venues_name_length", sql`length(${table.name}) <= 200`),
    check(
      "venues_normalized_name_not_blank",
      sql`length(trim(${table.normalizedName})) > 0`,
    ),
    check(
      "venues_normalized_name_canonical",
      sql`${table.normalizedName} = lower(trim(${table.normalizedName}))`,
    ),
    check("venues_city_not_blank", sql`length(trim(${table.city})) > 0`),
    check("venues_city_length", sql`length(${table.city}) <= 200`),
    check(
      "venues_normalized_city_canonical",
      sql`${table.normalizedCity} = lower(trim(${table.normalizedCity})) and length(${table.normalizedCity}) > 0`,
    ),
    check(
      "venues_country_code_valid",
      sql`length(${table.countryCode}) = 2 and ${table.countryCode} glob '[A-Z][A-Z]'`,
    ),
    check(
      "venues_timezone_valid",
      sql`length(trim(${table.timezone})) between 1 and 100`,
    ),
  ],
);

export const events = sqliteTable(
  "events",
  {
    id: text("id").primaryKey(),
    kind: text("kind", { enum: eventKinds }).notNull(),
    title: text("title").notNull(),
    normalizedTitle: text("normalized_title").notNull(),
    venueId: text("venue_id").references(() => venues.id),
    startsAt: integer("starts_at", { mode: "timestamp_ms" }).notNull(),
    endsAt: integer("ends_at", { mode: "timestamp_ms" }),
    timezone: text("timezone").notNull(),
    posterUrl: text("poster_url"),
    createdByUserId: text("created_by_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    ...recordTimestamps(),
  },
  (table) => [
    index("events_starts_at_idx").on(table.startsAt),
    index("events_venue_starts_at_idx").on(table.venueId, table.startsAt),
    index("events_created_by_user_idx").on(table.createdByUserId),
    index("events_title_starts_at_idx").on(
      table.normalizedTitle,
      table.startsAt,
    ),
    check("events_kind_valid", sql`${table.kind} in ('concert', 'festival')`),
    check("events_title_not_blank", sql`length(trim(${table.title})) > 0`),
    check("events_title_length", sql`length(${table.title}) <= 300`),
    check(
      "events_normalized_title_not_blank",
      sql`length(trim(${table.normalizedTitle})) > 0`,
    ),
    check(
      "events_normalized_title_canonical",
      sql`${table.normalizedTitle} = lower(trim(${table.normalizedTitle}))`,
    ),
    check(
      "events_date_order_valid",
      sql`${table.endsAt} is null or ${table.endsAt} >= ${table.startsAt}`,
    ),
    check(
      "events_timezone_valid",
      sql`length(trim(${table.timezone})) between 1 and 100`,
    ),
    check(
      "events_poster_url_length",
      sql`${table.posterUrl} is null or length(${table.posterUrl}) <= 2048`,
    ),
  ],
);

export const eventArtists = sqliteTable(
  "event_artists",
  {
    eventId: text("event_id")
      .notNull()
      .references(() => events.id, { onDelete: "cascade" }),
    artistId: text("artist_id")
      .notNull()
      .references(() => artists.id),
    role: text("role", { enum: artistRoles }).notNull(),
    position: integer("position").notNull().default(0),
  },
  (table) => [
    primaryKey({ columns: [table.eventId, table.artistId] }),
    index("event_artists_artist_idx").on(table.artistId),
    check(
      "event_artists_role_valid",
      sql`${table.role} in ('headliner', 'support', 'lineup')`,
    ),
    check("event_artists_position_valid", sql`${table.position} >= 0`),
  ],
);

export const userEvents = sqliteTable(
  "user_events",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    eventId: text("event_id")
      .notNull()
      .references(() => events.id),
    status: text("status", { enum: entryStatuses }).notNull(),
    visibility: text("visibility", { enum: entryVisibilities })
      .notNull()
      .default("private"),
    notes: text("notes"),
    favoriteMoment: text("favorite_moment"),
    ...recordTimestamps(),
  },
  (table) => [
    uniqueIndex("user_events_user_event_unique").on(
      table.userId,
      table.eventId,
    ),
    index("user_events_owner_created_at_idx").on(
      table.userId,
      table.createdAt,
      table.id,
    ),
    index("user_events_event_visibility_created_at_idx").on(
      table.eventId,
      table.visibility,
      table.createdAt,
      table.id,
    ),
    index("user_events_visibility_created_at_idx").on(
      table.visibility,
      table.createdAt,
      table.id,
    ),
    check(
      "user_events_status_valid",
      sql`${table.status} in ('interested', 'going', 'attended')`,
    ),
    check(
      "user_events_visibility_valid",
      sql`${table.visibility} in ('private', 'followers', 'public')`,
    ),
    check(
      "user_events_notes_length",
      sql`${table.notes} is null or length(${table.notes}) <= 10000`,
    ),
    check(
      "user_events_favorite_moment_length",
      sql`${table.favoriteMoment} is null or length(${table.favoriteMoment}) <= 500`,
    ),
  ],
);
