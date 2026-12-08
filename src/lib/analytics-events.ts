// Small, reusable GA4 event-tracking helper. Every conversion event on the
// site must be one of ANALYTICS_EVENTS below — no ad-hoc event names, no new
// analytics provider, no separate gtag snippet (the one script tag lives in
// src/components/Analytics.astro). trackEvent() is a no-op whenever gtag
// isn't available (e.g. blocked by an ad blocker, or during a unit test with
// no window), so callers never need to guard against that themselves.

export const ANALYTICS_EVENTS = [
	"calculator_started",
	"calculator_completed",
	"locality_guide_viewed",
	"official_source_clicked",
	"blog_article_viewed",
	"search_used",
	"permit_guide_clicked",
	"external_partner_clicked",
	"faq_expanded",
	"pro_interest_clicked",
	"page_not_found",
	"affiliate_cta_viewed",
	"affiliate_cta_clicked",
	"cpl_cta_viewed",
	"cpl_cta_exposed",
	"cpl_cta_clicked",
	"quick_answer_viewed",
	"quick_answer_intent_selected",
	"pay_per_call_cta_viewed",
	"pay_per_call_clicked",
	"internal_resource_clicked",
	"organizer_checkout_clicked",
	// A completed Permit Path check. Categorical project facts only (stage,
	// project type, pathway kind, open-item count) — never the locality.
	"permit_path_checked",
	// The California permit data CSV download link was clicked (no params).
	"permit_data_downloaded",
] as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[number];

export type AnalyticsEventParams = Record<string, string | number | boolean>;

// Defense in depth: even if a caller passes params, anything that looks like
// a personally-identifying or input-sensitive field (ZIP code, bill amount,
// contact details) is stripped before it ever reaches gtag.
const FORBIDDEN_PARAM_TOKENS = new Set([
	"zip",
	"zipcode",
	"postal",
	"postalcode",
	"bill",
	"email",
	"phone",
	"name",
	"address",
	"credit",
]);

function normalizedParamTokens(key: string): string[] {
	return key
		.replace(/([a-z0-9])([A-Z])/g, "$1_$2")
		.replace(/[^A-Za-z0-9]+/g, "_")
		.toLowerCase()
		.split("_")
		.filter(Boolean);
}

function isForbiddenAnalyticsParamKey(key: string): boolean {
	return normalizedParamTokens(key).some((token) => FORBIDDEN_PARAM_TOKENS.has(token));
}

const SAFE_FIRST_LEAD_PAGE_LOCATIONS = [
	/^https:\/\/mygridpermit\.com\/california\/escondido\/solar-permit-guide\/\?gp_cid=[A-Za-z0-9_-]{1,32}(?:&gp_src=fl_src_01)?$/,
	/^https:\/\/mygridpermit\.com\/california\/hemet\/solar-permit-guide\/\?gp_cid=[A-Za-z0-9_-]{1,32}(?:&gp_src=fl_src_02)?$/,
	/^https:\/\/mygridpermit\.com\/california\/pomona\/solar-permit-guide\/\?gp_cid=[A-Za-z0-9_-]{1,32}(?:&gp_src=fl_src_03)?$/,
];

function isSafeFirstLeadPageLocation(value: string): boolean {
	return SAFE_FIRST_LEAD_PAGE_LOCATIONS.some((pattern) => pattern.test(value));
}

declare global {
	interface Window {
		gtag?: (...args: unknown[]) => void;
		__gridpermitAnalyticsQA?: boolean;
	}
}

export function isKnownAnalyticsEvent(name: string): name is AnalyticsEventName {
	return (ANALYTICS_EVENTS as readonly string[]).includes(name);
}

export function sanitizeAnalyticsParams(params: AnalyticsEventParams): AnalyticsEventParams {
	const safe: AnalyticsEventParams = {};
	for (const [key, value] of Object.entries(params)) {
		if (isForbiddenAnalyticsParamKey(key)) continue;
		if (key.toLowerCase() === "page_location") {
			if (typeof value !== "string" || !isSafeFirstLeadPageLocation(value)) continue;
		}
		safe[key] = value;
	}
	return safe;
}

// Inline page scripts cannot import this module, so they request an event by
// dispatching a "gridpermit:track" DOM event (see src/components/Analytics.astro).
// That path is deliberately narrower than trackEvent(): only the events below,
// only these parameter names, and only these values. Anything else is dropped.
const PERMIT_PATH_STAGES = ["planning", "permit", "installation", "inspection", "interconnection", "pto"] as const;
const PERMIT_PATH_PROJECT_TYPES = ["new-pv", "pv-storage", "battery-only", "pv-expansion", "revision"] as const;
const PERMIT_PATH_PATHWAYS = ["automated", "standard"] as const;
const MAX_PERMIT_PATH_OPEN_ITEMS = 20;

export function bridgeAnalyticsEvent(detail: unknown): { name: AnalyticsEventName; params: AnalyticsEventParams } | null {
	if (!detail || typeof detail !== "object") return null;
	const { name, params } = detail as { name?: unknown; params?: unknown };
	if (name !== "permit_path_checked" || !params || typeof params !== "object") return null;
	const p = params as Record<string, unknown>;
	if (Object.keys(p).sort().join(",") !== "open_items,pathway,project_type,stage") return null;
	const { stage, project_type, pathway, open_items } = p;
	if (!(PERMIT_PATH_STAGES as readonly unknown[]).includes(stage)) return null;
	if (!(PERMIT_PATH_PROJECT_TYPES as readonly unknown[]).includes(project_type)) return null;
	if (!(PERMIT_PATH_PATHWAYS as readonly unknown[]).includes(pathway)) return null;
	if (typeof open_items !== "number" || !Number.isInteger(open_items) || open_items < 0 || open_items > MAX_PERMIT_PATH_OPEN_ITEMS) return null;
	return { name, params: { stage: stage as string, project_type: project_type as string, pathway: pathway as string, open_items } };
}

export function trackEvent(name: AnalyticsEventName, params: AnalyticsEventParams = {}): void {
	if (!isKnownAnalyticsEvent(name)) return;
	if (typeof window === "undefined" || window.__gridpermitAnalyticsQA === true || typeof window.gtag !== "function") return;

	window.gtag("event", name, sanitizeAnalyticsParams(params));
}
