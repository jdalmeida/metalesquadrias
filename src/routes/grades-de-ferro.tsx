import { createFileRoute } from "@tanstack/react-router";
import { FAQS } from "#/components/home/Faq";
import {
	ServiceLanding,
	type ServicePage,
	serviceHead,
} from "#/components/services/ServiceLanding";
import { WHATSAPP_MESSAGES } from "#/lib/site";

const PAGE: ServicePage = {
	path: "/grades-de-ferro",
	service: "Grades de ferro e guarda-corpo de sacada",
	title: "Grades de ferro e sacadas em Santa Cruz do Sul e região — Metal Esquadrias",
	description:
		"Grade de janela, guarda-corpo de sacada, gradil de frente de casa e grade de piscina, em ferro e sob medida. Santa Cruz do Sul, Vales e Santa Maria.",
	kicker: "Para casa e condomínio",
	h1: "Grades de ferro e sacadas sob medida em Santa Cruz do Sul e região",
	text: "Grade de janela, guarda-corpo de sacada, gradil de frente e grade de piscina, fabricados para a medida do local e instalados pela nossa equipe.",
	cta: "Enviar foto do local",
	message: WHATSAPP_MESSAGES.paginaGrades,
	placement: "grades",
	photo: "/assets/sacada-guarda-corpo.jpg",
	photoAlt: "Guarda-corpo de ferro em sacada de casa",
	pointsTitle: "O que fazemos em grades",
	points: [
		"Grade de janela, lisa ou com ornamento.",
		"Guarda-corpo de sacada.",
		"Gradil de frente de casa e de condomínio.",
		"Grade de proteção de piscina.",
		"Ferro carbono e aço galvanizado.",
		"Medição no local e orçamento por escrito antes de fabricar.",
	],
	photos: [
		{
			src: "/assets/sacada-guarda-corpo.jpg",
			caption: "Guarda-corpo de sacada",
		},
		{ src: "/assets/sacada.jpg", caption: "Guarda-corpo de sacada" },
		{
			src: "/assets/grade-janela-ornamental.jpg",
			caption: "Grade de janela com ornamento",
		},
		{
			src: "/assets/grade-janela-detalhe.jpg",
			caption: "Grade de janela — detalhe do ornamento",
		},
		{ src: "/assets/grade_janela.jpg", caption: "Grade de janela" },
		{ src: "/assets/grade_residencial.jpg", caption: "Grade residencial" },
		{ src: "/assets/grade_condomínio.jpg", caption: "Grade — condomínio" },
		{ src: "/assets/gradil-frontal.jpg", caption: "Gradil de frente de casa" },
		{ src: "/assets/gradil-portao.jpg", caption: "Gradil com portão" },
		{ src: "/assets/grade-piscina.jpg", caption: "Grade de piscina" },
	],
	faqs: [
		{
			q: "Vocês fazem grade de janela com ornamento?",
			a: "Sim. Fazemos grade lisa e grade com ornamento. O desenho é combinado no orçamento.",
		},
		{
			q: "Fazem guarda-corpo de sacada?",
			a: "Sim, sob medida para a sacada, com instalação feita pela nossa equipe.",
		},
		{
			q: "Atendem condomínio?",
			a: "Sim. Fazemos grade e gradil para área comum de condomínio.",
		},
		{
			q: "Qual material vocês usam?",
			a: "Ferro carbono e aço galvanizado. O material de cada peça vem descrito no orçamento.",
		},
		FAQS[0],
		FAQS[2],
	],
};

export const Route = createFileRoute("/grades-de-ferro")({
	head: () => serviceHead(PAGE),
	component: () => <ServiceLanding page={PAGE} />,
});
