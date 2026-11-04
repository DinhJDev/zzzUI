import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import Link from "next/link";
import { cn } from "@/lib/zero/cn";

type StampProps = useRender.ComponentProps<"span"> & {
  /** Filled with the accent. */
  urgent?: boolean;
};

/** A slab of your own that takes `render`, built the way zzzUI's Badge is. */
function Stamp({ className, urgent = false, render, ...props }: StampProps) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(
          "slab slab-cut-both inline-flex w-fit items-center font-black font-zero text-zero-sm italic [--slab-h:var(--height-zero-sm)] [--slab-px:0.75rem]",
          // state arrives as data-* attributes: urgent={true} writes data-urgent
          "data-urgent:[--slab-fill:var(--color-zero-accent)] data-urgent:[--slab-ink:var(--color-zero-ink)]",
          // rendered as a link it can be pointed at and focused, so it needs both looks
          "[a]:hover:[--slab-fill:var(--color-zero-lifted)] [a]:data-urgent:hover:[--slab-fill:var(--color-zero-accent-hi)]",
          "outline-none focus-visible:[--slab-line:var(--color-zero-focus)] focus-visible:[--slab-gap:var(--zero-stroke-thin)] focus-visible:[--slab-gap-fill:var(--color-zero-ink)]",
          className,
        ),
      },
      props,
    ),
    render,
    state: { slot: "stamp", urgent },
  });
}

export default function CompositionOwn() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Stamp>Fragile</Stamp>
      <Stamp urgent>Rush</Stamp>
      <Stamp urgent render={<Link href="#job-442" />}>
        Job 442
      </Stamp>
    </div>
  );
}
