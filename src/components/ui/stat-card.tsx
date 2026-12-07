export function StatCard({ label, value, subtext }: { label: string; value: string | number; subtext?: string }) {
  return (
    <div className="p-6 bg-white rounded-xl border border-border shadow-sm">
      <h3 className="text-sm font-medium text-text-secondary">{label}</h3>
      <p className="text-2xl font-semibold mt-2">{value}</p>
      {subtext && <p className="text-xs text-text-secondary mt-1">{subtext}</p>}
    </div>
  );
}
