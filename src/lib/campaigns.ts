import "server-only";
import { campaigns as sampleCampaigns, type Campaign } from "@/lib/content";

/**
 * Campaigns data layer.
 *
 * Loads campaigns from the Laravel GraphQL API (see docs/campaigns-graphql-spec.md).
 * If the API is not configured, unreachable or returns bad data, the sample
 * campaigns from content.ts are used so the site never breaks.
 */

const API_URL = process.env.GRAPHQL_API_URL;
const API_TOKEN = process.env.GRAPHQL_API_TOKEN; // optional, server-side only
const REVALIDATE_SECONDS = 60;

type ApiMoney = { amount: number; currency: string };
type ApiImage = { url: string; alt: string };
type ApiStatus = "ACTIVE" | "ENDING" | "FUNDED" | "CLOSED";
type ApiCampaign = {
  slug: string;
  title: string;
  summary: string;
  status: ApiStatus;
  raised: ApiMoney;
  target: ApiMoney;
  percentFunded: number;
  coverImage: ApiImage;
};
type ApiCampaignDetail = ApiCampaign & {
  description?: string | null;
  donorCount?: number | null;
  startsAt?: string | null;
  endsAt?: string | null;
  donateUrl?: string | null;
  gallery?: ApiImage[] | null;
};

/** Card data plus the extra fields used on the detail page. */
export type CampaignDetail = Campaign & {
  description?: string;
  donorCount?: number;
  endsAt?: string;
  daysLeft?: number;
  donateUrl?: string;
  gallery: { src: string; alt: string }[];
};

export type CampaignPage = {
  campaigns: Campaign[];
  currentPage: number;
  lastPage: number;
};

const CARD_FIELDS = `
  slug title summary status
  raised { amount currency }
  target { amount currency }
  percentFunded
  coverImage { url alt }
`;

const FEATURED_QUERY = `
  query FeaturedCampaigns($perPage: Int!) {
    campaigns(featured: true, perPage: $perPage) { data { ${CARD_FIELDS} } }
  }
`;

const LIST_QUERY = `
  query Campaigns($page: Int!, $perPage: Int!, $status: CampaignStatus) {
    campaigns(page: $page, perPage: $perPage, status: $status) {
      data { ${CARD_FIELDS} }
      paginatorInfo { currentPage lastPage }
    }
  }
`;

const DETAIL_QUERY = `
  query CampaignDetail($slug: String!) {
    campaign(slug: $slug) {
      ${CARD_FIELDS}
      description donorCount startsAt endsAt donateUrl
      gallery { url alt }
    }
  }
`;

const SLUGS_QUERY = `query CampaignSlugs { campaigns(perPage: 50) { data { slug } } }`;

/** 2400000 -> "LKR 2.4M", 850000 -> "LKR 850K", 1500 -> "LKR 1,500" */
export function formatMoney({ amount, currency }: ApiMoney): string {
  const trim = (n: number) => String(Math.round(n * 10) / 10);
  if (amount >= 1_000_000) return `${currency} ${trim(amount / 1_000_000)}M`;
  if (amount >= 100_000) return `${currency} ${trim(amount / 1_000)}K`;
  return `${currency} ${Math.round(amount).toLocaleString("en-US")}`;
}

const statusMap: Record<ApiStatus, Campaign["status"]> = {
  ACTIVE: "active",
  ENDING: "ending",
  FUNDED: "funded",
  CLOSED: "closed",
};

function toCampaign(a: ApiCampaign): Campaign {
  const percent = a.target.amount > 0 ? Math.floor((a.raised.amount / a.target.amount) * 100) : a.percentFunded;
  return {
    slug: a.slug,
    title: a.title,
    text: a.summary,
    raised: formatMoney(a.raised),
    target: formatMoney(a.target),
    percent,
    status: statusMap[a.status] ?? "active",
    image: a.coverImage.url,
    imageAlt: a.coverImage.alt,
  };
}

function toDetail(a: ApiCampaignDetail): CampaignDetail {
  const daysLeft = a.endsAt ? Math.ceil((new Date(a.endsAt).getTime() - Date.now()) / 86_400_000) : undefined;
  return {
    ...toCampaign(a),
    description: a.description ?? undefined,
    donorCount: a.donorCount ?? undefined,
    endsAt: a.endsAt ?? undefined,
    daysLeft: daysLeft !== undefined && daysLeft >= 0 ? daysLeft : undefined,
    donateUrl: a.donateUrl ?? undefined,
    gallery: (a.gallery ?? []).map((g) => ({ src: g.url, alt: g.alt })),
  };
}

async function gql<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const res = await fetch(API_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(API_TOKEN ? { Authorization: `Bearer ${API_TOKEN}` } : {}),
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = (await res.json()) as { data?: T; errors?: { message: string }[] };
  if (json.errors?.length) throw new Error(json.errors[0].message);
  if (!json.data) throw new Error("Unexpected response shape");
  return json.data;
}

// ---------------------------------------------------------------- sample data

function sampleDetail(c: Campaign): CampaignDetail {
  return {
    ...c,
    description: `${c.text}\n\nThis is sample content. Full campaign details will appear here once the campaigns API is connected.`,
    gallery: [],
  };
}

// ---------------------------------------------------------------------- public

export async function getFeaturedCampaigns(limit = 3): Promise<Campaign[]> {
  if (!API_URL) return sampleCampaigns.slice(0, limit);
  try {
    const d = await gql<{ campaigns: { data: ApiCampaign[] } }>(FEATURED_QUERY, { perPage: limit });
    return d.campaigns.data.map(toCampaign);
  } catch (err) {
    console.error("[campaigns] featured failed, using sample data:", err);
    return sampleCampaigns.slice(0, limit);
  }
}

export async function getCampaigns(opts: { page?: number; perPage?: number; status?: ApiStatus } = {}): Promise<CampaignPage> {
  const { page = 1, perPage = 9, status } = opts;
  const sample = (): CampaignPage => {
    const filtered = status ? sampleCampaigns.filter((c) => c.status === statusMap[status]) : sampleCampaigns;
    return {
      campaigns: filtered.slice((page - 1) * perPage, page * perPage),
      currentPage: page,
      lastPage: Math.max(1, Math.ceil(filtered.length / perPage)),
    };
  };
  if (!API_URL) return sample();
  try {
    const d = await gql<{ campaigns: { data: ApiCampaign[]; paginatorInfo: { currentPage: number; lastPage: number } } }>(
      LIST_QUERY,
      { page, perPage, status: status ?? null },
    );
    return {
      campaigns: d.campaigns.data.map(toCampaign),
      currentPage: d.campaigns.paginatorInfo.currentPage,
      lastPage: d.campaigns.paginatorInfo.lastPage,
    };
  } catch (err) {
    console.error("[campaigns] list failed, using sample data:", err);
    return sample();
  }
}

/** Returns null when the campaign does not exist (page should 404). */
export async function getCampaignBySlug(slug: string): Promise<CampaignDetail | null> {
  const fromSample = () => {
    const c = sampleCampaigns.find((x) => x.slug === slug);
    return c ? sampleDetail(c) : null;
  };
  if (!API_URL) return fromSample();
  try {
    const d = await gql<{ campaign: ApiCampaignDetail | null }>(DETAIL_QUERY, { slug });
    return d.campaign ? toDetail(d.campaign) : null;
  } catch (err) {
    console.error("[campaigns] detail failed, using sample data:", err);
    return fromSample();
  }
}

export async function getCampaignSlugs(): Promise<string[]> {
  if (!API_URL) return sampleCampaigns.map((c) => c.slug);
  try {
    const d = await gql<{ campaigns: { data: { slug: string }[] } }>(SLUGS_QUERY);
    return d.campaigns.data.map((c) => c.slug);
  } catch {
    return sampleCampaigns.map((c) => c.slug);
  }
}
