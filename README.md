# Info API

A simple Express + TypeScript backend for the Info application.

## Setup

Install dependencies:
```bash
yarn install
```

## Development

Run the development server:
```bash
yarn run dev
```

The server will start on `http://localhost:3001`

## Endpoints

### General
- `GET /` - Root endpoint with API information
- `GET /health` - Health check endpoint

### Search
- `GET /api/search` - Search markets, events, tags, and profiles
  - Query params (required): `q` (search query)
  - Query params (optional): `cache`, `events_status`, `limit_per_type`, `page`, `events_tag[]`, `keep_closed_markets`, `sort`, `ascending`, `search_tags` (default: true), `search_profiles` (default: false), `recurrence`, `exclude_tag_id[]`, `optimized`

### Price History (CLOB API)
- `GET /api/prices-history` - Get historical price data for market charts
  - Query params (required): `market` (CLOB token ID from market's `clobTokenIds`)
  - Query params (optional): `interval` (1m/1h/6h/1d/1w/max), `fidelity` (resolution in minutes), `startTs` (Unix timestamp), `endTs` (Unix timestamp)
  - Returns array of `{t: timestamp, p: price}` objects perfect for charting

### Sports
- `GET /api/sports` - Get sports metadata information (images, resolution sources, tags, series)
  - Returns comprehensive sport configuration data used throughout the platform
- `GET /api/teams` - List sports teams
  - Query params: `limit`, `offset`, `order`, `ascending`, `league[]`, `name[]`, `abbreviation[]`

### Events (Recommended)
- `GET /api/events` - List all events (contains markets)
  - Query params: `limit` (default: 10), `offset` (default: 0), `closed` (default: false), `order` (default: id), `ascending` (default: false), `tag_id`, `related_tags`, `exclude_tag_id`
- `GET /api/events/slug/:slug` - Get event by slug (RECOMMENDED)
- `GET /api/events/:id` - Get event by ID

### Markets
- `GET /api/markets` - List Polymarket markets with comprehensive filtering
  - Query params: `limit` (default: 10), `offset` (default: 0), `closed` (default: false), `order`, `ascending`, `tag_id`, `related_tags`, `exclude_tag_id`
- `GET /api/markets/slug/:slug` - Get market by slug (RECOMMENDED)
  - Query params: `include_tag` (default: false)
- `GET /api/markets/:id` - Get detailed information about a specific market by ID
  - Query params: `include_tag` (default: false)

### Tags
- `GET /api/tags` - List all Polymarket tags
  - Query params: `limit` (default: 20), `offset` (default: 0), `order`, `ascending` (default: true), `include_template` (default: false), `is_carousel`
- `GET /api/tags/:id` - Get a specific tag by ID
  - Query params: `include_template` (default: false)
- `GET /api/tags/slug/:slug` - Get a specific tag by slug
  - Query params: `include_template` (default: false)
- `GET /api/tags/:id/related-tags` - Get related tag relationships by tag ID
  - Query params: `omit_empty` (default: false), `status` (active|closed|all)
- `GET /api/tags/slug/:slug/related-tags` - Get related tag relationships by tag slug
  - Query params: `omit_empty` (default: false), `status` (active|closed|all)
- `GET /api/tags/:id/related-tags/tags` - Get full tag objects related to a tag by ID
  - Query params: `omit_empty` (default: false), `status` (active|closed|all)
- `GET /api/tags/slug/:slug/related-tags/tags` - Get full tag objects related to a tag by slug
  - Query params: `omit_empty` (default: false), `status` (active|closed|all)

## Build

Build for production:
```bash
yarn run build
```

Run production build:
```bash
yarn start
```

