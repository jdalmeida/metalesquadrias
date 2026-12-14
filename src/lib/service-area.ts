/**
 * Área de atendimento confirmada pelo proprietário em 14/12/2026:
 * Vale do Rio Pardo, Vale do Taquari, região de Cachoeira do Sul e região de Santa Maria.
 *
 * Municípios conforme a composição oficial dos COREDEs do RS
 * (Perfis Regionais 2015, Secretaria de Planejamento do RS):
 * Vale do Rio Pardo (23), Vale do Taquari (36) e Central (19), mais
 * 4 municípios do COREDE Jacuí Centro, no caminho entre Santa Cruz e Santa Maria.
 *
 * Fonte do site e do schema (areaServed). O public/llms.txt repete esta lista:
 * ao mudar uma cidade aqui, mudar lá também.
 */

export type ServiceRegion = {
	id: string;
	name: string;
	cities: string[];
};

const byName = (a: string, b: string) => a.localeCompare(b, "pt-BR");

export const SERVICE_REGIONS: ServiceRegion[] = [
	{
		id: "vale-do-rio-pardo",
		name: "Vale do Rio Pardo",
		cities: [
			"Arroio do Tigre",
			"Boqueirão do Leão",
			"Candelária",
			"Encruzilhada do Sul",
			"Estrela Velha",
			"General Câmara",
			"Herveiras",
			"Ibarama",
			"Lagoa Bonita do Sul",
			"Mato Leitão",
			"Pantano Grande",
			"Passa Sete",
			"Passo do Sobrado",
			"Rio Pardo",
			"Santa Cruz do Sul",
			"Segredo",
			"Sinimbu",
			"Sobradinho",
			"Tunas",
			"Vale do Sol",
			"Vale Verde",
			"Venâncio Aires",
			"Vera Cruz",
		].sort(byName),
	},
	{
		id: "vale-do-taquari",
		name: "Vale do Taquari",
		cities: [
			"Anta Gorda",
			"Arroio do Meio",
			"Arvorezinha",
			"Bom Retiro do Sul",
			"Canudos do Vale",
			"Capitão",
			"Colinas",
			"Coqueiro Baixo",
			"Cruzeiro do Sul",
			"Dois Lajeados",
			"Doutor Ricardo",
			"Encantado",
			"Estrela",
			"Fazenda Vilanova",
			"Forquetinha",
			"Ilópolis",
			"Imigrante",
			"Lajeado",
			"Marques de Souza",
			"Muçum",
			"Nova Bréscia",
			"Paverama",
			"Poço das Antas",
			"Pouso Novo",
			"Progresso",
			"Putinga",
			"Relvado",
			"Roca Sales",
			"Santa Clara do Sul",
			"Sério",
			"Tabaí",
			"Taquari",
			"Teutônia",
			"Travesseiro",
			"Vespasiano Corrêa",
			"Westfália",
		].sort(byName),
	},
	{
		id: "regiao-de-cachoeira-do-sul",
		name: "Região de Cachoeira do Sul",
		cities: [
			"Cachoeira do Sul",
			"Novo Cabrais",
			"Paraíso do Sul",
			"Restinga Seca",
		].sort(byName),
	},
	{
		id: "regiao-de-santa-maria",
		name: "Região de Santa Maria",
		cities: [
			"Agudo",
			"Dilermando de Aguiar",
			"Dona Francisca",
			"Faxinal do Soturno",
			"Formigueiro",
			"Itaara",
			"Ivorá",
			"Jari",
			"Júlio de Castilhos",
			"Nova Palma",
			"Pinhal Grande",
			"Quevedos",
			"Santa Maria",
			"São João do Polêsine",
			"São Martinho da Serra",
			"São Pedro do Sul",
			"Silveira Martins",
			"Toropi",
			"Tupanciretã",
		].sort(byName),
	},
];

/** Frase curta com artigos, para texto corrido: "Atendemos {SERVICE_AREA_SUMMARY}." */
export const SERVICE_AREA_SUMMARY =
	"o Vale do Rio Pardo, o Vale do Taquari, Cachoeira do Sul e a região de Santa Maria";

/** Cidades mais citadas em buscas, para texto corrido (não substitui a lista). */
export const MAIN_CITIES = [
	"Santa Cruz do Sul",
	"Venâncio Aires",
	"Vera Cruz",
	"Rio Pardo",
	"Candelária",
	"Lajeado",
	"Estrela",
	"Teutônia",
	"Encantado",
	"Cachoeira do Sul",
	"Santa Maria",
];

export const ALL_CITIES = SERVICE_REGIONS.flatMap((r) => r.cities);
