import { usePostHog } from "@posthog/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState } from "react";

export type GalleryPhoto = { src: string; caption: string };

const PHOTOS: GalleryPhoto[] = [
	{ src: "/assets/cortina4.jpg", caption: "Cortina de ferro automatizada" },
	{
		src: "/assets/transvizion_externa.jpg",
		caption: "Transvision — vista externa",
	},
	{
		src: "/assets/transvizion_interna.jpg",
		caption: "Transvision — vista interna",
	},
	{ src: "/assets/escada.jpg", caption: "Escada de ferro" },
	{ src: "/assets/escada1.jpg", caption: "Escada de ferro — detalhe" },
	{ src: "/assets/guarda_corpo.jpg", caption: "Guarda-corpo" },
	{ src: "/assets/grade_residencial.jpg", caption: "Grade residencial" },
	{ src: "/assets/grade_janela.jpg", caption: "Grade de janela" },
	{ src: "/assets/grade_condomínio.jpg", caption: "Grade — condomínio" },
	{ src: "/assets/sacada.jpg", caption: "Guarda-corpo de sacada" },
	{ src: "/assets/portao-garagem.jpg", caption: "Portão de garagem" },
	{ src: "/assets/portao-social.jpg", caption: "Portão social" },
	{
		src: "/assets/cobertura-garagem.jpg",
		caption: "Cobertura metálica de garagem",
	},
	{ src: "/assets/cobertura-curva.jpg", caption: "Cobertura curva" },
	{
		src: "/assets/escada-metalica-preta.jpg",
		caption: "Escada metálica com guarda-corpo",
	},
];

export function Gallery({ photos = PHOTOS }: { photos?: GalleryPhoto[] }) {
	const posthog = usePostHog();
	const dialog = useRef<HTMLDialogElement>(null);
	const track = useRef<HTMLDivElement>(null);
	const [atual, setAtual] = useState(0);

	// ponytail: native <dialog> + CSS scroll-snap carousel; swipe and Esc come from the browser
	function abrir(i: number) {
		setAtual(i);
		dialog.current?.showModal();
		const t = track.current;
		if (t) t.scrollLeft = i * t.clientWidth;
		posthog.capture("gallery_photo_opened", { photo: photos[i].src });
	}

	function passar(dir: number) {
		const t = track.current;
		if (t) t.scrollBy({ left: dir * t.clientWidth, behavior: "smooth" });
	}

	return (
		<section
			id="trabalhos"
			className="border-b border-border-subtle bg-background"
		>
			<div className="page-wrap py-16 md:py-20">
				<h2 className="font-heading text-2xl font-bold text-strong md:text-3xl">
					Trabalhos realizados
				</h2>
				<p className="mt-2 max-w-lg text-foreground">
					Fotos de peças executadas pela nossa equipe.
				</p>
				<div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3">
					{photos.map((photo, i) => (
						<figure
							key={photo.src}
							className="overflow-hidden rounded-lg border border-border-default"
						>
							<button
								type="button"
								onClick={() => abrir(i)}
								aria-label={`Ampliar foto: ${photo.caption}`}
								className="block w-full cursor-zoom-in"
							>
								<img
									src={photo.src}
									alt={photo.caption}
									className="h-48 w-full object-cover"
								/>
							</button>
							<figcaption className="bg-card px-3 py-2 text-xs font-medium text-foreground">
								{photo.caption}
							</figcaption>
						</figure>
					))}
				</div>
			</div>

			<dialog
				ref={dialog}
				aria-label="Fotos de trabalhos realizados"
				onKeyDown={(e) => {
					if (e.key === "ArrowLeft") passar(-1);
					if (e.key === "ArrowRight") passar(1);
				}}
				className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
			>
				<div
					ref={track}
					onScroll={(e) =>
						setAtual(
							Math.round(
								e.currentTarget.scrollLeft / e.currentTarget.clientWidth,
							),
						)
					}
					className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
				>
					{photos.map((photo) => (
						<figure
							key={photo.src}
							className="flex h-full w-full shrink-0 snap-center flex-col items-center justify-center gap-3 p-4"
						>
							<img
								src={photo.src}
								alt={photo.caption}
								loading="lazy"
								className="max-h-[80dvh] max-w-full object-contain"
							/>
							<figcaption className="text-sm text-white/85">
								{photo.caption}
							</figcaption>
						</figure>
					))}
				</div>

				<span className="absolute top-4 left-4 font-mono text-sm text-white/75">
					{atual + 1} / {photos.length}
				</span>
				<button
					type="button"
					onClick={() => dialog.current?.close()}
					aria-label="Fechar"
					className="absolute top-2 right-2 rounded-full p-3 hover:bg-white/10"
				>
					<X className="size-6" />
				</button>
				<button
					type="button"
					onClick={() => passar(-1)}
					disabled={atual === 0}
					aria-label="Foto anterior"
					className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-black/50 p-2 disabled:opacity-0"
				>
					<ChevronLeft className="size-7" />
				</button>
				<button
					type="button"
					onClick={() => passar(1)}
					disabled={atual === photos.length - 1}
					aria-label="Próxima foto"
					className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-black/50 p-2 disabled:opacity-0"
				>
					<ChevronRight className="size-7" />
				</button>
			</dialog>
		</section>
	);
}
