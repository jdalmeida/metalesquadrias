import { usePostHog } from "@posthog/react";
import { MapPin, MessageCircle } from "lucide-react";
import { SERVICE_REGIONS } from "#/lib/service-area";
import { WHATSAPP_MESSAGES, whatsappHref } from "#/lib/site";

export function ServiceArea() {
	const posthog = usePostHog();

	return (
		<section
			id="cidades-atendidas"
			className="border-b border-border-subtle bg-muted"
		>
			<div className="page-wrap py-16 md:py-20">
				<h2 className="font-heading text-2xl font-bold text-strong md:text-3xl">
					Cidades atendidas
				</h2>
				<p className="mt-4 max-w-2xl text-foreground">
					A fábrica fica em Santa Cruz do Sul. A nossa equipe faz a medição e a
					instalação nas cidades do Vale do Rio Pardo, do Vale do Taquari, da
					região de Cachoeira do Sul e da região de Santa Maria.
				</p>

				<div className="mt-10 grid gap-10 md:grid-cols-2 xl:grid-cols-4">
					{SERVICE_REGIONS.map((region) => (
						<div key={region.id}>
							<h3 className="flex items-center gap-2 font-heading text-lg font-semibold text-strong">
								<MapPin className="size-4 text-primary" />
								{region.name}
							</h3>
							<ul className="mt-3 columns-2 gap-4 text-sm text-foreground">
								{region.cities.map((city) => (
									<li key={city} className="break-inside-avoid py-0.5">
										{city}
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				<p className="mt-10 text-sm text-foreground">
					Sua cidade não está na lista?{" "}
					<a
						href={whatsappHref(WHATSAPP_MESSAGES.cidades)}
						onClick={() =>
							posthog.capture("whatsapp_quote_requested", {
								placement: "service_area",
							})
						}
						target="_blank"
						rel="noreferrer"
						className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
					>
						<MessageCircle className="size-4" />
						Pergunte pelo WhatsApp
					</a>
				</p>
			</div>
		</section>
	);
}
