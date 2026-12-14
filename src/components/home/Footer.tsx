import { usePostHog } from "@posthog/react";
import { Instagram } from "lucide-react";
import { SERVICE_AREA_SUMMARY } from "#/lib/service-area";
import { NAP } from "#/lib/site";

const FOOTER_LINKS = [
	["/cortina-de-ferro", "Cortina de ferro para loja"],
	["/portao-de-ferro", "Portão de ferro"],
	["/esquadrias-de-ferro", "Esquadrias de ferro"],
	["/escada-de-ferro", "Escada e guarda-corpo"],
	["/grades-de-ferro", "Grades e sacadas"],
	["/cobertura-metalica", "Cobertura e estrutura metálica"],
	["/casa-e-comercio", "Casa e comércio"],
	["/para-arquitetos", "Para arquitetos"],
	["/para-construtoras", "Para construtoras"],
] as const;

export function Footer() {
	const posthog = usePostHog();

	return (
		<footer className="bg-dark-2 pb-14 md:pb-0">
			<div className="page-wrap grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
				<div>
					<img
						src="/assets/logo-horizontal-white.svg"
						alt="Metal Esquadrias"
						className="h-8 w-auto"
					/>
					<p className="mt-4 max-w-xs text-sm text-on-dark-muted">
						Serralheria de fábrica em Santa Cruz do Sul, especializada em ferro
						sob medida.
					</p>
					<p className="mt-3 max-w-xs text-sm text-on-dark-muted">
						Atendemos {SERVICE_AREA_SUMMARY}.{" "}
						<a
							href="/#cidades-atendidas"
							className="text-on-dark underline-offset-2 hover:text-primary hover:underline"
						>
							Ver cidades atendidas
						</a>
					</p>
					<a
						href={NAP.instagramHref}
						onClick={() => posthog.capture("instagram_profile_opened")}
						target="_blank"
						rel="noreferrer"
						className="mt-4 inline-flex items-center gap-2 text-sm text-on-dark hover:text-primary"
					>
						<Instagram className="size-4" />
						{NAP.instagramHandle}
					</a>
				</div>

				<nav aria-label="Serviços">
					<h3 className="text-sm font-semibold text-on-dark">Serviços</h3>
					<ul className="mt-3 space-y-1 text-sm">
						{FOOTER_LINKS.map(([href, label]) => (
							<li key={href}>
								<a
									href={href}
									className="text-on-dark-muted hover:text-primary"
								>
									{label}
								</a>
							</li>
						))}
					</ul>
				</nav>

				<div>
					<h3 className="text-sm font-semibold text-on-dark">Endereço</h3>
					<p className="mt-3 text-sm text-on-dark-muted">
						{NAP.street}
						<br />
						{NAP.neighborhood}
						<br />
						{NAP.city}/{NAP.state}, CEP {NAP.zip}
					</p>
				</div>

				<div>
					<h3 className="text-sm font-semibold text-on-dark">Contato</h3>
					<p className="mt-3 text-sm text-on-dark-muted">
						<a
							href={NAP.phoneHref}
							onClick={() =>
								posthog.capture("phone_contact_selected", {
									placement: "footer",
								})
							}
							className="text-on-dark-muted hover:text-primary"
						>
							{NAP.phoneDisplay}
						</a>
						<br />
						WhatsApp: {NAP.whatsappDisplay}
						<br />
						{NAP.hours}
					</p>
				</div>
			</div>

			<div className="border-t border-border-on-dark">
				<div className="page-wrap flex flex-col gap-2 py-5 text-xs text-on-dark-muted sm:flex-row sm:justify-between">
					<span>
						© {new Date().getFullYear()} {NAP.name}
					</span>
					<span>Desde {NAP.founded}</span>
				</div>
			</div>
		</footer>
	);
}
