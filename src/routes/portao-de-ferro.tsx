import { createFileRoute } from "@tanstack/react-router";
import { FAQS } from "#/components/home/Faq";
import {
	ServiceLanding,
	type ServicePage,
	serviceHead,
} from "#/components/services/ServiceLanding";
import { WHATSAPP_MESSAGES } from "#/lib/site";

const PRICE = FAQS[0].a;

const PAGE: ServicePage = {
	path: "/portao-de-ferro",
	service: "Portão de ferro sob medida",
	title: "Portão de ferro sob medida em Santa Cruz do Sul e região — Metal Esquadrias",
	description:
		"Portão de ferro social, basculante e de garagem, sob medida, com medição no local, instalação e motor. Santa Cruz do Sul, Vales e Santa Maria.",
	kicker: "Para quem está construindo ou reformando",
	h1: "Portão de ferro sob medida em Santa Cruz do Sul e região",
	text: "Fabricamos o portão para o vão da sua obra: social, basculante ou de garagem. A instalação é feita pela nossa equipe, com opção de motor.",
	cta: "Enviar foto do vão do portão",
	message: WHATSAPP_MESSAGES.paginaPortao,
	placement: "portao",
	photo: "/assets/portao-garagem.jpg",
	photoAlt: "Portão de garagem de ferro fabricado sob medida",
	pointsTitle: "O que fazemos em portões",
	points: [
		"Portão social e portão basculante de garagem, sob medida para o vão.",
		"Motor para portão basculante ou deslizante.",
		"Conserto de portão de ferro.",
		"Ferro carbono e aço galvanizado.",
		"Medição no local antes de fabricar.",
		"Orçamento por escrito, com valor e prazo antes de fechar.",
	],
	photos: [
		{ src: "/assets/portao-garagem.jpg", caption: "Portão de garagem" },
		{ src: "/assets/portao-social.jpg", caption: "Portão social" },
		{ src: "/assets/gradil-portao.jpg", caption: "Gradil com portão" },
		{
			src: "/assets/portao-comercial.jpg",
			caption: "Portão em fachada comercial",
		},
		{ src: "/assets/portao-tela.jpg", caption: "Portão com tela" },
		{ src: "/assets/portao-pavilhao.jpg", caption: "Portão de pavilhão" },
		{
			src: "/assets/portoes-pavilhao.jpg",
			caption: "Portões em pavilhão industrial",
		},
	],
	faqs: [
		{
			q: "Quem faz portão de ferro em Santa Cruz do Sul?",
			a: "A Metal Esquadrias fabrica e instala portão de ferro sob medida desde 1989, na fábrica do Distrito Industrial de Santa Cruz do Sul. Atendemos o Vale do Rio Pardo, o Vale do Taquari, Cachoeira do Sul e a região de Santa Maria.",
		},
		{
			q: "Vocês fazem portão automático?",
			a: "Sim. Instalamos motor em portão basculante e em portão deslizante.",
		},
		{
			q: "Vocês consertam portão de ferro?",
			a: "Sim. Envie uma foto do portão pelo WhatsApp e conte o que está acontecendo. A equipe avalia e combina a visita.",
		},
		{
			q: "Qual a diferença entre portão social e portão basculante?",
			a: "O portão social é a passagem de pessoas. O basculante é o portão de garagem que abre levantando a folha. Os dois são feitos sob medida para o vão.",
		},
		{
			q: "Quando pedir o orçamento do portão durante a obra?",
			a: "Você pode pedir com a planta ou com uma foto do vão. A medida usada para fabricar é tirada no local.",
		},
		{
			q: "Qual material vocês usam?",
			a: "Ferro carbono e aço galvanizado. O material de cada peça vem descrito no orçamento.",
		},
		{ q: "Quanto custa um portão de ferro?", a: PRICE },
	],
};

export const Route = createFileRoute("/portao-de-ferro")({
	head: () => serviceHead(PAGE),
	component: () => <ServiceLanding page={PAGE} />,
});
