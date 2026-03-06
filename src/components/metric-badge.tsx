type MetricBadgeProps = {
  label: string;
  value: string;
};

export function MetricBadge({ label, value }: MetricBadgeProps) {
  return (
    <div className="rounded-[22px] border border-[var(--line)] bg-[rgba(10,9,8,0.74)] px-4 py-3">
      <p className="text-[0.68rem] uppercase tracking-[0.3em] text-[var(--text-3)]">
        {label}
      </p>
      <p className="mt-2 font-display text-2xl leading-none text-[var(--text-1)]">
        {value}
      </p>
    </div>
  );
}
