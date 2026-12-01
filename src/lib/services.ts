import type { LucideIcon } from "lucide-react";
import {
	AppWindow,
	DoorClosed,
	Fence,
	Milestone,
	Tent,
	Wrench,
} from "lucide-react";
import { WHATSAPP_MESSAGES } from "#/lib/site";

export type ServiceId =
	| "cortinas"
	| "escadas"
	| "grades"
	| "portoes"
	| "manutencao"
	| "estruturas"
	| "esquadrias";

export type Service = {
	id: ServiceId;
	name: string;
	description: string;
	icon: LucideIcon;
	photo?: string;
	cta: string;
	message: string;
	/** Página própria do serviço (galeria + perguntas). */
	href?: string;
};

export const SERVICES: Record<ServiceId, Service> = {
	cortinas: {
		id: "cortinas",
		name: "Cortinas e portas de rolo",
		description:
			"Automatizadas, com motor e chave de comando. Também instalamos em porta já existente.",
		icon: DoorClosed,
		photo: "/assets/cortina4.jpg",
		cta: "Pedir orçamento de cortina",
		message: WHATSAPP_MESSAGES.cortinas,
		href: "/cortina-de-ferro",
	},
	escadas: {
		id: "escadas",
		name: "Escadas e guarda-corpos",
		description: "Fabricação sob medida, com acabamento definido no orçamento.",
		icon: Milestone,
		photo: "/assets/escada.jpg",
		cta: "Pedir orçamento de escada",
		message: WHATSAPP_MESSAGES.escadas,
		href: "/escada-de-ferro",
	},
	grades: {
		id: "grades",
		name: "Grades e sacadas",
		description: "Para janela, sacada ou área comum de condomínio.",
		icon: Fence,
		photo: "/assets/grade_janela.jpg",
		cta: "Pedir orçamento de grade",
		message: WHATSAPP_MESSAGES.grades,
		href: "/grades-de-ferro",
	},
	portoes: {
		id: "portoes",
		name: "Portões",
		description: "Portão social e basculante, sob medida para sua obra.",
		icon: Wrench,
		photo: "/assets/portao-garagem.jpg",
		cta: "Pedir orçamento de portão",
		message: WHATSAPP_MESSAGES.portoes,
		href: "/portao-de-ferro",
	},
	manutencao: {
		id: "manutencao",
		name: "Manutenção de cortinas",
		description:
			"Atendemos cortinas e portas automatizadas instaladas por outra empresa.",
		icon: Wrench,
		cta: "Pedir avaliação da cortina",
		message: WHATSAPP_MESSAGES.manutencao,
		href: "/cortina-de-ferro",
	},
	estruturas: {
		id: "estruturas",
		name: "Pergolados e estruturas",
		description: "Estruturas de ferro sob medida para área externa.",
		icon: Tent,
		photo: "/assets/cobertura-garagem.jpg",
		cta: "Pedir orçamento de estrutura",
		message: WHATSAPP_MESSAGES.estruturas,
		href: "/cobertura-metalica",
	},
	esquadrias: {
		id: "esquadrias",
		name: "Esquadrias de ferro",
		description: "Janelas e portas de ferro sob medida, a partir do projeto.",
		icon: AppWindow,
		photo: "/assets/esquadria-pavilhao.jpg",
		cta: "Enviar projeto para orçamento",
		message: WHATSAPP_MESSAGES.esquadrias,
		href: "/esquadrias-de-ferro",
	},
};

export const SERVICE_ORDER: ServiceId[] = [
	"cortinas",
	"escadas",
	"grades",
	"portoes",
	"manutencao",
	"estruturas",
	"esquadrias",
];
