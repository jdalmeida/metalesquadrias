import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";

import PostHogProvider from "../integrations/posthog/provider";
import { AREA_SERVED, BUSINESS_ID } from "../lib/schema";
import { NAP, SITE_URL } from "../lib/site";

import appCss from "../styles.css?url";

// ponytail: um @graph global; páginas só acrescentam o que é delas (FAQPage, Service).
const SITE_SCHEMA = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "HomeAndConstructionBusiness",
			"@id": BUSINESS_ID,
			name: NAP.name,
			url: `${SITE_URL}/`,
			logo: `${SITE_URL}/assets/logo-horizontal.svg`,
			image: `${SITE_URL}/assets/cortina-fachada-comercial.jpg`,
			telephone: NAP.phoneHref.replace("tel:", ""),
			address: {
				"@type": "PostalAddress",
				streetAddress: `${NAP.street} — ${NAP.neighborhood}`,
				addressLocality: NAP.city,
				addressRegion: NAP.state,
				postalCode: NAP.zip,
				addressCountry: "BR",
			},
			openingHoursSpecification: [
				["07:00", "12:00"],
				["13:00", "18:00"],
			].map(([opens, closes]) => ({
				"@type": "OpeningHoursSpecification",
				dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
				opens,
				closes,
			})),
			areaServed: AREA_SERVED,
			sameAs: [NAP.instagramHref],
			foundingDate: String(NAP.founded),
		},
		{
			"@type": "WebSite",
			"@id": `${SITE_URL}/#site`,
			url: `${SITE_URL}/`,
			name: NAP.name,
			inLanguage: "pt-BR",
			publisher: { "@id": BUSINESS_ID },
		},
	],
};

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: "Metal Esquadrias",
			},
		],
		links: [
			{
				rel: "stylesheet",
				href: appCss,
			},
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg",
			},
			{
				rel: "icon",
				type: "image/png",
				sizes: "32x32",
				href: "/favicon-32x32.png",
			},
			{
				rel: "apple-touch-icon",
				sizes: "180x180",
				href: "/apple-touch-icon.png",
			},
		],
		scripts: [
			{
				src: "https://www.googletagmanager.com/gtag/js?id=G-FGKVHYM2KT",
				async: true,
			},
			{
				children: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-FGKVHYM2KT');`,
			},
			{
				type: "application/ld+json",
				children: JSON.stringify(SITE_SCHEMA),
			},
		],
	}),
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="pt-BR">
			<head>
				<HeadContent />
			</head>
			<body>
				<PostHogProvider>
					{children}
					<TanStackDevtools
						config={{
							position: "bottom-right",
						}}
						plugins={[
							{
								name: "Tanstack Router",
								render: <TanStackRouterDevtoolsPanel />,
							},
						]}
					/>
				</PostHogProvider>
				<Scripts />
			</body>
		</html>
	);
}
