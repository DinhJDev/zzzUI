export default function UtilitiesOwn() {
  return (
    <div className="grid w-full max-w-md gap-5">
      {/* a slab of your own: a height, a fill, an outline, cut at both ends */}
      <span className="slab slab-cut-both inline-flex w-fit items-center font-black font-zero italic [--slab-fill:var(--color-zero-accent)] [--slab-h:var(--height-zero-md)] [--slab-ink:var(--color-zero-ink)]">
        Rush delivery
      </span>
      {/* a panel with the pattern flowing under its content */}
      <div className="panel pattern relative grid gap-2 p-5">
        <p className="tilt font-black font-zero text-zero-xl italic">
          Night shift
        </p>
        <p className="font-medium font-zero-text text-zero-sm text-zero-text-2">
          Three jobs left on the board.
        </p>
      </div>
    </div>
  );
}
