# Afterset Product Specification

> Your live music, remembered.

Afterset is a private diary and social network for live music. It gives people one place to record concerts and festivals they attended, plan future events, preserve their photos and videos, remember individual performances, and share selected memories with others.

The product treats a concert as more than a date on a calendar. An Afterset entry brings together the event, artists, venue, people, notes, ratings, set memories, and media that made the experience meaningful.

## Project Status

Afterset is currently in product planning and technical design. Phase 0, the technical and visual foundation, is implemented as a responsive preview. Phase 1 now includes the private diary schema, Better Auth, Google OAuth routing, session UI, and protected private routes. Google sign-in activation awaits provider credentials; diary CRUD, uploads, festival scheduling, and social activity remain intentionally deferred. This document remains the source of truth for the initial product scope and architecture.

## Contents

- [Product Vision](#product-vision)
- [The Problem](#the-problem)
- [Product Principles](#product-principles)
- [Target Audience](#target-audience)
- [Goals and Non-Goals](#goals-and-non-goals)
- [Core Product Model](#core-product-model)
- [Concerts and Festivals](#concerts-and-festivals)
- [Privacy Model](#privacy-model)
- [Feature Scope](#feature-scope)
- [Primary User Journeys](#primary-user-journeys)
- [Information Architecture](#information-architecture)
- [Design Direction](#design-direction)
- [Technology Stack](#technology-stack)
- [Cloudflare Architecture](#cloudflare-architecture)
- [Data Model](#data-model)
- [Media Architecture](#media-architecture)
- [Authentication and Authorization](#authentication-and-authorization)
- [API Design](#api-design)
- [Security, Safety, and Moderation](#security-safety-and-moderation)
- [Accessibility and Performance](#accessibility-and-performance)
- [Product Analytics](#product-analytics)
- [Delivery Roadmap](#delivery-roadmap)
- [MVP Acceptance Criteria](#mvp-acceptance-criteria)
- [Risks and Mitigations](#risks-and-mitigations)
- [Planned Project Structure](#planned-project-structure)
- [Engineering Principles](#engineering-principles)
- [Key Decisions](#key-decisions)
- [Development](#development)
- [References](#references)

## Product Vision

Afterset should become the permanent home for a person's live music history.

The product combines three ideas:

1. A personal concert diary that remains useful even when nothing is shared.
2. A media vault organized around real events instead of an undifferentiated camera roll.
3. A social layer for discovering events, comparing experiences, and sharing memories intentionally.

The long-term vision is a timeline where someone can revisit any period of their life through the music they saw live: the first festival they attended, a small opening act that later became famous, the friends who were present, the songs they remember, and the photos or videos that would otherwise be difficult to find.

## The Problem

Live music memories are currently fragmented across several places:

- Photos and videos are buried in device camera rolls.
- Tickets and booking confirmations live in email or wallet applications.
- Event plans are split between calendars, group chats, and ticketing platforms.
- Setlists and lineup information exist on separate websites.
- Social posts capture only the polished public version of an experience.
- Festival attendance is difficult to represent because a person may attend only certain days or performances.

Existing event products usually optimize for ticket sales and discovery. Existing social products optimize for public engagement. Afterset instead optimizes for preserving the personal meaning of live music while allowing the user to decide what becomes social.

## Product Principles

### Useful When Private

The private diary and media archive must be valuable on their own. Social participation is optional, not a requirement for receiving value.

### Privacy Is Part of Creation

Visibility is selected while creating or editing an entry. It is not hidden in a secondary settings screen. The interface must always make the current audience clear.

### Events Provide Context

Media is organized by concert, festival, day, and performance. The experience should feel like revisiting an event rather than browsing cloud storage.

### Festivals Are First-Class

Festivals are not represented as oversized concerts. Days, stages, overlapping schedules, lineup changes, and individual performances are core concepts.

### Capture First, Curate Later

It should be quick to mark attendance and upload media. Ratings, notes, artist associations, and polished recaps can be added later.

### The Social Layer Should Feel Human

The feed prioritizes friends' experiences and shared plans rather than viral content, follower counts, or aggressive engagement mechanics.

### Ownership and Portability Matter

Users should be able to download original media, export their diary data, change visibility, and delete their account.

## Target Audience

### Primary Audience

- People who attend several concerts or festivals each year.
- Music fans who already track films, books, travel, or fitness activities in diary-style products.
- People whose concert media is difficult to locate in their camera roll.
- Festival attendees who want to remember exactly which sets they watched.

### Secondary Audience

- Friend groups who regularly attend events together.
- Fans planning future concerts around followed artists.
- Music photographers who want selected event-based galleries.
- Artists and venues that want to understand how attendees remember a show.

### Initial Beta Audience

The first beta should remain intentionally small. A useful target is 20 to 50 active testers who attend live music and are willing to import several previous events. This is large enough to test the private archive, privacy controls, festival model, and early social graph without creating unmanageable moderation or storage costs.

## Goals and Non-Goals

### MVP Goals

- Let a user record an attended, planned, or interesting event.
- Support ordinary concerts and multi-day, multi-stage festivals.
- Store photos and short videos under the correct event.
- Let the user select `private`, `followers`, or `public` for every entry.
- Provide a personal chronological live-music timeline.
- Let users follow one another and browse permitted entries.
- Make event logging and media upload work well on mobile browsers.
- Establish safe account deletion, media deletion, blocking, and reporting.

### MVP Non-Goals

- Selling tickets or processing payments.
- Direct messaging.
- General-purpose photo backup.
- Unlimited or professional video hosting.
- Live streaming.
- Algorithmic recommendations based on sensitive user profiling.
- Artist verification or artist management dashboards.
- Real-time collaborative albums.
- A native iOS or Android application.
- Replacing specialist setlist or ticketing services.

## Core Product Model

### Public Catalog

Artists, venues, concerts, festivals, days, stages, and performances belong to a shared catalog. These records describe what happened and can be reused by every user.

### Personal Entry

A personal entry connects one user to one event. It contains:

- Status: `interested`, `going`, or `attended`.
- Visibility: `private`, `followers`, or `public`.
- Optional rating.
- Optional written notes.
- Optional favorite moment or song.
- Media uploaded by the user.
- The festival performances the user plans to see or watched.
- Timestamps for creation and later edits.

An event can exist without any personal entries. A personal entry cannot exist without an event.

### Performance

A performance represents an artist appearing at an event at a particular time and, where applicable, on a particular stage. A performance may contain multiple artists for collaborations or shared sets.

For an ordinary concert, support acts and the headliner are separate performances. For a festival, every scheduled set is a performance.

### Media Item

A media item always belongs to a personal event entry. It may optionally be associated with a specific performance. This allows a user to upload media immediately and organize it more precisely later.

## Concerts and Festivals

### Event Hierarchy

```text
Event series
`-- Event edition
    |-- Event day
    |-- Stage
    `-- Performance
        `-- Artist or artists
```

Examples:

- `Primavera Sound` is an event series.
- `Primavera Sound Barcelona 2026` is an event edition.
- Thursday, Friday, and Saturday are event days.
- Each named festival stage is a stage.
- An artist's scheduled set is a performance.

An ordinary one-night concert uses the same model with a single edition, one day, an optional stage, and one or more performances for support artists and the headliner.

### Festival Attendance

A user can record attendance at several levels:

- The complete festival edition.
- One or more festival days.
- Individual performances they planned to see.
- Individual performances they actually watched.

The application should never infer that a user watched every artist merely because they attended the festival.

### Festival Schedule Behavior

- The schedule is grouped by day and stage.
- Overlapping performances are visually obvious.
- A user can add performances to a personal plan.
- Planned performances can be changed to watched after the event.
- Schedule changes retain the originally published time and may add a corrected actual time.
- Cancelled performances remain in historical data with a cancellation state.
- Secret or surprise performances can be added after the event.
- Media capture time may suggest a performance, but the user confirms the association.

### Festival Recap

A festival recap can show:

- Days attended.
- Number of performances watched.
- Favorite performance.
- Personal rating and notes.
- Artists seen for the first time.
- Selected media grouped by performance.
- Friends who publicly or mutually shared attendance.

## Privacy Model

Privacy is controlled per personal event entry.

| Visibility | Who can see the entry |
| --- | --- |
| `private` | Only the owner |
| `followers` | The owner and accepted followers |
| `public` | Anyone, including signed-out visitors where appropriate |

### Privacy Rules

- New entries use the user's configured default visibility.
- Future `going` entries default to `private` or `followers` because they reveal future location.
- Media inherits the visibility of its parent entry in the MVP.
- Media can never be more public than its parent entry.
- Reactions and comments are available only to people who can see the entry.
- Blocking overrides following and visibility rules.
- Public event pages show only users who explicitly made their attendance public.
- Changing an entry from public to private immediately revokes future access.
- Private originals are never placed in a publicly listable storage bucket.
- Public derivatives remove precise location metadata and other unnecessary EXIF data.
- The owner can always download their original upload while the account exists.

Per-media visibility is a possible later feature. It should only be added if user research shows that entry-level privacy is too restrictive.

## Feature Scope

### MVP: Accounts and Profiles

- Sign in with Google.
- Choose a unique username and display name.
- Add an avatar and short biography.
- Configure default entry visibility.
- Follow public accounts.
- Request access to private accounts.
- Approve or remove followers.
- Block users.
- Export account data.
- Delete the account and associated personal data.

### MVP: Event Catalog

- Search concerts, festivals, artists, and venues.
- Create an event when it does not exist.
- Distinguish concerts from festivals.
- Add event date, time, venue, city, and poster.
- Add performers and their roles.
- Add festival days, stages, and scheduled performances.
- Report duplicates or incorrect information.
- Preserve data provenance for imported records.

### MVP: Personal Diary

- Mark an event as `interested`, `going`, or `attended`.
- Add or edit a rating and written notes.
- Select entry visibility.
- Record favorite performances at a festival.
- Browse a chronological profile timeline.
- Filter history by artist, year, venue, city, or festival.
- Edit or remove an entry without altering the shared event record.

### MVP: Media Vault

- Upload photos and short videos directly from a device.
- Display upload progress and recover from failed uploads.
- Organize media under an event.
- Optionally associate media with a performance.
- Reorder selected recap media.
- Download the owner's original files.
- Delete an individual item or all media under an entry.
- Enforce per-user storage quotas.

### MVP: Social Experience

- Follow other users.
- View a chronological feed of visible entries.
- React to visible entries.
- Add and remove comments.
- See mutual event attendance only when visibility allows it.
- Share a public entry using a stable URL.
- Report users, entries, comments, or media.

### Later Features

- Calendar and ticket-wallet imports.
- Event discovery using followed artists and location preferences.
- Setlist integration.
- Yearly and all-time statistics.
- Concert maps.
- Collaborative albums with explicit invitations.
- Friend tagging and attendance confirmation.
- Schedule conflict alerts for festivals.
- Native mobile applications.
- Push notifications.
- Video transcoding and adaptive playback.
- Artist, venue, and festival organizer profiles.
- Personalized recommendations with transparent controls.

## Primary User Journeys

### Log a Previous Concert

1. Search for the concert by artist, venue, city, or date.
2. Create the event if it is missing.
3. Mark the event as `attended`.
4. Choose `private`, `followers`, or `public`.
5. Add photos, videos, a rating, and optional notes.
6. Save the entry to the personal timeline.

The user should be able to complete steps 1 through 4 quickly and return to curation later.

### Plan a Future Concert

1. Find the upcoming event.
2. Mark it as `going` or `interested`.
3. Confirm the audience for the entry.
4. See permitted friends who are also going.
5. Receive an optional reminder after the event to complete the diary entry.

The application must not automatically publish a user's future location.

### Record a Festival

1. Open the festival edition.
2. Select the days being attended.
3. Add performances to the personal schedule.
4. Mark performances as watched during or after the festival.
5. Upload media to the festival entry.
6. Confirm suggested performance associations.
7. Publish or privately save the recap.

### Revisit a Memory

1. Open the personal timeline.
2. Filter by year, artist, venue, city, or festival.
3. Open an entry.
4. Review notes, media, performances, and permitted social context.
5. Download an original or update the entry.

## Information Architecture

### Home

- Personal shortcuts for adding an event.
- Chronological feed of permitted entries.
- Upcoming events marked `going`.
- Prompts to complete recently attended events.

### Explore

- Search across events, artists, venues, and users.
- Browse upcoming concerts and festivals.
- View curated or location-based discovery later.

### Event Detail

- Event facts, lineup, venue, and date.
- Attendance action and current personal status.
- Visible community entries.
- For festivals, links to the schedule and lineup views.

### Festival Schedule

- Day selector.
- Stage columns or a time-based list, depending on screen width.
- Personal plan and watched controls.
- Conflict indicators.
- Accessible list alternative to the visual timetable.

### Create or Edit Entry

- Status.
- Audience selector.
- Rating and notes.
- Performance selections.
- Media uploader.
- Preview of what the selected audience will see.

### Profile

- Identity and follow controls.
- Concert timeline.
- Upcoming plans allowed by visibility.
- Filters and statistics.

### Vault

- Owner-only view of all uploaded media.
- Grouping by event and year.
- Storage usage indicator.
- Original download and deletion controls.

## Design Direction

Afterset should feel connected to nighttime venues, stage lighting, printed tickets, and personal setlists. It should not look like a generic dashboard with neon colors added afterward.

### Visual Character

- Near-black backgrounds with subtly warmer elevated surfaces.
- Bright artist photography and event artwork.
- Focused violet, magenta, and amber accents inspired by stage lights.
- Fine grain, haze, and light bloom used sparingly.
- Ticket-stub edges, setlist rhythm, and timeline motifs.
- Strong condensed display type paired with a highly readable interface typeface.
- Motion that resembles light sweeps or audio response without becoming distracting.

### Color Tokens

| Token | Value | Purpose |
| --- | --- | --- |
| `background` | `#090A0F` | Primary application background |
| `surface` | `#141622` | Cards, dialogs, and raised sections |
| `surface-strong` | `#1C1F2E` | Active or emphasized surfaces |
| `foreground` | `#F4F1EA` | Primary text |
| `muted` | `#9699AA` | Secondary text |
| `border` | `#292C3C` | Dividers and component outlines |
| `violet` | `#8B5CF6` | Primary action and focus accent |
| `magenta` | `#EC4899` | Social and live-state accent |
| `amber` | `#F5B942` | Planning, highlights, and spotlight moments |
| `danger` | `#EF4444` | Destructive and safety actions |

Color must never be the only indication of status.

### Typography

- Display headings: `Barlow Condensed` or a similar concert-poster-inspired face.
- Interface and body: `Geist`, `Inter`, or another highly legible sans-serif.
- Numeric schedules: tabular numerals for alignment.
- Fonts should be self-hosted as static assets when licensing permits.

### Tailwind CSS and shadcn/ui

Tailwind CSS is the styling system. Component-specific plain CSS files should not be introduced.

- Use Tailwind utility classes for component and layout styling.
- Use CSS custom properties only for global design tokens required by Tailwind and shadcn/ui.
- Use shadcn/ui as editable component source, not as an unmodified visual identity.
- Centralize reusable variants with `class-variance-authority` where it improves consistency.
- Use a shared `cn` helper for conditional class composition.
- Avoid arbitrary values when a stable design token is appropriate.
- Keep responsive behavior visible in component markup.
- Keep the required global stylesheet limited to Tailwind imports, theme tokens, font declarations, and essential global defaults.

### Responsive Behavior

- Mobile is the primary upload and festival-schedule context.
- Bottom navigation is appropriate for the main mobile destinations.
- Desktop may use a persistent side rail and wider media layouts.
- Festival schedules must offer both visual timetable and simple list views.
- Tap targets must remain usable in crowded, low-light environments.
- Important actions should be reachable with one hand on common phone sizes.

### Motion

- Respect `prefers-reduced-motion`.
- Use short transitions for state changes and media loading.
- Avoid continuous decorative animation.
- Upload progress and privacy changes should use clear, functional feedback.

## Technology Stack

| Area | Choice | Reason |
| --- | --- | --- |
| Language | TypeScript | Shared types across browser, API, and database code |
| Frontend | React | Requested foundation and strong component ecosystem |
| Build tool | Vite | Fast local development and Cloudflare integration |
| Styling | Tailwind CSS | Utility-first responsive styling without component CSS files |
| Components | shadcn/ui | Accessible, editable component primitives |
| Routing | React Router | Client routing and route-level organization |
| Server state | TanStack Query | Caching, mutation state, and upload workflow coordination |
| API | Hono | Small, typed framework designed for edge runtimes |
| Validation | Zod | Shared request and form validation |
| ORM | Drizzle ORM | Type-safe SQL and first-class D1 support |
| Authentication | Better Auth | Self-hosted consumer authentication with D1-compatible storage |
| Hosting | Cloudflare Workers Static Assets | React assets and API deployed together |
| Database | Cloudflare D1 | Relational storage for the social and event graph |
| Object storage | Cloudflare R2 | Original photo and video storage with free egress |
| Image delivery | Cloudflare Images transformations | Responsive display formats without a separate image service |
| Background jobs | Cloudflare Queues | Reliable cleanup and asynchronous processing |
| Abuse protection | Cloudflare Turnstile | Bot protection for sensitive public forms |
| Unit tests | Vitest | Fast TypeScript-compatible tests |
| Browser tests | Playwright | End-to-end testing of critical privacy and upload flows |
| Package manager | pnpm | Fast, deterministic dependency management |

React and shadcn/ui do not conflict with Tailwind CSS. shadcn/ui is designed to be styled with Tailwind utilities and design tokens.

## Cloudflare Architecture

The application will be deployed to the requested Cloudflare account. Account identifiers and credentials stay outside the public repository.

```mermaid
flowchart TD
    Browser[React application] -->|Static files| Assets[Workers Static Assets]
    Browser -->|JSON API| Worker[Hono API on Cloudflare Workers]
    Browser -->|Direct signed upload| R2[(Private R2 bucket)]
    Worker --> Auth[Better Auth]
    Worker --> D1[(Cloudflare D1)]
    Worker --> R2
    Worker --> Queue[Cloudflare Queues]
    Queue --> Consumer[Queue consumer]
    Consumer --> D1
    Consumer --> R2
    Worker --> Images[Cloudflare Images transformations]
    Turnstile[Cloudflare Turnstile] --> Worker
```

### Worker Responsibilities

- Serve the built React application and static assets.
- Expose versioned API routes under `/api`.
- Validate sessions, authorization, request bodies, and quotas.
- Read and write relational data in D1.
- Create short-lived upload permissions for R2.
- Authorize media reads based on entry visibility.
- Publish lightweight asynchronous jobs.
- Verify Turnstile tokens on abuse-sensitive endpoints.

### D1 Responsibilities

- Users, profiles, sessions, and social relationships.
- Artists, venues, events, festival schedules, and performances.
- Personal entries, ratings, notes, and visibility.
- Media metadata and ownership, but not media bytes.
- Comments, reactions, reports, blocks, and audit references.

### R2 Responsibilities

- Original user uploads.
- Generated thumbnails or display derivatives when stored persistently.
- Temporary multipart upload state where required.
- Account export archives with automatic expiration.

### Queue Responsibilities

- Delete R2 objects after database state is safely updated.
- Create non-urgent media metadata or derivative jobs.
- Fan out in-application notification records if required.
- Process account deletion and export jobs.
- Retry temporary failures without delaying an API request.

Heavy video transcoding should not run in a free-plan Worker or queue consumer.

### Free-Tier Budget

The following limits were verified against Cloudflare documentation in September 2026 and may change over time.

| Product | Free allowance | Planning implication |
| --- | --- | --- |
| Workers | 100,000 dynamic requests per day and 10 ms CPU per invocation | Keep handlers small and avoid CPU-heavy media or password work |
| Static Assets | Free and unlimited requests | Serve the React application directly from the Worker deployment |
| D1 | 5 GB total, 5 million rows read per day, 100,000 rows written per day | Use indexes and cursor pagination; sufficient for an early beta |
| R2 | 10 GB-month, 1 million Class A operations and 10 million Class B operations per month | Enforce media quotas; storage is likely the first limit reached |
| R2 egress | Free | Media delivery does not create bandwidth charges from R2 itself |
| Images | 5,000 unique transformations per month | Limit the number of standard display variants |
| Queues | 10,000 operations per day with 24-hour retention | Use for short asynchronous tasks, not long-term scheduling |

R2 usage above the free storage allowance is comparatively inexpensive, but the application should not create billable usage without explicit owner approval and budget alerts.

### Services Intentionally Deferred

- Cloudflare Stream is not free and is deferred until reliable cross-browser transcoding is required.
- Durable Objects are unnecessary for the initial non-real-time product.
- Workers KV is unnecessary while D1 can handle configuration and relational state.
- Vector search is unnecessary until the event catalog and discovery needs justify it.
- Cloudflare Access is for workforce access and is not a replacement for consumer authentication.

## Data Model

The exact schema is managed through Drizzle migrations. The current Phase 1 foundation is represented below; the broader table that follows establishes the intended product boundaries.

### Implemented Schema UML

```mermaid
classDiagram
    direction LR

    class users {
        +text id PK
        +text name
        +text email UK
        +boolean email_verified
        +text image
        +timestamp created_at
        +timestamp updated_at
    }

    class accounts {
        +text id PK
        +text account_id
        +text provider_id
        +text user_id FK
        +text access_token
        +text refresh_token
        +text id_token
        +timestamp access_token_expires_at
        +timestamp refresh_token_expires_at
        +text scope
        +text password
        +timestamp created_at
        +timestamp updated_at
    }

    class sessions {
        +text id PK
        +timestamp expires_at
        +text token UK
        +text ip_address
        +text user_agent
        +text user_id FK
        +timestamp created_at
        +timestamp updated_at
    }

    class verifications {
        +text id PK
        +text identifier
        +text value
        +timestamp expires_at
        +timestamp created_at
        +timestamp updated_at
    }

    class profiles {
        +text user_id PK, FK
        +text username UK
        +text display_name
        +text biography
        +text avatar_url
        +visibility default_visibility
        +timestamp created_at
        +timestamp updated_at
    }

    class artists {
        +text id PK
        +text name
        +text normalized_name
        +text image_url
        +timestamp created_at
        +timestamp updated_at
    }

    class venues {
        +text id PK
        +text name
        +text normalized_name
        +text city
        +text normalized_city
        +text country_code
        +text timezone
        +timestamp created_at
        +timestamp updated_at
    }

    class events {
        +text id PK
        +event_kind kind
        +text title
        +text normalized_title
        +text venue_id FK
        +timestamp starts_at
        +timestamp ends_at
        +text timezone
        +text poster_url
        +text created_by_user_id FK
        +timestamp created_at
        +timestamp updated_at
    }

    class event_artists {
        +text event_id PK, FK
        +text artist_id PK, FK
        +artist_role role
        +integer position
    }

    class user_events {
        +text id PK
        +text user_id FK
        +text event_id FK
        +entry_status status
        +visibility visibility
        +text notes
        +text favorite_moment
        +timestamp created_at
        +timestamp updated_at
    }

    users "1" *-- "0..1" profiles : owns
    users "1" *-- "0..*" accounts : links
    users "1" *-- "0..*" sessions : authenticates
    users "1" *-- "0..*" user_events : records
    users "0..1" <-- "0..*" events : created by
    venues "0..1" <-- "0..*" events : hosts
    events "1" *-- "0..*" event_artists : has
    artists "1" <-- "0..*" event_artists : features
    events "1" <-- "0..*" user_events : remembered in
```

`PK` denotes a primary key, `FK` a foreign key, and `UK` a unique key. `accounts`, `sessions`, and `verifications` follow Better Auth's SQLite contract. `event_kind`, `artist_role`, `entry_status`, and `visibility` are text values constrained by D1 checks.

### Entity Roadmap

| Entity | Purpose |
| --- | --- |
| `users` | Stable application identity |
| `accounts` | OAuth provider accounts managed by authentication |
| `sessions` | Active authenticated sessions |
| `verifications` | Short-lived authentication verification records |
| `profiles` | Username, display name, biography, avatar, and defaults |
| `follows` | Pending or accepted follower relationships |
| `blocks` | User-level visibility and interaction blocks |
| `artists` | Canonical performers or groups |
| `venues` | Physical or virtual event locations |
| `event_series` | Recurring festival or event identity |
| `events` | A dated concert or festival edition |
| `event_days` | Individual days within an event edition |
| `stages` | Named performance locations within an event |
| `performances` | Scheduled or actual sets within an event |
| `performance_artists` | Many-to-many artist participation in a performance |
| `user_events` | Status, visibility, rating, notes, and diary metadata |
| `user_event_days` | Festival days selected by a user |
| `user_performances` | Performances planned or watched by a user |
| `media` | R2 object metadata, ownership, type, and associations |
| `comments` | Comments on permitted personal entries |
| `reactions` | Lightweight reactions to permitted entries |
| `reports` | Moderation reports and status |
| `audit_events` | Security-sensitive administrative actions |

### Important Relationships

```text
event_series 1 --- many events
events 1 --- many event_days
events 1 --- many stages
events 1 --- many performances
performances many --- many artists
users 1 --- many user_events
user_events many --- 1 events
user_events 1 --- many media
user_events 1 --- many user_performances
user_performances many --- 1 performances
```

### Important Constraints

- A user has at most one personal entry per event.
- Usernames are unique after case normalization.
- A follow relationship has a unique follower and target pair.
- A user cannot follow or block themselves.
- A media item must have exactly one owner and one parent entry.
- A media performance association must belong to the same event as its parent entry.
- Event end time cannot precede event start time.
- Performance times should fall within the event unless explicitly marked as an aftershow or exception.
- Deleting a public catalog event requires merge or moderation handling when personal entries reference it.

### Indexing Priorities

- Event start time and normalized location.
- Artist and venue normalized names.
- User entry owner plus event.
- User entry visibility plus creation time.
- Follow target, follower, and status.
- Performance event, day, stage, and start time.
- Media parent entry and display order.
- Comments parent entry and creation time.

D1 charges rows read rather than returned result count. Queries must be inspected for accidental table scans as the catalog grows.

## Media Architecture

### Upload Flow

1. The browser sends media metadata to an upload-intent endpoint.
2. The Worker verifies the session, parent entry ownership, file type, file size, and remaining quota.
3. The Worker creates a pending media record and returns short-lived upload credentials.
4. The browser uploads directly to R2 instead of proxying bytes through the Worker.
5. The browser calls the completion endpoint.
6. The Worker verifies the object, marks the record ready, and enqueues any lightweight follow-up work.
7. Failed or abandoned uploads expire and are cleaned up.

### Delivery Flow

1. The browser requests media metadata through an authorized entry endpoint.
2. The Worker evaluates ownership, visibility, following, and block rules.
3. The Worker returns a short-lived media URL or authorized media response.
4. Public display images use a bounded set of optimized sizes.
5. Owners can explicitly request the original object.

### Initial Media Limits

- Default beta quota: 500 MB per user, adjustable by an administrator.
- Photo upload limit: 12 MB per file.
- Video upload limit: 100 MB and 60 seconds per file.
- Initial photo formats: JPEG, PNG, and WebP.
- Initial playback formats: browser-compatible MP4/H.264 and WebM.
- File extensions are not trusted; MIME type and file signatures are validated.
- Server-generated object keys contain random identifiers, not user filenames.

At the full 500 MB quota, 20 users could consume the complete 10 GB free R2 allowance. Quotas must be visible and enforced before opening registration broadly.

### Image Strategy

- Preserve the owner's original in private R2 storage.
- Use a small fixed set of display variants such as thumbnail, card, and full-screen.
- Prefer modern delivery formats where browser support permits.
- Strip precise location and unnecessary metadata from public derivatives.
- Use responsive `srcset`, dimensions, and lazy loading to avoid layout shift.
- Avoid generating every possible transformation combination because the Images free tier counts unique transformations.

### Video Strategy

The free beta stores and serves supported video files without universal transcoding. This has known limitations across devices and codecs.

- Do not promise playback for every phone recording format during the first beta.
- Validate duration, type, and size before upload where the browser exposes that information.
- Preserve the accepted original for the owner.
- Generate a poster image when feasible within transformation limits.
- Evaluate Cloudflare Stream when unsupported formats or adaptive streaming become a material user problem.

## Authentication and Authorization

### Authentication Plan

Better Auth runs inside the Worker at `/api/auth/*` and stores users, provider accounts, sessions, and verification records in D1. Google OAuth is the initial sign-in method. The React client reads the same-origin session, exposes sign-in and sign-out controls, and guards the private Vault, Profile, and New Entry routes.

Google is enabled only when the auth secret and both Google credentials are present. OAuth access and refresh tokens are encrypted, ID tokens are not persisted, and stateless OAuth state is stored in an encrypted cookie. The application remains available without those credentials and presents Google sign-in as unavailable. A loopback-only development secret supports signed-out development and tests; preview and production require a Wrangler-managed `BETTER_AUTH_SECRET`.

Google OAuth is preferred for the first free deployment because it avoids:

- Building custom password authentication.
- CPU-heavy password hashing under the Workers Free 10 ms CPU limit.
- Requiring a transactional email service for verification or password reset.

Later authentication methods may include passkeys, Apple sign-in, or email magic links through an external email provider.

### Authorization Rules

Authorization is enforced on the server for every protected query and mutation.

- Owners may read and edit their entries regardless of visibility.
- Accepted followers may read `followers` entries unless either user blocked the other.
- Anyone may read `public` entries unless blocked policy requires otherwise.
- Only entry owners may attach or remove media.
- Catalog editors may correct shared event data without changing personal entries.
- Moderation access is explicit, audited, and kept separate from normal user privileges.
- The client interface is not considered a security boundary.

Reusable authorization functions should be tested against all visibility, follow, and block combinations.

## API Design

The initial API will use JSON under `/api/v1`. Routes are illustrative rather than final.

```text
GET    /api/v1/me
GET    /api/v1/profiles/:username
POST   /api/v1/profiles/:username/follow
DELETE /api/v1/profiles/:username/follow

GET    /api/v1/events
POST   /api/v1/events
GET    /api/v1/events/:eventId
GET    /api/v1/events/:eventId/schedule

PUT    /api/v1/events/:eventId/entry
GET    /api/v1/events/:eventId/entry
DELETE /api/v1/events/:eventId/entry

PUT    /api/v1/entries/:entryId/performances/:performanceId
DELETE /api/v1/entries/:entryId/performances/:performanceId

POST   /api/v1/entries/:entryId/media/uploads
POST   /api/v1/media/:mediaId/complete
DELETE /api/v1/media/:mediaId

GET    /api/v1/feed
POST   /api/v1/entries/:entryId/reactions
POST   /api/v1/entries/:entryId/comments
POST   /api/v1/reports
```

### API Conventions

- Validate request bodies, path values, and query strings with Zod.
- Return stable machine-readable error codes alongside safe messages.
- Use cursor pagination rather than offset pagination for feeds and timelines.
- Use idempotency keys for upload initialization and other retry-prone mutations.
- Apply request size limits before parsing bodies.
- Keep secrets and raw storage keys out of client-visible responses.
- Version the API before external consumers depend on it.

## Security, Safety, and Moderation

### Security Baseline

- Store secrets with Wrangler secrets, never in the repository.
- Keep R2 buckets private.
- Use short-lived upload and media access permissions.
- Restrict R2 CORS to known application origins.
- Set secure, HTTP-only, same-site session cookies.
- Protect state-changing requests against cross-site request forgery.
- Apply a strict Content Security Policy.
- Rate-limit sign-in, follow, comment, report, and upload-intent endpoints.
- Use Turnstile when automated abuse is likely.
- Validate file signatures and never trust a filename or browser MIME type alone.
- Record security-sensitive moderation and account actions.
- Avoid logging tokens, private notes, media URLs, or personal location data.

### Social Safety

- Blocking immediately hides both users from one another where practical.
- Reports support users, entries, comments, events, and media.
- A reporting user receives confirmation without exposing moderator details.
- Public launch requires a documented moderation workflow and response policy.
- Public uploads must have a clear content policy.
- Users may upload only content they have the right to store and share.
- Tagged people are not publicly associated without consent.

### Privacy and Data Rights

- Collect only data needed for product behavior.
- Future event visibility is conservative by default.
- Original EXIF data is not exposed to public viewers.
- Users can export diary metadata and original media.
- Account deletion revokes access immediately and schedules object deletion.
- Backups and delayed deletion behavior must be documented accurately.
- Privacy policy and terms are required before public registration.
- European users require GDPR-aware access, export, correction, and deletion flows.

## Accessibility and Performance

### Accessibility Requirements

- Target WCAG 2.2 AA for core flows.
- Preserve visible keyboard focus.
- Provide keyboard access to dialogs, menus, uploads, and schedule controls.
- Provide text alternatives for meaningful images.
- Caption user videos when captions are supplied; investigate assisted captioning later.
- Never rely on color alone for attendance, conflict, privacy, or upload status.
- Announce upload progress and errors to assistive technology.
- Provide a list alternative for visually complex festival schedules.
- Maintain readable contrast in the dark theme.
- Respect reduced motion and browser text scaling.

### Performance Requirements

- Keep the initial route bundle small through route-level code splitting.
- Serve static assets with immutable hashed filenames.
- Lazy-load media below the viewport.
- Use explicit image dimensions to prevent layout shift.
- Paginate feeds, comments, and profile timelines.
- Avoid loading original media for grid or feed views.
- Keep Worker handlers below free-plan CPU limits.
- Add database indexes based on measured queries.
- Test on constrained mobile networks, not only desktop broadband.

### Initial Performance Targets

- Largest Contentful Paint under 2.5 seconds at the 75th percentile for public entry pages.
- Cumulative Layout Shift below 0.1.
- Interaction to Next Paint below 200 milliseconds for common controls.
- API read responses under 500 milliseconds at the 95th percentile during beta, excluding media transfer.
- A usable upload experience on a slow 4G connection with resumable recovery where practical.

## Product Analytics

Analytics should measure whether Afterset helps users preserve and revisit meaningful memories. It should not maximize empty feed engagement.

### Activation Event

A new user becomes activated when they:

1. Create or claim their first event entry.
2. Set its privacy level.
3. Add a note, rating, performance selection, or media item.

### North-Star Metric

Meaningful live-music entries created or revisited per active user each month.

### Supporting Metrics

- Percentage of sign-ups that create a first entry.
- Time required to log a previous concert.
- Percentage of entries containing media or notes.
- Number of historical events added in the first week.
- Percentage of entries using each privacy level.
- Upload success and failure rates by device and format.
- Festival users who record at least one individual performance.
- Thirty-day return rate.
- Number of users who revisit an entry older than six months.
- Reports per 1,000 public entries.
- Storage used per active user.

Sensitive private-entry contents should never be copied into analytics payloads.

## Delivery Roadmap

### Phase 0: Foundation

- Initialize React, TypeScript, Vite, and the Cloudflare Vite integration.
- Install Tailwind CSS and initialize shadcn/ui.
- Establish theme tokens and responsive application shell.
- Configure Worker environments for local, preview, and production.
- Configure D1 migrations and Drizzle.
- Add automated formatting, linting, tests, and deployment checks.

### Phase 1: Private Concert Diary

- Add Google authentication and profile setup.
- Build artist, venue, and event catalog basics.
- Add concert creation and search.
- Add personal statuses, ratings, notes, and privacy.
- Build the personal chronological timeline.
- Verify private data cannot be read by another account.

### Phase 2: Media Vault

- Create private R2 storage and upload intents.
- Add direct browser uploads with progress and failure recovery.
- Add photo galleries and supported video playback.
- Add owner downloads and deletion.
- Enforce storage quotas.
- Add image variants and metadata protection.

### Phase 3: Festival Support

- Add event series and festival editions.
- Add days, stages, performances, and lineup management.
- Build mobile schedule and accessible list views.
- Add planned and watched performance tracking.
- Add performance-level media association and festival recaps.

### Phase 4: Social Beta

- Add following and private-profile requests.
- Add the visibility-aware feed.
- Add reactions and comments.
- Add public sharing pages.
- Add blocking and reporting.
- Test every privacy transition and social edge case.

### Phase 5: Beta Hardening

- Add account export and deletion jobs.
- Add usage dashboards and storage alerts.
- Complete accessibility testing.
- Complete mobile and slow-network testing.
- Document content, privacy, moderation, and retention policies.
- Invite the first controlled group of testers.

## MVP Acceptance Criteria

The MVP is ready for controlled beta testing when all of the following are true:

- A user can authenticate and complete a profile.
- A user can find or create a concert.
- A user can find or create a multi-day festival with stages and performances.
- A user can mark an event `interested`, `going`, or `attended`.
- A user can choose `private`, `followers`, or `public` per entry.
- A festival attendee can record specific days and performances.
- A user can upload, view, download, and delete supported media.
- Private media cannot be accessed by an unauthorized user or an expired URL.
- A user can browse their concert history chronologically.
- A user can follow another user and see only permitted entries.
- A user can block and report another user.
- A user can export and delete their account.
- Core flows pass keyboard and screen-reader checks.
- Core flows work at supported mobile and desktop widths.
- Automated tests cover the complete privacy authorization matrix.
- Storage and request usage can be observed before limits are reached.

## Risks and Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Video rapidly consumes free storage | Beta cannot remain free | Enforce quotas and short-video limits; monitor R2 usage |
| Phone codecs do not play consistently | Some uploads cannot be viewed everywhere | Publish supported formats and evaluate Stream when justified |
| Incorrect privacy authorization | Serious user trust and safety failure | Centralize policies and test every role and visibility combination |
| Event duplicates fragment memories | Search and social context become unreliable | Normalize search and provide event merge moderation |
| Festival schedules change | Historical records become inaccurate | Preserve scheduled and actual state with cancellation support |
| D1 feed queries scan too many rows | Free limits and latency degrade | Add targeted indexes, cursor pagination, and query monitoring |
| Public user media creates moderation load | Safety and legal risk increase | Controlled beta, reporting, blocking, quotas, and clear policy |
| A generic component-library appearance weakens the brand | Product feels interchangeable | Customize shadcn components through Afterset tokens and motifs |
| OAuth-only access excludes some users | Reduced adoption | Add passkeys or magic links after validating the initial product |
| External event APIs change or restrict usage | Catalog imports become unreliable | Preserve provider IDs and provenance; support user-created records |

## Planned Project Structure

The initial application should remain a single deployable project rather than a premature monorepo.

```text
afterset/
|-- public/                 # Static public assets
|-- src/
|   |-- app/                # React application
|   |   |-- components/     # Product components
|   |   |-- features/       # Feature-focused UI and state
|   |   |-- routes/         # Route components
|   |   `-- lib/            # Browser utilities and API client
|   |-- components/ui/      # shadcn/ui component source
|   |-- worker/             # Hono Worker entry and API routes
|   |   |-- middleware/     # Authentication, validation, and policies
|   |   |-- routes/         # API route handlers
|   |   `-- services/       # D1, R2, queue, and domain operations
|   |-- db/                 # Drizzle schema and query modules
|   |-- shared/             # Shared types, schemas, and constants
|   `-- styles.css           # Tailwind import and global theme tokens only
|-- drizzle/                # Generated SQL migrations
|-- tests/                  # Integration and end-to-end tests
|-- components.json         # shadcn/ui configuration
|-- drizzle.config.ts
|-- vite.config.ts
|-- wrangler.jsonc
`-- package.json
```

Feature code should remain colocated until a clear reusable boundary appears.

## Engineering Principles

- Prefer the smallest correct implementation.
- Keep privacy decisions explicit in types, database queries, and tests.
- Do not implement custom cryptography or password storage.
- Do not proxy large media uploads through the Worker.
- Keep R2 object bytes separate from D1 metadata.
- Use database transactions where partial state would violate ownership or privacy.
- Validate data at every external boundary.
- Use Tailwind utilities instead of plain component CSS.
- Keep shadcn/ui components editable and aligned with the Afterset design system.
- Add abstractions only when they remove demonstrated duplication or risk.
- Measure D1 row scans and R2 usage rather than guessing.
- Treat deletion, export, moderation, and accessibility as product features.
- Keep preview and production resources separate.
- Never commit Cloudflare credentials, OAuth secrets, or generated local data.

## Key Decisions

The following decisions are accepted for the initial implementation:

- Product name: **Afterset**.
- Tagline: **Your live music, remembered.**
- Product mode: private diary and social network together.
- Privacy granularity: per event entry.
- Entry visibility levels: `private`, `followers`, and `public`.
- Festival support: first-class in the core data model.
- Frontend: React with TypeScript and Vite.
- Styling: Tailwind CSS, not plain component CSS.
- Component system: shadcn/ui customized for the Afterset identity.
- Runtime and hosting: Cloudflare Workers with Static Assets.
- Primary database: Cloudflare D1.
- Media storage: private Cloudflare R2.
- Initial authentication: Better Auth with Google OAuth.
- Initial platform: responsive web application.
- Initial audience: controlled beta with strict media quotas.

### Decisions Still Open

- Final supported upload formats after testing common phones.
- Whether public entries from otherwise private profiles require an extra confirmation.
- Initial event catalog source and geographic launch region.
- Whether comments belong in the first beta or immediately after it.
- Exact rating scale and whether ratings are visible independently of notes.
- Whether users can create custom private events that never enter the public catalog.
- Retention period for incomplete uploads and account export archives.

## Development

Phase 0 is a single Vite project that builds the React client and Hono Worker together for Cloudflare Workers with Static Assets. Local development runs both through the Cloudflare Vite plugin so Worker code executes in `workerd` rather than a Node.js API shim.

### Prerequisites

- Node.js 22 or later. CI currently uses Node.js 24.
- pnpm 12.3.4, preferably enabled through Corepack.
- A Cloudflare account is not required for local development or tests.

### Installation

```sh
corepack enable
pnpm install
```

`APP_ENV` and the local D1 binding are declared in `wrangler.jsonc`. Google authentication uses the ignored `.dev.vars` values documented in `.env.example`; deployed values must use Wrangler secrets. Without local OAuth credentials, the application runs signed out and disables Google sign-in.

### Local Development

```sh
pnpm dev
```

The application is available at the URL printed by Vite. The same origin serves the typed health endpoint at `/api/health`.

### Google Authentication

Local Google OAuth requires `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`, and `GOOGLE_CLIENT_SECRET` in `.dev.vars`. Generate the Better Auth secret from at least 32 random bytes. Register the following authorized redirect URIs in the Google OAuth web client:

```text
http://localhost:5173/api/auth/callback/google
https://afterset-preview.franciscaportugal2005.workers.dev/api/auth/callback/google
```

Set preview bindings interactively without placing their values in shell history or the repository:

```sh
pnpm exec wrangler secret put BETTER_AUTH_SECRET --config wrangler.jsonc --env preview
pnpm exec wrangler secret put GOOGLE_CLIENT_ID --config wrangler.jsonc --env preview
pnpm exec wrangler secret put GOOGLE_CLIENT_SECRET --config wrangler.jsonc --env preview
```

The non-secret preview base URL is committed as `BETTER_AUTH_URL` in `wrangler.jsonc`. Production must use its final application origin and matching Google redirect URI before deployment.

To inspect the production build in the local Workers runtime:

```sh
pnpm build
pnpm preview
```

### Quality Commands

| Command | Purpose |
| --- | --- |
| `pnpm format` | Format supported project files with Prettier |
| `pnpm format:check` | Verify formatting without writing files |
| `pnpm lint` | Run ESLint across browser, Worker, tooling, and tests |
| `pnpm typecheck` | Regenerate config-matched Worker types and check all TypeScript projects |
| `pnpm test` | Run Worker unit tests in Cloudflare's Vitest integration |
| `pnpm test:e2e` | Run Playwright smoke tests on desktop and mobile Chromium |
| `pnpm build` | Build the Worker and hashed static client assets |

Install the Playwright browser once on a new machine with `pnpm exec playwright install chromium`. CI uses `pnpm exec playwright install --with-deps chromium`.

### D1 and Drizzle

`drizzle.config.ts` targets D1's SQLite dialect and writes generated SQL to `drizzle/`. The Phase 1 schema defines Better Auth users, accounts, sessions, and verifications alongside profiles, artists, venues, events, event artists, and personal event entries. D1 enforces decided status, visibility, ownership, uniqueness, normalization, date-order, and auth-cascade rules. Ratings remain deferred until the open rating-scale decision is resolved.

```sh
pnpm db:generate
pnpm db:migrate:local
```

The local command uses Wrangler's local D1 state under `.wrangler/` and does not contact Cloudflare. Preview and production migration scripts use remote, environment-specific databases:

```sh
pnpm db:migrate:preview
pnpm db:migrate:production
```

### Cloudflare Environments

`wrangler.jsonc` defines three isolated configurations:

- The top-level `local` configuration for development and tests.
- The `preview` environment, deployed as a separate preview Worker and D1 database.
- The `production` environment, deployed as a separate production Worker and D1 database.

The current Phase 1 foundation preview is available at [afterset-preview.franciscaportugal2005.workers.dev](https://afterset-preview.franciscaportugal2005.workers.dev). The auth schema, session endpoint, and private-route guards are active; Google sign-in remains disabled until its provider credentials are configured.

The preview environment uses the provisioned `afterset-preview` D1 database with all current migrations applied. Local and production D1 IDs remain explicit `REPLACE_WITH_...` placeholders. D1 database and Cloudflare account IDs are non-secret resource identifiers; credentials and API tokens remain outside the repository.

Before the first production deployment:

1. Authenticate Wrangler interactively or provide a scoped `CLOUDFLARE_API_TOKEN` outside the repository.
2. Create the separate `afterset-production` D1 database.
3. Replace only the production D1 placeholder ID in `wrangler.jsonc`.
4. Run `pnpm typecheck` and the appropriate remote migration command.
5. Deploy with `pnpm deploy:production`.

Deployment is deliberately absent from CI. `.github/workflows/ci.yml` performs formatting, linting, type checking, unit tests, build verification, and browser tests without requiring Cloudflare credentials or creating billable resources.

### Foundation Decisions

- Static assets and `/api/*` are deployed from one Worker project and share an origin.
- SPA navigation falls back to `index.html`; `/api/*` explicitly runs the Worker first.
- Cloudflare runtime and binding declarations are generated from `wrangler.jsonc` during type checking instead of maintaining handwritten runtime types.
- Browser, Worker, Node tooling, Worker tests, and browser tests use separate TypeScript projects.
- Frontend routes are lazy-loaded, and the global stylesheet contains only Tailwind imports, fonts, tokens, and essential defaults.
- The restrained dark visual direction uses quiet surfaces, one primary accent, generous spacing, and concert-poster typography only where it adds hierarchy.

## References

- [Cloudflare Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)
- [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)
- [Cloudflare D1](https://developers.cloudflare.com/d1/)
- [Cloudflare R2 pricing](https://developers.cloudflare.com/r2/pricing/)
- [Cloudflare Images pricing](https://developers.cloudflare.com/images/pricing/)
- [Cloudflare Queues](https://developers.cloudflare.com/queues/)
- [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/)
- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Hono](https://hono.dev/)
- [Drizzle ORM](https://orm.drizzle.team/)
- [Better Auth](https://www.better-auth.com/)

---

Afterset should make every live show feel findable again, whether it is kept entirely private or shared with the people who made it memorable.
