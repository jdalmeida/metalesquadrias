import { createFileRoute } from "@tanstack/react-router";
import { FAQS } from "#/components/home/Faq";
import {
	ServiceLanding,
	type ServicePage,
	serviceHead,
} from "#/components/services/ServiceLanding";
import { WHATSAPP_MESSAGES } from "#/lib/site";

const PAGE: ServicePage = {
	path: "/escada-de-ferro",
	service: "Escada de ferro e guarda-corpo sob medida",
	title:
		"Escada de ferro e guarda-corpo em Santa Cruz do Sul e região — Metal Esquadrias",
	description:
		"Escada de ferro, escada de mezanino, corrimão e guarda-corpo sob medida para casa, comércio e pavilhão. Medição no local e orçamento por escrito.",
	kicker: "Para casa, comércio e pavilhão",
	h1: "Escada de ferro e guarda-corpo sob medida em Santa Cruz do Sul e região",
	text: "Fabricamos a escada para o espaço da sua obra, com corrimão e guarda-corpo. Também fazemos só o corrimão ou o guarda-corpo para escada de alvenaria.",
	cta: "Pedir orçamento de escada",
	message: WHATSAPP_MESSAGES.paginaEscadas,
	placement: "escadas",
	photo: "/assets/escada-preta-pavilhao.jpg",
	photoAlt: "Escada de ferro preta com guarda-corpo em pavilhão",
	pointsTitle: "O que fazemos em escadas",
	points: [
		"Escada de ferro reta, com patamar e para mezanino.",
		"Corrimão e guarda-corpo para escada de alvenaria.",
		"Guarda-corpo de rampa e de mezanino.",
		"Ferro carbono e aço galvanizado.",
		"Acabamento definido no orçamento.",
		"Medição no local e orçamento por escrito antes de fabricar.",
	],
	photos: [
		{
			src: "/assets/escada-preta-pavilhao.jpg",
			caption: "Escada de ferro em pavilhão",
		},
		{ src: "/assets/escada-mezanino.jpg", caption: "Escada de mezanino" },
		{
			src: "/assets/escada-industrial.jpg",
			caption: "Escada e mezanino em pavilhão",
		},
		{
			src: "/assets/escada-metalica-preta.jpg",
			caption: "Escada metálica com guarda-corpo",
		},
		{
			src: "/assets/escada-guarda-corpo.jpg",
			caption: "Escada com guarda-corpo",
		},
		{
			src: "/assets/escada-externa-preta.jpg",
			caption: "Escada metálica externa",
		},
		{
			src: "/assets/escada-corrimao.jpg",
			caption: "Corrimão e guarda-corpo em escada de alvenaria",
		},
		{
			src: "/assets/corrimao-externo.jpg",
			caption: "Corrimão de escada externa",
		},
		{ src: "/assets/guarda-corpo-rampa.jpg", caption: "Guarda-corpo de rampa" },
	],
	faqs: [
		{
			q: "Vocês fazem escada de ferro para mezanino?",
			a: "Sim. Fabricamos a escada e o guarda-corpo do mezanino, em casa, comércio ou pavilhão.",
		},
		{
			q: "Fazem só o corrimão ou o guarda-corpo para uma escada que já existe?",
			a: "Sim. Fazemos corrimão e guarda-corpo para escada de alvenaria e para rampa.",
		},
		{
			q: "Qual material vocês usam?",
			a: "Ferro carbono e aço galvanizado. O material e o acabamento de cada peça vêm descritos no orçamento.",
		},
		{
			q: "Como pedir o orçamento da escada?",
			a: "Envie pelo WhatsApp uma foto do local e a altura aproximada entre os pisos. A medida usada para fabricar é tirada no local.",
		},
		FAQS[0],
		FAQS[2],
	],
};

export const Route = createFileRoute("/escada-de-ferro")({
	head: () => serviceHead(PAGE),
	component: () => <ServiceLanding page={PAGE} />,
});
