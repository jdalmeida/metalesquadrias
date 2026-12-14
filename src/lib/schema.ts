import { SERVICE_REGIONS } from "#/lib/service-area";
import { SITE_URL } from "#/lib/site";

export const BUSINESS_ID = `${SITE_URL}/#empresa`;

/** Raio confirmado em docs/01-voz-metal-esquadrias.md §9; cidades em lib/service-area.ts. */
export const AREA_SERVED_REGIONS = SERVICE_REGIONS.map((r) => ({
	"@type": "AdministrativeArea",
	name: `${r.name}, RS`,
}));

/** Versão completa (regiões com as cidades), só no LocalBusiness global. */
export const AREA_SERVED = SERVICE_REGIONS.map((r) => ({
	"@type": "AdministrativeArea",
	name: `${r.name}, RS`,
	containsPlace: r.cities.map((city) => ({
		"@type": "City",
		name: `${city}, RS`,
	})),
}));

export type FaqItem = { q: string; a: string };

export function faqSchema(faqs: FaqItem[]) {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqs.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: { "@type": "Answer", text: f.a },
		})),
	};
}

export function serviceSchema(s: {
	name: string;
	description: string;
	path: string;
	image: string;
}) {
	return {
		"@context": "https://schema.org",
		"@type": "Service",
		name: s.name,
		serviceType: s.name,
		description: s.description,
		url: `${SITE_URL}${s.path}`,
		image: `${SITE_URL}${s.image}`,
		provider: { "@id": BUSINESS_ID },
		areaServed: AREA_SERVED_REGIONS,
	};
}

export function jsonLd(...schemas: object[]) {
	return schemas.map((s) => ({
		type: "application/ld+json",
		children: JSON.stringify(s),
	}));
}
