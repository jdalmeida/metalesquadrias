import { createFileRoute } from "@tanstack/react-router";
import { FAQS } from "#/components/home/Faq";
import {
	ServiceLanding,
	type ServicePage,
	serviceHead,
} from "#/components/services/ServiceLanding";
import { WHATSAPP_MESSAGES } from "#/lib/site";

const PAGE: ServicePage = {
	path: "/esquadrias-de-ferro",
	service: "Esquadrias de ferro sob medida",
	title:
		"Esquadrias de ferro sob medida em Santa Cruz do Sul e região — Metal Esquadrias",
	description:
		"Janelas e portas de ferro sob medida, a partir do projeto de arquitetura. Recebemos o detalhamento, medimos no local e entregamos orçamento por escrito.",
	kicker: "Para arquitetos e obras",
	h1: "Esquadrias de ferro sob medida em Santa Cruz do Sul e região",
	text: "Janelas e portas de ferro fabricadas a partir do seu projeto. Recebemos o detalhamento, medimos no local e entregamos o orçamento por escrito.",
	cta: "Enviar projeto para orçamento",
	message: WHATSAPP_MESSAGES.paginaEsquadrias,
	placement: "esquadrias",
	photo: "/assets/esquadria-pavilhao.jpg",
	photoAlt: "Porta e janela basculante de ferro em pavilhão",
	pointsTitle: "Como trabalhamos com projeto",
	points: [
		"Janelas e portas de ferro sob medida.",
		"Executamos o detalhamento do arquiteto ou desenvolvemos a solução junto.",
		"Ferro carbono e aço galvanizado.",
		"Medição no local antes de fabricar.",
		"Fabricação própria no Distrito Industrial e instalação pela nossa equipe.",
		"Trabalhamos só com ferro. Não fazemos esquadria de alumínio ou PVC.",
	],
	photos: [
		{
			src: "/assets/esquadria-pavilhao.jpg",
			caption: "Porta e janela basculante de ferro em pavilhão",
		},
		{
			src: "/assets/esquadria-pavilhao-lateral.jpg",
			caption: "Esquadrias de ferro em fachada de pavilhão",
		},
		{
			src: "/assets/pavilhao-portas-janelas.jpg",
			caption: "Portas e janelas de ferro em pavilhão",
		},
		{
			src: "/assets/porta-ferro-dupla.jpg",
			caption: "Porta de ferro de duas folhas com barra antipânico",
		},
		{
			src: "/assets/porta-ferro-chapa.jpg",
			caption: "Porta de ferro em chapa",
		},
		{
			src: "/assets/portao-pavilhao.jpg",
			caption: "Porta de pavilhão com janela gradeada",
		},
		{
			src: "/assets/grade-janela-ornamental.jpg",
			caption: "Janela com grade ornamental",
		},
	],
	faqs: [
		{
			q: "Vocês fazem esquadria de alumínio?",
			a: "Não. A Metal Esquadrias trabalha só com ferro: janelas, portas, portões, grades, escadas e estruturas.",
		},
		FAQS[4],
		{
			q: "O que enviar para pedir o orçamento?",
			a: "O projeto com o detalhamento das esquadrias. Com ele a equipe confirma a execução e agenda a medição no local.",
		},
		{
			q: "Qual material vocês usam?",
			a: "Ferro carbono e aço galvanizado. O material de cada peça vem descrito no orçamento.",
		},
		{
			q: "Atendem obras fora de Santa Cruz do Sul?",
			a: "Sim. Atendemos o Vale do Rio Pardo, o Vale do Taquari, Cachoeira do Sul e a região de Santa Maria, com medição e instalação feitas pela nossa equipe. A lista de cidades está na página inicial.",
		},
		FAQS[2],
	],
};

export const Route = createFileRoute("/esquadrias-de-ferro")({
	head: () => serviceHead(PAGE),
	component: () => <ServiceLanding page={PAGE} />,
});
