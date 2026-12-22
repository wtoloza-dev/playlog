import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/shared/ui/Icon";
import { POINTS_BY_PLACE } from "../domain/computeTournament";

/*
 * Summary of the Spanish rulebooks of Heat (base, advanced and championship,
 * Heavy Rain and Tunnel Vision). Terms are the ones printed on the box.
 */

const STEPS = [
	{
		title: "Cambiar Marcha",
		text: "Mantén tu marcha o sube o baja una. Cambiar dos marchas cuesta 1 carta de Motor forzado: anúncialo, paga la carta y mueve tu peón.",
	},
	{
		title: "Jugar cartas",
		text: "Bocabajo y tantas como tu marcha: 1 carta en 1ª, 2 en 2ª, 3 en 3ª y 4 en 4ª. Vale cualquier carta menos las de Motor forzado.",
		note: "Los pasos 1 y 2 los hacen todos a la vez. Del 3 al 9 se juega de uno en uno, empezando por el coche más adelantado y pegado al trazado.",
	},
	{
		title: "Revelar y mover",
		text: "Revela y suma los valores: esa es tu velocidad. Avanza esos espacios, en la casilla más cercana al trazado. Los coches nunca bloquean el paso, pero si el espacio de llegada está lleno, te quedas en el primer espacio con hueco por detrás.",
		note: "Cada símbolo de Estrés vale entre 1 y 4: revela cartas de tu mazo hasta que salga una Básica y cuéntala. Las que no lo sean van directas a tu pila de descartes.",
	},
	{
		title: "Adrenalina",
		text: "Solo si eres el último coche en mover (los dos últimos si corren 5 o más). No es un paso en sí: te da símbolos extra para la Reacción, 1 espacio más de velocidad y/o 1 Enfriamiento extra. No se guarda para otra ronda.",
		note: "Cuenta los coches con los que empezó la carrera, no los que siguen corriendo. Si la usas, suma +1 a tu velocidad al comprobar la curva.",
	},
	{
		title: "Reacción",
		text: "Activa, en el orden que quieras, los símbolos que tengas: los de tu marcha (Impulso y Enfriamiento) y la Adrenalina. Cada uno se completa por separado.",
	},
	{
		title: "Rebufo",
		text: "Opcional, una vez por turno: si terminas al lado de otro coche o en el espacio justo detrás de uno, avanzas 2 espacios más. Si todos los espacios de llegada están ocupados, te quedas en el primer hueco por detrás.",
		note: "El Rebufo no suma a tu velocidad al comprobar la curva.",
	},
	{
		title: "Comprobar curva",
		text: "Solo si cruzaste una línea de curva. Compara tu velocidad total con la velocidad máxima de la curva: si es igual o menor no pasa nada; si la superas, pagas tantas cartas de Motor forzado como la diferencia. Con varias curvas en un turno, se paga cada una por separado, empezando por la primera.",
	},
	{
		title: "Descartar",
		text: "Opcional: descarta las cartas que no quieras guardar, bocarriba. No puedes descartar cartas de Estrés ni de Motor forzado. Nadie puede mirar las pilas de descartes, solo la carta de arriba.",
	},
	{
		title: "Reponer la mano",
		text: "Las cartas de tu área de juego van a la pila de descartes y robas hasta tener 7. Si tu mazo se agota, baraja tu pila de descartes para formar uno nuevo. Si pasa durante tu turno, no mezcles las cartas del área de juego.",
	},
];

const CARDS = [
	{
		icon: "bolt",
		tone: "bg-ink",
		title: "Básicas",
		text: "Tus cartas de avance, con valor de velocidad. Cada piloto tiene 12 (hay 72 en el juego). Llevan el símbolo de carta Básica.",
	},
	{
		icon: "flame",
		tone: "bg-action",
		title: "Motor forzado",
		text: "Es el combustible y también el castigo. Empiezas con 6 en el Motor (tu tablero dice cuántas) y las pagas para cambiar dos marchas, hacer un Impulso o pasarte en una curva. Pagar es pasar una del Motor a tu pila de descartes. Luego vuelve a tu mazo y a tu mano, donde no se puede jugar ni descartar y te quita sitio. Solo regresa al Motor con Enfriamiento. Por eso la misma carta puede usarse varias veces en una carrera.",
	},
	{
		icon: "wave",
		tone: "bg-gold",
		title: "Estrés",
		text: "Representa los lapsus de concentración. Empiezas con 3 barajadas en tu mazo, y el trompo te da más. Al jugarla, su valor es desconocido: revelas cartas del mazo hasta una Básica (entre 1 y 4) y esa cuenta. Tendrás que jugarlas para quitártelas de la mano.",
	},
	{
		icon: "gear",
		tone: "bg-meeple-teal",
		title: "Mejora inicial",
		text: "Tres por piloto, barajadas en tu mazo al empezar. Dos (la de valor 0 y la de valor 5) se usan casi como una Básica; la diferencia es que se descartan al girarlas para resolver un símbolo. La tercera es una carta de Motor forzado extra que empieza en el mazo en vez de en el Motor. Con el módulo Boxes se devuelven a la caja.",
	},
];

const SYMBOLS = [
	{
		title: "Enfriamiento",
		text: "Devuelve al Motor cartas de Motor forzado de tu mano, hasta el número que indique el símbolo. Lo normal es conducir en 1ª (Enfriamiento 3) o en 2ª (Enfriamiento 1).",
	},
	{
		title: "Impulso",
		text: "Sea cual sea tu marcha, paga 1 carta de Motor forzado, una vez por turno, y ganas el símbolo que aparece en tu tablero de Piloto. Muévete en consecuencia (puedes acabar bloqueado). Sin cartas en el Motor no hay Impulso.",
	},
];

const UPGRADES = [
	[
		"Motor forzado adicionales",
		"Funcionan como las normales, pero empiezan en tu mazo.",
	],
	[
		"Tracción en las 4 ruedas",
		"Dan velocidad o Enfriamiento, pero añaden símbolos de velocidad desconocida: menos control.",
	],
	["Frenos", "Tienen varios valores de velocidad y eliges uno."],
	["Sistema de refrigeración", "Son cartas de Enfriamiento."],
	["Chasis", "Te permiten descartar cartas de Estrés."],
	[
		"RPM",
		"Aceleran en los momentos clave para adelantar; rinden más a la salida de las curvas.",
	],
	[
		"Neumáticos",
		"Más velocidad en curva, o sacrificar agarre a cambio de Enfriamiento.",
	],
	[
		"Alerones",
		"Más velocidad en curva, pero poco fiables: piden cartas de Motor forzado.",
	],
	[
		"Turbocompresor",
		"Los valores de velocidad más altos, a cambio de cartas de Motor forzado.",
	],
	["Combustible", "El «supercombustible ilegal»."],
	[
		"Pedal del acelerador",
		"Se juegan además de las cartas previstas y suman velocidad.",
	],
	["Suspensión", "Se pueden jugar ronda tras ronda."],
];

const MEJORA_SYMBOLS = [
	[
		"Motor forzado (obligatorio)",
		"Pasas del Motor a tu descarte el número indicado: es el coste de jugar la carta. Si no puedes pagarlo, descartas la Mejora y juegas en su lugar una Básica aleatoria de tu mazo.",
	],
	[
		"Chatarra",
		"Descartas la carta de arriba de tu mazo tantas veces como indique.",
	],
	[
		"Ajustar la Velocidad máxima",
		"Si cruzas una curva este turno, su velocidad máxima cambia para ti: con «+» pasas más rápido y con «−» más despacio.",
	],
	["Enfriamiento", "Devuelve al Motor hasta ese número de cartas de tu mano."],
	[
		"Rebufo perfecto",
		"Si usas el Rebufo, sus 2 espacios aumentan en el número indicado.",
	],
	[
		"Reducir Estrés",
		"Descartas de inmediato hasta ese número de cartas de Estrés de tu mano.",
	],
	[
		"Actualizar",
		"Puedes poner la carta encima de tu mazo en vez de descartarla en el paso 9.",
	],
	[
		"Recuperación (opcional)",
		"Buscas en tu pila de descartes hasta ese número de cartas y las barajas en tu mazo.",
	],
	[
		"Poner la directa (opcional)",
		"Juegas la carta desde la mano en la Reacción, con todos sus efectos como si la hubieras jugado en el paso 3.",
	],
	[
		"Pisar a fondo (opcional)",
		"+1 de velocidad por cada símbolo que uses este turno. Si lo haces, aplica a todos y cuenta para la curva.",
	],
	[
		"Un solo uso",
		"En el paso 8 la carta se retira de la partida en vez de descartarse.",
	],
];

function Block({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<details className="panel group">
			<summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-3 font-display text-2xl font-semibold [&::-webkit-details-marker]:hidden">
				{title}
				<Icon
					name="plus"
					className="size-5 text-muted transition-transform group-open:rotate-45"
				/>
			</summary>
			<div className="flex flex-col gap-3 border-t border-line p-3">
				{children}
			</div>
		</details>
	);
}

function Terms({ items }: { items: readonly (readonly [string, string])[] }) {
	return (
		<dl className="flex flex-col gap-2.5">
			{items.map(([term, text]) => (
				<div key={term}>
					<dt className="font-display text-xl leading-tight font-semibold">
						{term}
					</dt>
					<dd className="text-muted">{text}</dd>
				</div>
			))}
		</dl>
	);
}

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
						Resumen de los reglamentos de tu caja, con los nombres que trae el
						juego. Ante cualquier duda manda el reglamento.
					</p>
				</div>
			</header>

			<section className="flex flex-col gap-2">
				<h2 className="text-2xl font-semibold">De qué va</h2>
				<p>
					Una carrera de coches de los años 60. Gana quien primero cruce la meta
					tras las vueltas que indique el circuito. Para la primera partida se
					recomienda una sola vuelta al circuito de EE. UU.
				</p>
				<p className="text-muted">
					Sumas el valor de las cartas para saber cuánto avanzas, pero cada
					curva tiene una velocidad máxima. Pasarte te cuesta cartas de Motor
					forzado, que luego acaban atascándote la mano. Si no puedes pagarlas,
					haces un trompo.
				</p>
				<p className="text-sm text-muted">
					Para igualar una partida con principiantes, quien domine el juego
					puede retirar 1 o 2 cartas de Motor forzado de su coche.
				</p>
			</section>

			<section>
				<h2 className="mb-2 text-2xl font-semibold">Tu turno en nueve pasos</h2>
				<p className="mb-3 text-sm text-muted">
					Son obligatorios los pasos 1, 2, 3 y 9. Los demás se aplican solo a
					veces.
				</p>
				<ol className="flex flex-col gap-2">
					{STEPS.map((step, index) => (
						<li
							key={step.title}
							className="panel flex gap-3 p-3 sm:gap-4 sm:p-4"
						>
							<Image
								src={`/pasos-heat/${index + 1}.png`}
								alt=""
								unoptimized
								width={160}
								height={160}
								className="size-20 shrink-0 rounded-full sm:size-28"
							/>
							<div className="min-w-0">
								<h3 className="font-display text-2xl leading-tight font-semibold">
									<span className="tabular-nums text-muted">{index + 1}. </span>
									{step.title}
								</h3>
								<p className="mt-1">{step.text}</p>
								{step.note && (
									<p className="mt-2 text-sm text-muted">{step.note}</p>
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
									{card.title}
								</h3>
								<p className="mt-1">{card.text}</p>
							</div>
						</li>
					))}
				</ul>

				<h3 className="mt-4 mb-2 text-xl font-semibold">
					Los símbolos básicos
				</h3>
				<ul className="flex flex-col gap-2">
					{SYMBOLS.map((symbol) => (
						<li key={symbol.title} className="panel p-3">
							<h4 className="font-display text-2xl leading-tight font-semibold">
								{symbol.title}
							</h4>
							<p className="mt-1">{symbol.text}</p>
						</li>
					))}
				</ul>
				<p className="mt-2 text-sm text-muted">
					Los símbolos siempre suman a tu velocidad al comprobar la curva.
				</p>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">Curvas y trompos</h2>
				<p>
					Si tu velocidad total es igual o menor que la máxima de la curva, no
					pasa nada. Si la superas, pagas cartas de Motor forzado, tantas como
					la diferencia.
				</p>
				<div className="panel p-3">
					<h3 className="flex items-center gap-2 font-display text-2xl font-semibold">
						<Icon name="flame" className="size-5 text-action" />
						Trompo
					</h3>
					<p className="mt-1">
						Si no tienes cartas suficientes en el Motor, pagas todas las que
						tengas y haces un trompo al instante. Tu coche vuelve al primer
						espacio libre antes de la línea de curva. Robas a tu mano 1 carta de
						Estrés extra si ibas en 1ª o 2ª, o 2 si ibas en 3ª o 4ª. Tu peón
						baja a 1ª.
					</p>
				</div>
				<div className="panel p-3">
					<h3 className="font-display text-2xl font-semibold">
						Mano bloqueada
					</h3>
					<p className="mt-1">
						Si tienes tanto Motor forzado en la mano que no llegas a las cartas
						que pide tu marcha, juegas todas las que puedas y completas con
						cartas de Motor forzado. El coche no se mueve: al revelar, tu peón
						baja a 1ª, descartas lo jugado y pasas directo al paso 9.
					</p>
				</div>
			</section>

			<section className="flex flex-col gap-2">
				<h2 className="text-2xl font-semibold">Final de carrera</h2>
				<p>
					Gana quien cruce primero la meta tras la última vuelta. Si varios la
					cruzan a la vez, gana el coche más adelantado; si van lado a lado, el
					que esté pegado al trazado.
				</p>
				<p className="text-muted">
					Cruzada la meta, no hay Rebufo ni límite en las curvas: avanzas todo
					lo que puedas. Al final de la ronda los coches que terminaron salen de
					la pista y ocupan la clasificación final, y se sigue hasta que acaben
					todos.
				</p>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="text-2xl font-semibold">Puntos de este campeonato</h2>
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
					Es la escala del bloc de Campeonato oficial: de 9 puntos al ganador a
					1 al sexto, y nada del séptimo en adelante. Gana quien más puntos
					sume. Si empatan, decide quien terminó mejor la última carrera, como
					en el reglamento. La parrilla de cada carrera sigue la clasificación:
					el líder sale en la pole.
				</p>
			</section>

			<section className="flex flex-col gap-2">
				<h2 className="text-2xl font-semibold">Para ir más lejos</h2>
				<Block title="Módulo Boxes: tu coche, a medida">
					<p>
						Cada piloto monta su coche con 3 cartas de Mejora, normales o
						avanzadas. Las Mejoras iniciales vuelven a la caja. Antes de
						empezar, se hacen 3 rondas de selección: se reparte una carta por
						piloto más 3, y se elige de atrás hacia delante en la parrilla; la
						segunda ronda va de delante hacia atrás y la tercera otra vez de
						atrás hacia delante. Las tres cartas se barajan en tu mazo.
					</p>
					<p className="text-sm text-muted">
						Para empezar sin elegir, baraja las Mejoras normales y reparte 3 a
						cada piloto.
					</p>
					<h4 className="font-display text-xl font-semibold">
						Tipos de Mejora
					</h4>
					<Terms items={UPGRADES.map(([a, b]) => [a, b] as const)} />
					<h4 className="font-display text-xl font-semibold">
						Símbolos de las Mejoras
					</h4>
					<p className="text-sm text-muted">
						Se aplican en la Reacción, en el orden que quieras. Los marcados
						como obligatorios son el coste de la carta.
					</p>
					<Terms items={MEJORA_SYMBOLS.map(([a, b]) => [a, b] as const)} />
				</Block>

				<Block title="Leyendas: pilotos automáticos">
					<p>
						Coches controlados por un mazo de 10 cartas de Leyenda, para correr
						solo o llenar la parrilla. Se aconsejan si hay menos de 4 pilotos, y
						al menos 2 Leyendas.
					</p>
					<p className="text-muted">
						Cerca de una curva intentan pasarla; lejos, avanzan lo más rápido
						que pueden sin pasarse. Nunca usan Rebufo, Motor forzado ni
						Enfriamiento, y cuentan para la Adrenalina. Para endurecerlas,
						súmales 1 o más a su velocidad límite (los diseñadores usan +2).
					</p>
				</Block>

				<Block title="Tiempo atmosférico y estado de la pista">
					<p>
						Una ficha de Clima para toda la carrera cambia la preparación de
						todos: más o menos cartas de Estrés o de Motor forzado, o mover 3 de
						Motor forzado al mazo o al descarte. Además, se roba una ficha de
						Estado de la pista por curva.
					</p>
					<p className="text-muted">
						Esas fichas pueden subir o bajar 1 la velocidad máxima de una curva,
						añadir Recalentamiento (+1 carta de coste si te pasas), dar Rebufo
						perfecto o un Impulso sin coste en un sector, o activar el Clima en
						él: Rebufo de 4 espacios, sin Rebufo, +1 Enfriamiento o sin
						Enfriamiento.
					</p>
				</Block>

				<Block title="Sistema de Campeonato oficial">
					<p>
						Una temporada de varias carreras con cartas de Evento (marcan
						circuito y preparación). Entre carreras mejoras tu coche con 1 carta
						de Mejora, y las puntuaciones se anotan en el bloc de Campeonato.
						Las temporadas históricas son 1961 (3 carreras), 1962 (3), 1963 (4),
						1964 (Heavy Rain) y 1965 (Tunnel Vision).
					</p>
					<p className="text-muted">
						La parrilla sigue la clasificación: el líder sale en la pole. Gana
						la temporada quien más puntos tenga, y en un empate, quien terminó
						mejor la última carrera.
					</p>
					<h4 className="font-display text-xl font-semibold">Patrocinio</h4>
					<p className="text-muted">
						Cartas especiales de un solo uso que entran en tu mano. Las ganas
						con la Prensa: cruzando su curva aprovechando el Rebufo, o superando
						en 2 o más su velocidad máxima. Nunca más de 1 por curva con Prensa,
						ni en el turno de un trompo. Las que no uses pasan a la siguiente
						carrera y, al acabar la temporada, no valen nada.
					</p>
				</Block>

				<Block title="Modo Torneo (variante oficial)">
					<p>
						Para quien busque más competitividad: nadie cambia de marcha en el
						paso 1, pero todos juegan cartas. En Revelar y mover enseñas cuántas
						cartas jugaste y solo entonces cambias de marcha.
					</p>
					<p className="text-muted">
						Cambiar dos marchas cuesta 1 carta de Motor forzado, que pagas en
						ese momento. Si no puedes pagarla, al subir descartas al azar una
						carta jugada, y al bajar sumas una Básica aleatoria de tu mazo.
					</p>
				</Block>

				<Block title="Heavy Rain: Japón y México">
					<p>
						Añade un piloto más (hasta 7) con su coche, tablero y cartas, junto
						con chicanes, asfalto mojado y Leyendas agresivas.
					</p>
					<Terms
						items={[
							[
								"Zonas Lluviosas",
								"En Japón: si tu coche empieza la ronda en una, bajar de marcha te cuesta 1 carta de Motor forzado extra. Bajar una marcha cuesta 1 carta y bajar dos cuestan 2.",
							],
							[
								"Chicanes",
								"Dos líneas de curva seguidas con la misma velocidad máxima y espacios entre ellas, con borde azul. Sin el módulo de clima, cuentan como curvas normales.",
							],
							[
								"Leyendas agresivas",
								"Una Leyenda que empieza en un espacio con chevrón sobre el Diamante puede superar una línea de curva más esa ronda.",
							],
							[
								"Refrigeración avanzada",
								"Símbolo opcional para campeonato o Boxes: miras tu pila de descartes, sacas de ella hasta ese número de cartas de Motor forzado y las devuelves al Motor.",
							],
						]}
					/>
				</Block>

				<Block title="Tunnel Vision: España y Países Bajos">
					<p>
						Añade otro piloto (hasta 8), chicanes en los dos circuitos, Leyendas
						agresivas (una curva más por cada chevrón), túneles y el símbolo de
						Ráfaga.
					</p>
					<Terms
						items={[
							[
								"Túneles",
								"En el circuito de España: mientras tu coche está en un espacio de túnel no puedes descartar cartas de tu mano, y esto manda sobre cualquier efecto. El Enfriamiento y la Chatarra no cuentan como descartar, así que sí valen.",
							],
							[
								"Ráfaga",
								"Símbolo opcional de la Reacción: avanzas hasta ese número de espacios. Todos los espacios por los que entres o pases deben estar libres de coches, y en el siguiente al destino debe haber al menos un coche. No cuenta como velocidad y no es Rebufo, así que sirve para cruzar la meta. Varios símbolos de Ráfaga se pueden sumar en una sola acción.",
							],
						]}
					/>
				</Block>
			</section>

			<footer className="border-t border-line pt-4 text-sm text-muted">
				Hecho a partir de los reglamentos en español del juego base, del juego
				avanzado y de las expansiones Heavy Rain y Tunnel Vision.
			</footer>
		</div>
	);
}
