type Props = {
  title: string;
  id?: string;
  children?: React.ReactNode;
  actions?: React.ReactNode;
};

/** Split header used by the showcase sections: title left, intro and actions right. */
export function SectionHeader({ title, id, children, actions }: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
      <h2 id={id} className="display text-4xl sm:text-5xl">
        {title}
      </h2>
      <div>
        {children && (
          <div className="max-w-[58ch] space-y-3 text-[1.0625rem] leading-relaxed text-ink/75">
            {children}
          </div>
        )}
        {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </div>
  );
}
