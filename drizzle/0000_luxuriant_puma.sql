CREATE TABLE `artists` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`normalized_name` text NOT NULL,
	`image_url` text,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	CONSTRAINT "artists_name_not_blank" CHECK(length(trim("artists"."name")) > 0),
	CONSTRAINT "artists_name_length" CHECK(length("artists"."name") <= 200),
	CONSTRAINT "artists_normalized_name_not_blank" CHECK(length(trim("artists"."normalized_name")) > 0),
	CONSTRAINT "artists_normalized_name_canonical" CHECK("artists"."normalized_name" = lower(trim("artists"."normalized_name"))),
	CONSTRAINT "artists_image_url_length" CHECK("artists"."image_url" is null or length("artists"."image_url") <= 2048)
);
--> statement-breakpoint
CREATE INDEX `artists_normalized_name_idx` ON `artists` (`normalized_name`);--> statement-breakpoint
CREATE TABLE `event_artists` (
	`event_id` text NOT NULL,
	`artist_id` text NOT NULL,
	`role` text NOT NULL,
	`position` integer DEFAULT 0 NOT NULL,
	PRIMARY KEY(`event_id`, `artist_id`),
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`artist_id`) REFERENCES `artists`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "event_artists_role_valid" CHECK("event_artists"."role" in ('headliner', 'support', 'lineup')),
	CONSTRAINT "event_artists_position_valid" CHECK("event_artists"."position" >= 0)
);
--> statement-breakpoint
CREATE INDEX `event_artists_artist_idx` ON `event_artists` (`artist_id`);--> statement-breakpoint
CREATE TABLE `events` (
	`id` text PRIMARY KEY NOT NULL,
	`kind` text NOT NULL,
	`title` text NOT NULL,
	`normalized_title` text NOT NULL,
	`venue_id` text,
	`starts_at` integer NOT NULL,
	`ends_at` integer,
	`timezone` text NOT NULL,
	`poster_url` text,
	`created_by_user_id` text,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	FOREIGN KEY (`venue_id`) REFERENCES `venues`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by_user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "events_kind_valid" CHECK("events"."kind" in ('concert', 'festival')),
	CONSTRAINT "events_title_not_blank" CHECK(length(trim("events"."title")) > 0),
	CONSTRAINT "events_title_length" CHECK(length("events"."title") <= 300),
	CONSTRAINT "events_normalized_title_not_blank" CHECK(length(trim("events"."normalized_title")) > 0),
	CONSTRAINT "events_normalized_title_canonical" CHECK("events"."normalized_title" = lower(trim("events"."normalized_title"))),
	CONSTRAINT "events_date_order_valid" CHECK("events"."ends_at" is null or "events"."ends_at" >= "events"."starts_at"),
	CONSTRAINT "events_timezone_valid" CHECK(length(trim("events"."timezone")) between 1 and 100),
	CONSTRAINT "events_poster_url_length" CHECK("events"."poster_url" is null or length("events"."poster_url") <= 2048)
);
--> statement-breakpoint
CREATE INDEX `events_starts_at_idx` ON `events` (`starts_at`);--> statement-breakpoint
CREATE INDEX `events_venue_starts_at_idx` ON `events` (`venue_id`,`starts_at`);--> statement-breakpoint
CREATE INDEX `events_created_by_user_idx` ON `events` (`created_by_user_id`);--> statement-breakpoint
CREATE INDEX `events_title_starts_at_idx` ON `events` (`normalized_title`,`starts_at`);--> statement-breakpoint
CREATE TABLE `profiles` (
	`user_id` text PRIMARY KEY NOT NULL,
	`username` text NOT NULL,
	`display_name` text NOT NULL,
	`biography` text,
	`avatar_url` text,
	`default_visibility` text DEFAULT 'private' NOT NULL,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "profiles_username_normalized" CHECK("profiles"."username" = lower("profiles"."username")),
	CONSTRAINT "profiles_username_characters" CHECK("profiles"."username" not glob '*[^a-z0-9_]*'),
	CONSTRAINT "profiles_username_length" CHECK(length("profiles"."username") between 3 and 32),
	CONSTRAINT "profiles_display_name_not_blank" CHECK(length(trim("profiles"."display_name")) > 0),
	CONSTRAINT "profiles_display_name_length" CHECK(length("profiles"."display_name") <= 100),
	CONSTRAINT "profiles_biography_length" CHECK("profiles"."biography" is null or length("profiles"."biography") <= 500),
	CONSTRAINT "profiles_avatar_url_length" CHECK("profiles"."avatar_url" is null or length("profiles"."avatar_url") <= 2048),
	CONSTRAINT "profiles_default_visibility_valid" CHECK("profiles"."default_visibility" in ('private', 'followers', 'public'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `profiles_username_unique` ON `profiles` (`username`);--> statement-breakpoint
CREATE TABLE `user_events` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`event_id` text NOT NULL,
	`status` text NOT NULL,
	`visibility` text DEFAULT 'private' NOT NULL,
	`notes` text,
	`favorite_moment` text,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "user_events_status_valid" CHECK("user_events"."status" in ('interested', 'going', 'attended')),
	CONSTRAINT "user_events_visibility_valid" CHECK("user_events"."visibility" in ('private', 'followers', 'public')),
	CONSTRAINT "user_events_notes_length" CHECK("user_events"."notes" is null or length("user_events"."notes") <= 10000),
	CONSTRAINT "user_events_favorite_moment_length" CHECK("user_events"."favorite_moment" is null or length("user_events"."favorite_moment") <= 500)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `user_events_user_event_unique` ON `user_events` (`user_id`,`event_id`);--> statement-breakpoint
CREATE INDEX `user_events_owner_created_at_idx` ON `user_events` (`user_id`,`created_at`,`id`);--> statement-breakpoint
CREATE INDEX `user_events_event_visibility_created_at_idx` ON `user_events` (`event_id`,`visibility`,`created_at`,`id`);--> statement-breakpoint
CREATE INDEX `user_events_visibility_created_at_idx` ON `user_events` (`visibility`,`created_at`,`id`);--> statement-breakpoint
CREATE TABLE `users` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`email_verified` integer DEFAULT false NOT NULL,
	`image` text,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	CONSTRAINT "users_name_not_blank" CHECK(length(trim("users"."name")) > 0),
	CONSTRAINT "users_name_length" CHECK(length("users"."name") <= 200),
	CONSTRAINT "users_email_not_blank" CHECK(length(trim("users"."email")) > 0),
	CONSTRAINT "users_email_normalized" CHECK("users"."email" = lower(trim("users"."email"))),
	CONSTRAINT "users_email_length" CHECK(length("users"."email") <= 320),
	CONSTRAINT "users_image_length" CHECK("users"."image" is null or length("users"."image") <= 2048)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);--> statement-breakpoint
CREATE TABLE `venues` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`normalized_name` text NOT NULL,
	`city` text NOT NULL,
	`normalized_city` text NOT NULL,
	`country_code` text NOT NULL,
	`timezone` text NOT NULL,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	CONSTRAINT "venues_name_not_blank" CHECK(length(trim("venues"."name")) > 0),
	CONSTRAINT "venues_name_length" CHECK(length("venues"."name") <= 200),
	CONSTRAINT "venues_normalized_name_not_blank" CHECK(length(trim("venues"."normalized_name")) > 0),
	CONSTRAINT "venues_normalized_name_canonical" CHECK("venues"."normalized_name" = lower(trim("venues"."normalized_name"))),
	CONSTRAINT "venues_city_not_blank" CHECK(length(trim("venues"."city")) > 0),
	CONSTRAINT "venues_city_length" CHECK(length("venues"."city") <= 200),
	CONSTRAINT "venues_normalized_city_canonical" CHECK("venues"."normalized_city" = lower(trim("venues"."normalized_city")) and length("venues"."normalized_city") > 0),
	CONSTRAINT "venues_country_code_valid" CHECK(length("venues"."country_code") = 2 and "venues"."country_code" glob '[A-Z][A-Z]'),
	CONSTRAINT "venues_timezone_valid" CHECK(length(trim("venues"."timezone")) between 1 and 100)
);
--> statement-breakpoint
CREATE INDEX `venues_name_location_idx` ON `venues` (`normalized_name`,`normalized_city`,`country_code`);--> statement-breakpoint
CREATE INDEX `venues_city_country_idx` ON `venues` (`normalized_city`,`country_code`);