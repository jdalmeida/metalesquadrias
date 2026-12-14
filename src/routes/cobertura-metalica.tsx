import { createFileRoute } from "@tanstack/react-router";
import { FAQS } from "#/components/home/Faq";
import {
	ServiceLanding,
	type ServicePage,
	serviceHead,
} from "#/components/services/ServiceLanding";
import { WHATSAPP_MESSAGES } from "#/lib/site";

const PAGE: ServicePage = {
	path: "/cobertura-metalica",
	service: "Cobertura metálica, pergolado e estrutura de ferro",
	title:
		"Cobertura metálica e estrutura de ferro em Santa Cruz do Sul e região — Metal Esquadrias",
	description:
		"Cobertura metálica de garagem, entrada e estacionamento, pergolado e estrutura de ferro para pavilhão, sob medida. Santa Cruz do Sul, Vales e Santa Maria.",
	kicker: "Para casa, comércio e pavilhão",
	h1: "Cobertura metálica e estrutura de ferro em Santa Cruz do Sul e região",
	text: "Cobertura de garagem, entrada e estacionamento, pergolado e estrutura de telhado para pavilhão. Fabricamos na nossa fábrica e montamos na obra.",
	cta: "Pedir orçamento de cobertura",
	message: WHATSAPP_MESSAGES.paginaCobertura,
	placement: "cobertura",
	photo: "/assets/cobertura-metalica.jpg",
	photoAlt: "Cobertura metálica de garagem com pilares",
	pointsTitle: "O que fazemos em coberturas e estruturas",
	points: [
		"Cobertura metálica de garagem, entrada e corredor.",
		"Cobertura de estacionamento.",
		"Pergolado de ferro.",
		"Estrutura metálica de telhado para pavilhão.",
		"Ferro carbono e aço galvanizado.",
		"Medição no local e orçamento por escrito antes de fabricar.",
	],
	photos: [
		{
			src: "/assets/cobertura-metalica.jpg",
			caption: "Cobertura metálica de garagem",
		},
		{
			src: "/assets/cobertura-garagem.jpg",
			caption: "Cobertura metálica de garagem",
		},
		{ src: "/assets/cobertura-patio.jpg", caption: "Cobertura de pátio" },
		{ src: "/assets/cobertura-entrada.jpg", caption: "Cobertura de entrada" },
		{ src: "/assets/cobertura-curva.jpg", caption: "Cobertura curva" },
		{ src: "/assets/cobertura-corredor.jpg", caption: "Cobertura de corredor" },
		{
			src: "/assets/cobertura-estacionamento.jpg",
			caption: "Cobertura de estacionamento",
		},
		{ src: "/assets/marquise.jpg", caption: "Marquise metálica" },
		{
			src: "/assets/estrutura-pavilhao.jpg",
			caption: "Estrutura metálica de pavilhão",
		},
		{
			src: "/assets/estrutura-cobertura-pavilhao.jpg",
			caption: "Estrutura de cobertura de pavilhão",
		},
		{
			src: "/assets/estrutura-telhado-obra.jpg",
			caption: "Estrutura de telhado em obra",
		},
		{
			src: "/assets/montagem-estrutura.jpg",
			caption: "Montagem de estrutura metálica",
		},
	],
	faqs: [
		{
			q: "Vocês fazem cobertura metálica de garagem?",
			a: "Sim. Fabricamos a estrutura sob medida e montamos no local, para garagem, entrada, corredor ou estacionamento.",
		},
		{
			q: "Fazem estrutura metálica para pavilhão?",
			a: "Sim. Fabricamos a estrutura do telhado na nossa fábrica, no Distrito Industrial, e montamos na obra.",
		},
		{
			q: "Atendem construtora e obra comercial?",
			a: "Sim. Recebemos o projeto e definimos o escopo, o valor e o prazo no orçamento.",
		},
		{
			q: "Qual material vocês usam?",
			a: "Ferro carbono e aço galvanizado. O material de cada peça vem descrito no orçamento.",
		},
		FAQS[0],
		FAQS[2],
	],
};

export const Route = createFileRoute("/cobertura-metalica")({
	head: () => serviceHead(PAGE),
	component: () => <ServiceLanding page={PAGE} />,
});
