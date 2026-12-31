type Step = { readonly level: string; readonly date: string };

/** Role progression inside one company: each promotion branches off the previous level. */
export const CareerTree = ({
  company,
  steps,
}: {
  company: string;
  steps: readonly Step[];
}) => (
  <div className="mt-5">
    <p className="label">{company}</p>
    <ol>
      {steps.map((step, index) => {
        const current = index === steps.length - 1;
        return (
          <li
            key={step.level}
            className="relative flex flex-wrap items-baseline gap-x-3 pl-7 pt-3"
            style={{ marginLeft: `${index * 1.75}rem` }}
          >
            {/* Elbow connecting this level to its parent. */}
            <span
              className="absolute left-1 top-0 h-[1.4rem] w-4 border-b border-l border-ink/35"
              aria-hidden="true"
            />
            <span
              className={`h-2 w-2 self-center ${current ? "bg-signal" : "bg-ink/35"}`}
              aria-hidden="true"
            />
            <span className={current ? "font-semibold" : "text-muted"}>
              {step.level}
            </span>
            <span className="label">{step.date}</span>
          </li>
        );
      })}
    </ol>
  </div>
);
