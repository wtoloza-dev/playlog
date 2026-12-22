import { HEAT_CIRCUITS, HEAT_SETS, type HeatCircuit } from "@/constants";

/** The eight Heat circuits we own, grouped by the box they came in. */
export function CircuitPicker({
	circuit,
	onChange,
}: {
	circuit: HeatCircuit | null;
	onChange: (circuit: HeatCircuit) => void;
}) {
	return (
		<div className="flex flex-col gap-3">
			{HEAT_SETS.map((set) => (
				<fieldset key={set.id} className="flex min-w-0 flex-col gap-2">
					<legend className="mb-2 text-sm text-muted">{set.label}</legend>
					<div className="grid grid-cols-2 gap-2">
						{HEAT_CIRCUITS.filter((c) => c.set === set.id).map((c) => (
							<button
								key={c.id}
								type="button"
								onClick={() => onChange(c.id)}
								aria-pressed={circuit === c.id}
								className={`btn ${circuit === c.id ? "btn-primary" : "btn-quiet"}`}
							>
								{c.label}
							</button>
						))}
					</div>
				</fieldset>
			))}
		</div>
	);
}
