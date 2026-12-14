export default function WorkWidget({ title, content, experiences }) {
  return (
    <section
      className="rounded-xl border border-zinc-200 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-zinc-900"
      data-testid="workWidget"
    >
      <h2 className="text-base font-semibold text-zinc-950 dark:text-white" data-testid="workWidgetTitle">
        {title}
      </h2>
      <p className="mt-0.5 text-xs leading-4 text-zinc-500 dark:text-zinc-400" data-testid="workWidgetContent">
        {content}
      </p>
      <ul className="mt-1">
        {experiences.map((experience, index) => (
          <li
            className="flex items-start gap-2 border-t border-zinc-100 py-1 first:border-0 dark:border-white/10"
            key={experience.organization}
            data-testid={`workWidgetItem${index}`}
          >
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--skill-accent)]" aria-hidden="true" />
            <div className="min-w-0">
              <h3
                className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100"
                data-testid={`workWidgetItemTitle${index}`}
              >
                {experience.organization}
              </h3>
              <div className="mt-0.5 flex flex-wrap gap-x-2 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                <span data-testid={`workWidgetItemContent${index}`}>{experience.jobTitle}</span>
                <span data-testid={`workWidgetItemDates${index}`}>
                  {experience.startYear} – {experience.endYear || "current"}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
