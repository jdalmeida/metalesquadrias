import { Check } from "lucide-react";
import { AudienceHero } from "#/components/audience/AudienceHero";
import { Faq } from "#/components/home/Faq";
import { FinalCta } from "#/components/home/FinalCta";
import { Footer } from "#/components/home/Footer";
import { Gallery, type GalleryPhoto } from "#/components/home/Gallery";
import { Header } from "#/components/home/Header";
import { type FaqItem, faqSchema, jsonLd, serviceSchema } from "#/lib/schema";
import { canonical, SITE_URL } from "#/lib/site";

export type ServicePage = {
	path: string;
	/** Nome do serviço no schema Service. */
	service: string;
	title: string;
	description: string;
	kicker: string;
	h1: string;
	text: string;
	cta: string;
	message: string;
	placement: string;
	photo: string;
	photoAlt: string;
	pointsTitle: string;
	points: string[];
	photos: GalleryPhoto[];
	faqs: FaqItem[];
};

export function serviceHead(p: ServicePage) {
	const c = canonical(p.path);
	return {
		meta: [
			{ title: p.title },
			{ name: "description", content: p.description },
			{ property: "og:title", content: p.title },
			{ property: "og:description", content: p.description },
			{ property: "og:type", content: "website" },
			{ property: "og:image", content: `${SITE_URL}${p.photo}` },
			...c.meta,
		],
		links: c.links,
		scripts: jsonLd(
			serviceSchema({
				name: p.service,
				description: p.description,
				path: p.path,
				image: p.photo,
			}),
			faqSchema(p.faqs),
		),
	};
}

export function ServiceLanding({ page: p }: { page: ServicePage }) {
	return (
		<>
			<Header message={p.message} />
			<main>
				<AudienceHero
					kicker={p.kicker}
					title={p.h1}
					text={p.text}
					ctaLabel={p.cta}
					whatsappMessage={p.message}
					placement={`hero_${p.placement}`}
					photo={p.photo}
					photoAlt={p.photoAlt}
				/>
				<section className="border-b border-border-subtle bg-muted">
					<div className="page-wrap py-14 md:py-16">
						<h2 className="font-heading text-2xl font-bold text-strong md:text-3xl">
							{p.pointsTitle}
						</h2>
						<ul className="mt-6 grid gap-3 sm:grid-cols-2">
							{p.points.map((point) => (
								<li key={point} className="flex gap-3 text-foreground">
									<Check className="mt-1 size-4 shrink-0 text-primary" />
									{point}
								</li>
							))}
						</ul>
					</div>
				</section>
				<Gallery photos={p.photos} />
				<Faq items={p.faqs} />
				<FinalCta message={p.message} placement={`final_cta_${p.placement}`} />
			</main>
			<Footer />
		</>
	);
}
