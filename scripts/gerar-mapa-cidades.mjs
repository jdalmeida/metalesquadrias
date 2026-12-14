/**
 * Gera public/mapa-cidades-atendidas.svg, o mapa das cidades
 * atendidas que aparece na seção "Cidades atendidas" da página inicial.
 *
 * Rodar de novo sempre que a lista em src/lib/service-area.ts mudar:
 *   node --experimental-strip-types scripts/gerar-mapa-cidades.mjs [malha.geojson]
 *
 * Malha municipal do RS: IBGE, na cópia em GeoJSON do repositório
 * tbrugz/geodata-br (baixada automaticamente se nenhum arquivo for passado).
 */
import { readFile, writeFile } from "node:fs/promises";
import { SERVICE_REGIONS } from "../src/lib/service-area.ts";

const MESH_URL =
	"https://raw.githubusercontent.com/tbrugz/geodata-br/master/geojson/geojs-43-mun.json";
const OUT = new URL("../public/mapa-cidades-atendidas.svg", import.meta.url);
const FACTORY_CITY = "Santa Cruz do Sul";
// Cidades com nome escrito no mapa. Poucas e espaçadas, para os nomes não se encostarem;
// a lista completa fica logo abaixo do mapa, em texto.
const LABELED_CITIES = [
	"Santa Maria",
	"Cachoeira do Sul",
	"Candelária",
	"Rio Pardo",
	"Venâncio Aires",
	"Lajeado",
	"Encantado",
];
const WIDTH = 800;
const MARGIN_DEG = 0.15;
const SIMPLIFY_PX = 1.2;

const norm = (s) =>
	s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

const meshPath = process.argv[2];
const mesh = meshPath
	? JSON.parse(await readFile(meshPath, "utf8"))
	: await (await fetch(MESH_URL)).json();

const regionByCity = new Map();
for (const region of SERVICE_REGIONS)
	for (const city of region.cities) regionByCity.set(norm(city), region.id);

const rings = (geom) =>
	geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates;

const features = mesh.features.map((f) => ({
	name: f.properties.name,
	region: regionByCity.get(norm(f.properties.name)) ?? null,
	polygons: rings(f.geometry),
}));

const missing = [...regionByCity.keys()].filter(
	(k) => !features.some((f) => norm(f.name) === k),
);
if (missing.length) throw new Error(`Cidades sem malha: ${missing.join(", ")}`);

// Recorte: as cidades atendidas com uma margem; o resto aparece em cinza como contexto.
let [minX, minY, maxX, maxY] = [180, 90, -180, -90];
for (const f of features.filter((f) => f.region))
	for (const poly of f.polygons)
		for (const [x, y] of poly[0]) {
			minX = Math.min(minX, x);
			maxX = Math.max(maxX, x);
			minY = Math.min(minY, y);
			maxY = Math.max(maxY, y);
		}
minX -= MARGIN_DEG;
maxX += MARGIN_DEG;
minY -= MARGIN_DEG;
maxY += MARGIN_DEG;

const kx = Math.cos((((minY + maxY) / 2) * Math.PI) / 180);
const scale = WIDTH / ((maxX - minX) * kx);
const HEIGHT = Math.round((maxY - minY) * scale);
const project = ([lon, lat]) => [(lon - minX) * kx * scale, (maxY - lat) * scale];

const sqSegDist = ([px, py], [ax, ay], [bx, by]) => {
	let [x, y, dx, dy] = [ax, ay, bx - ax, by - ay];
	if (dx || dy) {
		const t = ((px - x) * dx + (py - y) * dy) / (dx * dx + dy * dy);
		if (t > 1) [x, y] = [bx, by];
		else if (t > 0) [x, y] = [x + dx * t, y + dy * t];
	}
	return (px - x) ** 2 + (py - y) ** 2;
};
const simplify = (pts, tol) => {
	const keep = new Uint8Array(pts.length);
	keep[0] = keep[pts.length - 1] = 1;
	const stack = [[0, pts.length - 1]];
	while (stack.length) {
		const [a, b] = stack.pop();
		let [maxD, idx] = [0, -1];
		for (let i = a + 1; i < b; i++) {
			const d = sqSegDist(pts[i], pts[a], pts[b]);
			if (d > maxD) [maxD, idx] = [d, i];
		}
		if (maxD > tol * tol) {
			keep[idx] = 1;
			stack.push([a, idx], [idx, b]);
		}
	}
	return pts.filter((_, i) => keep[i]);
};

const r1 = (n) => Math.round(n * 10) / 10;
const inView = (pts) =>
	pts.some(([x, y]) => x >= 0 && x <= WIDTH && y >= 0 && y <= HEIGHT);

// Caminho com coordenadas inteiras e relativas, para o arquivo ficar leve.
const toPath = (pts) => {
	const ints = pts.map(([x, y]) => [Math.round(x), Math.round(y)]);
	let [px, py] = ints[0];
	let d = `M${px} ${py}`;
	for (const [x, y] of ints.slice(1, -1)) {
		if (x === px && y === py) continue;
		d += `l${x - px} ${y - py}`;
		[px, py] = [x, y];
	}
	return `${d}z`;
};

const ringArea = (pts) => {
	let a = 0;
	for (let i = 0, j = pts.length - 1; i < pts.length; j = i++)
		a += pts[j][0] * pts[i][1] - pts[i][0] * pts[j][1];
	return a / 2;
};
const ringCentroid = (pts) => {
	let [cx, cy, a] = [0, 0, 0];
	for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
		const f = pts[j][0] * pts[i][1] - pts[i][0] * pts[j][1];
		cx += (pts[j][0] + pts[i][0]) * f;
		cy += (pts[j][1] + pts[i][1]) * f;
		a += f;
	}
	return [cx / (3 * a), cy / (3 * a)];
};

const shapes = [];
const centers = new Map();
for (const f of features) {
	let d = "";
	let biggest = null;
	for (const poly of f.polygons) {
		const outer = poly[0].map(project);
		if (!f.region && !inView(outer)) continue;
		for (const ring of poly) {
			const pts = simplify(ring.map(project), SIMPLIFY_PX);
			if (pts.length < 4) continue;
			d += toPath(pts);
		}
		if (!biggest || Math.abs(ringArea(outer)) > Math.abs(ringArea(biggest)))
			biggest = outer;
	}
	if (!d) continue;
	shapes.push({ name: f.name, region: f.region, d });
	if (biggest) centers.set(norm(f.name), ringCentroid(biggest));
}

const point = (city) => {
	const [x, y] = centers.get(norm(city));
	return { name: city, x: r1(x), y: r1(y) };
};
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");

// Cores de public/tokens/colors.css. O SVG vai por <img>, então não lê as variáveis CSS.
const C = {
	red: "#B60000",
	ink: "#121417",
	context: "#DDE0E4",
	line: "#FFFFFF",
};

const context = shapes.filter((s) => !s.region);
const served = shapes.filter((s) => s.region && norm(s.name) !== norm(FACTORY_CITY));
const factoryShape = shapes.find((s) => norm(s.name) === norm(FACTORY_CITY));
const factory = point(FACTORY_CITY);
const labels = LABELED_CITIES.map(point);

const label = ({ name, x, y }, cls = "l") =>
	`<text class="${cls}" x="${x}" y="${y}">${esc(name)}</text>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" role="img" aria-labelledby="t d">
<title id="t">Mapa das cidades atendidas pela Metal Esquadrias</title>
<desc id="d">Municípios do Vale do Rio Pardo, do Vale do Taquari, da região de Cachoeira do Sul e da região de Santa Maria, no Rio Grande do Sul, com a fábrica em Santa Cruz do Sul.</desc>
<!-- Gerado por scripts/gerar-mapa-cidades.mjs. Malha municipal: IBGE (via tbrugz/geodata-br). -->
<style>
path{stroke:${C.line};stroke-width:.8;stroke-linejoin:round}
.c{fill:${C.context}}.s{fill:${C.red};fill-opacity:.35}.f{fill:${C.red}}
text{font-family:'IBM Plex Sans',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;fill:${C.ink};paint-order:stroke;stroke:#fff;stroke-width:3.5px;stroke-linejoin:round;text-anchor:middle}
.l{font-size:15px;font-weight:500}.fl{font-size:17px;font-weight:700;text-anchor:start}
</style>
<g class="c">${context.map((s) => `<path d="${s.d}"/>`).join("")}</g>
<g class="s">${served.map((s) => `<path d="${s.d}"/>`).join("")}</g>
<path class="f" d="${factoryShape.d}"/>
${labels.map((l) => `<circle cx="${l.x}" cy="${l.y}" r="3" fill="${C.ink}"/>${label({ ...l, y: r1(l.y - 8) })}`).join("\n")}
<circle cx="${factory.x}" cy="${factory.y}" r="7" fill="${C.ink}" stroke="#fff" stroke-width="2.5"/>
${label({ name: FACTORY_CITY, x: r1(factory.x + 13), y: r1(factory.y + 6) }, "fl")}
</svg>
`;

await writeFile(OUT, svg);
console.log(
	`${shapes.length} municípios no recorte (${shapes.filter((s) => s.region).length} atendidos), ${svg.length} bytes, viewBox ${WIDTH}x${HEIGHT}`,
);
