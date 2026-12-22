import Link from "next/link";
import { Icon } from "@/shared/ui/Icon";
import { POINTS_BY_PLACE } from "../domain/computeTournament";

/** The nine steps of a round. The first two are played by everyone at once. */
const STEPS = [
	{
		title: "Cambia de marcha",
		en: "Shift gears",
		text: "Quédate en tu marcha o sube o baja una gratis. Saltar dos marchas cuesta 1 de Calor: pasa una carta de Calor de tu motor a la pila de descarte.",
	},
	{
		title: "Juega cartas",
		en: "Play cards",
		text: "Boca abajo, tantas como tu marcha: en 1ª una carta, en 2ª dos, en 3ª tres y en 4ª cuatro.",
		note: "Los pasos 1 y 2 los hacen todos a la vez. Del 3 al 9 se juega de uno en uno, empezando por el coche más adelantado.",
	},
	{
		title: "Revela y avanza",
		en: "Reveal & move",
		text: "Suma el valor de tus cartas: esa es tu velocidad. Avanza esos espacios. Los coches no te frenan, pero si el espacio de llegada está lleno, te quedas en el primer hueco libre detrás.",
	},
	{
		title: "Adrenalina",
		en: "Adrenaline",
		text: "Solo para el último coche (los dos últimos si corren 5 o más): un empujón para no quedarse atrás. Se usa en la reacción.",
		note: "dos transcripciones del reglamento la describen distinto (1 espacio extra y 1 Enfriar extra, o +1 de velocidad y +1 de enfriamiento). Confírmalo en el reglamento.",
	},
	{
		title: "Reacciona",
		en: "React",
		text: "Si tienes símbolos que usar (de las cartas jugadas, de tu marcha o de la adrenalina), úsalos ahora. Los básicos son Enfriar e Impulso.",
	},
	{
		title: "Rebufo",
		en: "Slipstream",
		text: "Si terminas pegado a otro coche, o justo detrás de uno, puedes avanzar 2 espacios más. El rebufo no cuenta para el límite de la curva.",
	},
	{
		title: "Mira la curva",
		en: "Check corner",
		text: "Si cruzaste una línea de curva, compara tu velocidad con su límite. Más abajo está lo que pasa si te pasas.",
	},
	{
		title: "Descarta",
		en: "Discard",
		text: "Opcional: descarta las cartas que no quieras. Las de Calor y las de Estrés no se pueden descartar.",
	},
	{
		title: "Repón la mano",
		en: "Replenish",
		text: "Las cartas jugadas van a la pila de descarte y robas hasta tener 7. Si el mazo se acaba, baraja la pila de descarte para formar uno nuevo, sin las cartas que acabas de jugar.",
	},
];

const CARDS = [
	{
		icon: "bolt",
		tone: "bg-ink",
		title: "Velocidad",
		en: "Speed",
		text: "Tu carta de avance. Suma su valor al moverte. Empiezas con 12 en tu mazo.",
	},
	{
		icon: "flame",
		tone: "bg-action",
		title: "Calor",
		en: "Heat",
		text: "Carta muerta: no tiene valor, no se puede jugar ni descartar, y te quita un hueco de la mano. Empiezas con 6 en el motor. El Calor que pagas acaba en tu mazo y vuelve a tu mano. Solo regresa al motor con Enfriar.",
	},
	{
		icon: "wave",
		tone: "bg-gold",
		title: "Estrés",
		en: "Stress",
		text: "Un comodín incómodo. Empiezas con 3 en el mazo. Al jugarla, revelas cartas del mazo hasta encontrar una de Velocidad: su valor (de 1 a 4) cuenta como el de la carta de Estrés y descartas las demás reveladas. Ocupa un hueco de tu marcha y no se puede descartar.",
	},
	{
		icon: "gear",
		tone: "bg-meeple-teal",
		title: "Mejoras iniciales",
		en: "Starting upgrades",
		text: "Tres por jugador, barajadas en tu mazo al empezar. Cada una trae su efecto impreso: léelo cuando te toque.",
	},
];

const SYMBOLS = [
	{
		title: "Enfriar",
		en: "Cooldown",
		text: "Pasa cartas de Calor de tu mano de vuelta al motor, hasta el número que indique el símbolo. En 1ª marcha puedes enfriar hasta 3 y en 2ª hasta 1.",
	},
	{
		title: "Impulso",
		en: "Boost",
		text: "Una vez por turno: paga 1 de Calor del motor (va al descarte), revela cartas del mazo hasta encontrar una de Velocidad y avanza lo que diga. Descarta las demás. Sin Calor en el motor no hay Impulso.",
	},
];

export function GuidePage() {
	return (
		<div className="flex flex-col gap-8 pb-8">
			<header className="panel overflow-hidden">
				<div className="kerb h-3" aria-hidden="true" />
				<div className="flex flex-col gap-3 p-4">
					<Link
						href="/heat"
						className="flex items-center gap-1.5 self-start text-sm text-muted"
					>
						<Icon name="back" className="size-4" />
						Volver al campeonato
					</Link>
					<h1 className="text-5xl leading-none font-semibold">Guía de Heat</h1>
					<p className="text-muted">
						Lo justo para jugar sin abrir el reglamento. Ante cualquier duda,
						manda el reglamento de la caja.
					</p>
				</div>
			</header>

			<section className="flex flex-col gap-2">
				<h2 className="text-2xl font-semibold">De qué va</h2>
				<p>
					Una carrera de coches de los años 60. Gana quien primero cruce la meta
					tras 2 vueltas (para aprender, 1 vuelta en Estados Unidos).
				</p>
				<p className="text-muted">
					Tu mazo es tu motor. Las cartas de Velocidad te hacen correr; las de
					Calor y Estrés te estorban. Ir rápido te cuesta Calor, y ese Calor
					termina atascándote la mano. Todo el juego es decidir cuándo
					arriesgar.
				</p>
			</section>

			<section>
				<h2 className="mb-2 text-2xl font-semibold">Tu turno en nueve pasos</h2>
				<ol className="flex flex-col gap-2">
					{STEPS.map((step, index) => (
						<li key={step.title} className="panel flex gap-3 p-3">
							<span className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-line font-display text-xl tabular-nums">
								{index + 1}
							</span>
							<div className="min-w-0">
								<h3 className="font-display text-2xl leading-tight font-semibold">
									{step.title}{" "}
									<span className="text-base font-medium text-muted">
										{step.en}
									</span>
								</h3>
								<p className="mt-1">{step.text}</p>
								{step.note && (
									<p className="mt-2 text-sm text-muted">
										<strong className="font-semibold text-gold">Ojo: </strong>
										{step.note}
									</p>
								)}
							</div>
						</li>
					))}
				</ol>
			</section>

			<section>
				<h2 className="mb-2 text-2xl font-semibold">Qué hace cada carta</h2>
				<ul className="flex flex-col gap-2">
					{CARDS.map((card) => (
						<li key={card.title} className="panel flex gap-3 p-3">
							<span
								aria-hidden="true"
								className="flex aspect-[5/7] w-14 shrink-0 flex-col overflow-hidden rounded-lg border border-line bg-ground"
							>
								<span className={`h-5 ${card.tone}`} />
								<span className="m-auto text-muted">
									<Icon name={card.icon as "bolt"} className="size-7" />
								</span>
							</span>
							<div className="min-w-0">
								<h3 className="font-display text-2xl leading-tight font-semibold">
									{card.title}{" "}
									<span className="text-base font-medium text-muted">
										{card.en}
									</span>
								</h3>
								<p className="mt-1">{card.text}</p>
							</div>
						</li>
					))}
				</ul>
				<p className="mt-2 text-sm text-muted">
					En las partidas avanzadas hay más: las mejoras del taller (Garage),
					que se eligen antes de la carrera y cambian cómo enfrías, te mueves o
					gestionas la velocidad, y los coches Legends, controlados por el juego
					para llenar la parrilla.
				</p>

				<h3 className="mt-4 mb-2 text-xl font-semibold">Los símbolos</h3>
				<ul className="flex flex-col gap-2">
					{SYMBOLS.map((symbol) => (
						<li key={symbol.title} className="panel p-3">
							<h4 className="font-display text-2xl leading-tight font-semibold">
								{symbol.title}{" "}
								<span className="text-base font-medium text-muted">
									{symbol.en}
								</span>
							</h4>
							<p className="mt-1">{symbol.text}</p>
						</li>
					))}
				</ul>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">Curvas y trompos</h2>
				<p>
					Cada curva tiene un límite de velocidad. Si tu velocidad es igual o
					menor, no pasa nada. Si lo superas, pagas tanto Calor como la
					diferencia, del motor a la pila de descarte. Si cruzas varias curvas
					en un turno, se revisan una por una.
				</p>
				<div className="panel p-3">
					<h3 className="flex items-center gap-2 font-display text-2xl font-semibold">
						<Icon name="flame" className="size-5 text-action" />
						Trompo{" "}
						<span className="text-base font-medium text-muted">Spin out</span>
					</h3>
					<p className="mt-1">
						Si no puedes pagar el Calor, te vas de pista: vuelves al último
						espacio antes de la curva, tomas 1 carta de Estrés extra si ibas en
						1ª o 2ª (2 si ibas en 3ª o 4ª) y bajas a 1ª marcha.
					</p>
				</div>
				<div className="panel p-3">
					<h3 className="font-display text-2xl font-semibold">
						Mano atascada{" "}
						<span className="text-base font-medium text-muted">
							Cluttered hand
						</span>
					</h3>
					<p className="mt-1">
						Si tienes tanto Calor que no puedes jugar las cartas que pide tu
						marcha, juegas las que puedas y el coche no se mueve. Vuelves a 1ª y
						saltas directo a reponer la mano.
					</p>
				</div>
			</section>

			<section className="flex flex-col gap-2">
				<h2 className="text-2xl font-semibold">Final de carrera</h2>
				<p>
					Al cruzar la meta ya no hay rebufo ni límite en las curvas: avanzas
					todo lo que puedas y tu coche sale de la carrera. Si varios cruzan en
					la misma ronda, gana el que quede más cerca de la línea de carrera. La
					carrera sigue hasta que llegan todos.
				</p>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">Puntos del campeonato</h2>
				<p>
					Cada partida de Heat que anotes con su pista es una carrera. El orden
					de llegada reparte puntos así:
				</p>
				<ol className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
					{POINTS_BY_PLACE.map((points, index) => (
						<li
							key={points}
							className="flex flex-col items-center rounded-lg border border-line bg-card py-1.5"
						>
							<span className="text-xs text-muted">{index + 1}º</span>
							<span className="font-display text-xl leading-none tabular-nums">
								{points}
							</span>
						</li>
					))}
				</ol>
				<p className="text-sm text-muted">
					Gana el campeonato quien más puntos sume. Si empatan, decide quien
					tenga más victorias, luego más podios y luego el mejor puesto
					promedio. Las partidas de Heat sin pista no cuentan.
				</p>
			</section>

			<section className="flex flex-col gap-2">
				<h2 className="text-2xl font-semibold">Las expansiones</h2>
				<p>
					<strong className="font-semibold">Heavy Rain:</strong> añade las
					pistas de Japón y México, las chicanes y un coche más.
				</p>
				<p>
					<strong className="font-semibold">Tunnel Vision:</strong> añade España
					y Países Bajos, otro coche más y una mecánica nueva de Draft. En los
					túneles de España no se pueden descartar cartas, ni en el paso 8 ni
					por un efecto; enfriar sigue permitido.
				</p>
				<p className="text-sm text-muted">
					Estos dos párrafos salen de fichas de las expansiones y no del
					reglamento de cada caja: confirma los detalles ahí.
				</p>
			</section>

			<footer className="border-t border-line pt-4 text-sm text-muted">
				Resumen hecho a partir de dos transcripciones del reglamento del juego
				base. El documento oficial manda:{" "}
				<a
					href="https://cdn.svc.asmodee.net/staging-daysofwonder/uploads/2024/07/9101-HT-Rules-EN.pdf"
					target="_blank"
					rel="noreferrer"
					className="underline"
				>
					reglamento de Days of Wonder (PDF)
				</a>
				.
			</footer>
		</div>
	);
}
