export const WHATSAPP_NUMBER = "5551998493450";

export const SITE_URL = "https://metalesquadrias.com.br";

/** canonical + og:url sempre no host sem www (o Google indexou www e sem-www separados). */
export function canonical(path: string) {
	const href = `${SITE_URL}${path}`;
	return {
		meta: [{ property: "og:url", content: href }],
		links: [{ rel: "canonical", href }],
	};
}

export const NAP = {
	name: "Metal Esquadrias",
	street: "R. Ver. Rudi Müler, 101",
	neighborhood: "Distrito Industrial",
	city: "Santa Cruz do Sul",
	state: "RS",
	zip: "96835-743",
	phoneDisplay: "(51) 3715-3326",
	phoneHref: "tel:+555137153326",
	whatsappDisplay: "(51) 99849-3450",
	hours: "Seg a sex, 7h–12h e 13h–18h · Sáb e dom fechado",
	instagramHandle: "@metalesquadrias",
	instagramHref: "https://instagram.com/metalesquadrias",
	founded: 1989,
};

export function whatsappHref(message: string) {
	return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
	home: "Olá, vim pela página inicial do site e quero pedir um orçamento. Posso enviar uma foto e a medida aproximada?",
	cortinas:
		"Olá, vim pelo site da Metal Esquadrias e quero pedir um orçamento de cortina de ferro ou porta de rolo.",
	manutencao:
		"Olá, vim pelo site da Metal Esquadrias e quero pedir uma avaliação de manutenção de cortina ou porta de rolo.",
	portoes:
		"Olá, vim pelo site da Metal Esquadrias e quero pedir um orçamento de portão.",
	escadas:
		"Olá, vim pelo site da Metal Esquadrias e quero pedir um orçamento de escada ou guarda-corpo.",
	grades:
		"Olá, vim pelo site da Metal Esquadrias e quero pedir um orçamento de grade ou sacada.",
	estruturas:
		"Olá, vim pelo site da Metal Esquadrias e quero pedir um orçamento de pergolado ou estrutura.",
	paraArquitetos:
		"Olá, vim pela página para arquitetos e quero enviar um projeto para orçamento.",
	paraConstrutoras:
		"Olá, vim pela página para construtoras e quero enviar um projeto para orçamento.",
	casaEComercio:
		"Olá, vim pela página para casa e comércio e quero pedir um orçamento. Posso enviar uma foto e a medida aproximada?",
	esquadrias:
		"Olá, vim pelo site da Metal Esquadrias e quero enviar um projeto de esquadrias de ferro para orçamento.",
	paginaPortao:
		"Olá, vim pela página de portões do site e quero pedir um orçamento de portão. Posso enviar uma foto do vão e a medida aproximada?",
	paginaCortina:
		"Olá, vim pela página de cortinas de ferro do site e quero pedir um orçamento para o meu comércio.",
	paginaEsquadrias:
		"Olá, vim pela página de esquadrias de ferro do site e quero enviar um projeto de janelas e portas para orçamento.",
	paginaEscadas:
		"Olá, vim pela página de escadas do site e quero pedir um orçamento de escada ou guarda-corpo.",
	paginaGrades:
		"Olá, vim pela página de grades do site e quero pedir um orçamento de grade ou sacada. Posso enviar uma foto do local?",
	cidades:
		"Olá, vim pela lista de cidades atendidas do site e quero saber se vocês atendem a minha cidade. Minha cidade é:",
	paginaCobertura:
		"Olá, vim pela página de coberturas do site e quero pedir um orçamento de cobertura ou estrutura metálica.",
} as const;
