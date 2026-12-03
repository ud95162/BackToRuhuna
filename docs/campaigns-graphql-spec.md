# Back to Ruhuna: Campaigns GraphQL API Spec

For the Laravel / GraphQL team. This describes the data the website (Next.js) needs for **Campaigns**, and the format we expect it in.

## 1. Where campaigns appear

| Page | What we need |
|---|---|
| Home page, "Campaigns" section | A short list (3 to 6) of featured campaigns as cards |
| Campaign detail page (`/campaigns/{slug}`) | Full details of one campaign |
| Campaigns listing page (future) | Paginated list, filterable by status |

Each card currently shows: image, title, short text, amount raised, target, progress %, status badge.

## 2. Formatting rules (important)

- **Money: send raw numbers, not formatted strings.** Send `2400000`, not `"LKR 2.4M"`. The website does the formatting.
- **Percent: do not send.** The website calculates `raised / target`. (We expose `percentFunded` as an optional convenience; it must be consistent with the two amounts.)
- **Currency:** ISO code string (`"LKR"`).
- **Dates:** ISO 8601 strings in UTC, for example `2026-03-31T23:59:59Z`.
- **Images:** a full absolute HTTPS URL plus alt text. Please do not send relative paths.
- **Slug:** unique, lowercase, hyphenated, stable. It is used in URLs.
- **Only published campaigns** are returned to the public API (no drafts).
- **Field names:** camelCase, per GraphQL convention.

## 3. Schema (SDL)

```graphql
scalar DateTime   # ISO 8601, e.g. "2026-03-31T23:59:59Z"

enum CampaignStatus {
  ACTIVE    # open for donations
  ENDING    # open, closing soon (see note below)
  FUNDED    # target reached / closed successfully
  CLOSED    # ended without reaching the target (not shown as "active")
}

type Image {
  url: String!         # absolute https URL
  alt: String!         # accessibility text
  width: Int           # optional, pixels
  height: Int          # optional, pixels
}

type Money {
  amount: Float!       # raw number, e.g. 2400000
  currency: String!    # ISO 4217, e.g. "LKR"
}

type Campaign {
  id: ID!
  slug: String!
  title: String!
  summary: String!            # short text for cards, max ~160 chars, plain text
  description: String         # full text for the detail page (Markdown or HTML, tell us which)
  status: CampaignStatus!
  raised: Money!
  target: Money!
  percentFunded: Int!         # 0..100, floor(raised / target * 100), may exceed 100 if over-funded
  donorCount: Int             # optional
  startsAt: DateTime
  endsAt: DateTime            # used to compute "days left"
  coverImage: Image!
  gallery: [Image!]           # optional, detail page
  donateUrl: String           # link or route to the donation page
  createdAt: DateTime!
  updatedAt: DateTime!
}

type PageInfo {
  total: Int!
  currentPage: Int!
  lastPage: Int!
  perPage: Int!
  hasMorePages: Boolean!
}

type CampaignPaginator {
  data: [Campaign!]!
  paginatorInfo: PageInfo!
}

type Query {
  # List, paginated; newest first unless orderBy given
  campaigns(
    status: CampaignStatus
    featured: Boolean          # true = only campaigns flagged for the home page
    page: Int = 1
    perPage: Int = 12          # max 50
  ): CampaignPaginator!

  # Single campaign for the detail page
  campaign(slug: String!): Campaign   # null if not found / not published
}
```

> If you use **Lighthouse** (the usual Laravel GraphQL package), the `paginatorInfo` shape above matches its default `@paginate` output. Any equivalent pagination shape is fine if you tell us.

### Status rules (please confirm)
- `FUNDED` when `raised >= target`.
- `ENDING` when still open and `endsAt` is within 14 days **or** the team marks it manually. Tell us which rule you use.
- `CLOSED` when `endsAt` has passed and the target was not reached.

## 4. Example queries

**Home page (featured cards):**
```graphql
query HomeCampaigns {
  campaigns(featured: true, perPage: 3) {
    data {
      id
      slug
      title
      summary
      status
      raised { amount currency }
      target { amount currency }
      percentFunded
      endsAt
      coverImage { url alt }
    }
  }
}
```

**Detail page:**
```graphql
query CampaignDetail($slug: String!) {
  campaign(slug: $slug) {
    id
    slug
    title
    summary
    description
    status
    raised { amount currency }
    target { amount currency }
    percentFunded
    donorCount
    startsAt
    endsAt
    donateUrl
    coverImage { url alt width height }
    gallery { url alt }
  }
}
```

## 5. Example response

```json
{
  "data": {
    "campaigns": {
      "data": [
        {
          "id": "1",
          "slug": "science-library-renewal",
          "title": "Science Library Renewal",
          "summary": "New reading spaces, digital journals and research databases for undergraduates and postgraduate researchers.",
          "status": "ACTIVE",
          "raised": { "amount": 2400000, "currency": "LKR" },
          "target": { "amount": 3500000, "currency": "LKR" },
          "percentFunded": 69,
          "endsAt": "2026-12-31T23:59:59Z",
          "coverImage": {
            "url": "https://api.backtoruhuna.lk/storage/campaigns/science-library.jpg",
            "alt": "Faculty building on the Wellamadama campus"
          }
        },
        {
          "id": "2",
          "slug": "laboratory-equipment-fund",
          "title": "Laboratory Equipment Fund",
          "summary": "Modern instruments for chemistry, physics and molecular biology teaching laboratories.",
          "status": "ENDING",
          "raised": { "amount": 1100000, "currency": "LKR" },
          "target": { "amount": 4000000, "currency": "LKR" },
          "percentFunded": 27,
          "endsAt": "2026-12-15T23:59:59Z",
          "coverImage": {
            "url": "https://api.backtoruhuna.lk/storage/campaigns/lab-equipment.jpg",
            "alt": "Aerial view of the campus beside the sea"
          }
        },
        {
          "id": "3",
          "slug": "first-year-bursary",
          "title": "First-Year Bursary",
          "summary": "Helping students from rural Southern Province families settle into their first year at Wellamadama.",
          "status": "FUNDED",
          "raised": { "amount": 1500000, "currency": "LKR" },
          "target": { "amount": 1500000, "currency": "LKR" },
          "percentFunded": 100,
          "endsAt": "2026-06-30T23:59:59Z",
          "coverImage": {
            "url": "https://api.backtoruhuna.lk/storage/campaigns/first-year-bursary.jpg",
            "alt": "Red-roofed buildings around the quadrangle"
          }
        }
      ]
    }
  }
}
```

(The sample values come from our current placeholder content. Dates are examples.)

## 6. Suggested Laravel table (for reference only)

| Column | Type | Notes |
|---|---|---|
| id | bigint | PK |
| slug | string, unique | |
| title | string | |
| summary | string(200) | |
| description | text, nullable | |
| status | enum / derived | see status rules |
| raised_amount | decimal(14,2) | or computed from donations |
| target_amount | decimal(14,2) | |
| currency | char(3) | default `LKR` |
| donor_count | unsigned int, nullable | |
| starts_at / ends_at | timestamp, nullable | |
| is_featured | boolean | home page flag |
| is_published | boolean | public API returns only `true` |
| cover_image_path / cover_image_alt | string | |
| created_at / updated_at | timestamps | |

## 7. Non-functional requests

- **Endpoint:** one public GraphQL URL, e.g. `https://api.backtoruhuna.lk/graphql`. Read-only queries need no login. If a token is required, tell us how to get it (we will keep it server-side only).
- **CORS:** not needed if we call from the Next.js server; if browser calls are planned, allow our site origin.
- **Caching:** please send `Cache-Control` headers or tell us a sensible revalidation time. We plan to revalidate roughly every 60 seconds.
- **Errors:** use standard GraphQL `errors`. `campaign(slug)` returns `null` for unknown or unpublished slugs, not an error.
- **Staging environment** with sample data so we can build against it before launch.

## 8. Questions for the Laravel team

1. Is `raised` stored, or computed from the donation records? Does it include pending or offline donations?
2. Is `description` Markdown or HTML?
3. Is "ENDING" automatic (date rule) or set manually?
4. Which pagination style does your GraphQL package produce (Lighthouse default or custom)?
5. Will donations be handled by this API too (a `donate` mutation), or by a separate payment page?
6. Do we need other types from the same API (scholarships, members, stats)? If yes, we will send a similar spec.
