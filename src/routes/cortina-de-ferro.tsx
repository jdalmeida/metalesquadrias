import { createFileRoute } from "@tanstack/react-router";
import { FAQS } from "#/components/home/Faq";
import {
	ServiceLanding,
	type ServicePage,
	serviceHead,
} from "#/components/services/ServiceLanding";
import { WHATSAPP_MESSAGES } from "#/lib/site";

const PAGE: ServicePage = {
	path: "/cortina-de-ferro",
	service: "Cortina de ferro e porta de rolo automatizada",
	title: "Cortina de ferro para loja em Santa Cruz do Sul e região — Metal Esquadrias",
	description:
		"Cortina de ferro e porta de rolo automatizada para loja, com motor, instalação e manutenção, inclusive de outra empresa. Santa Cruz do Sul, Vales e Santa Maria.",
	kicker: "Para lojas e comércios",
	h1: "Cortina de ferro para loja em Santa Cruz do Sul e região",
	text: "Cortina e porta de rolo automatizada, com motor e chave de comando, instalada pela nossa equipe. Também fazemos manutenção de cortina instalada por outra empresa.",
	cta: "Pedir orçamento de cortina",
	message: WHATSAPP_MESSAGES.paginaCortina,
	placement: "cortina",
	photo: "/assets/cortina-fachada-comercial.jpg",
	photoAlt: "Cortina de ferro instalada em fachada comercial",
	pointsTitle: "O que fazemos em cortinas",
	points: [
		"Cortina de ferro e porta de rolo com motor e chave de comando.",
		"Transvision: cortina vazada que deixa a vitrine à vista com a loja fechada.",
		"Motor instalado em porta de rolo já existente.",
		"Pintura eletrostática.",
		"Manutenção de cortina e porta automatizada instalada por outra empresa.",
		"Dezenas de instalações em Santa Cruz do Sul e cidades vizinhas.",
	],
	photos: [
		{
			src: "/assets/cortina-fachada-comercial.jpg",
			caption: "Cortina de ferro em comércio",
		},
		{ src: "/assets/transvision-loja.jpg", caption: "Transvision em loja" },
		{
			src: "/assets/transvizion_externa.jpg",
			caption: "Transvision — vista externa",
		},
		{
			src: "/assets/transvizion_interna.jpg",
			caption: "Transvision — vista interna",
		},
		{ src: "/assets/cortina4.jpg", caption: "Cortina de ferro automatizada" },
		{
			src: "/assets/cortina-interna.jpg",
			caption: "Cortina de ferro — vista interna",
		},
		{
			src: "/assets/cortinas-pavilhao.jpg",
			caption: "Cortinas de ferro em pavilhão",
		},
		{
			src: "/assets/transvision-pavilhao.jpg",
			caption: "Transvision em pavilhão",
		},
		{ src: "/assets/cortina-pavilhao.jpg", caption: "Cortina em pavilhão" },
	],
	faqs: [
		{
			q: "Vocês fazem manutenção de cortina que não foi instalada por vocês?",
			a: "Sim. Atendemos cortinas e portas automatizadas instaladas por outra empresa. Envie uma foto e conte o problema pelo WhatsApp.",
		},
		{
			q: "Dá para colocar motor na porta de rolo que eu já tenho?",
			a: "Sim. Instalamos motor e chave de comando em porta de rolo já existente.",
		},
		{
			q: "O que é transvision?",
			a: "É uma cortina de ferro vazada. Com a loja fechada, quem passa na rua continua vendo a vitrine.",
		},
		{
			q: "A cortina tem pintura?",
			a: "Sim, as cortinas recebem pintura eletrostática.",
		},
		{
			q: "Quem fabrica a cortina?",
			a: "A Metal Esquadrias faz a medição, a instalação e a manutenção. As cortinas e portas de enrolar vêm da Naport, nossa fornecedora.",
		},
		FAQS[0],
		FAQS[2],
	],
};

export const Route = createFileRoute("/cortina-de-ferro")({
	head: () => serviceHead(PAGE),
	component: () => <ServiceLanding page={PAGE} />,
});
