import { cn } from '../../lib/utils';

export function Table({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-lg border border-border bg-white shadow-sm", className)}>
      <table className="w-full text-sm text-left border-collapse">
        {children}
      </table>
    </div>
  );
}

export function THead({ children }: { children: React.ReactNode }) {
  return <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-semibold">{children}</thead>;
}

export function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-6 py-4">{children}</th>;
}

export function Td({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={cn("px-6 py-4 border-t border-slate-100", className)}>{children}</td>;
}
