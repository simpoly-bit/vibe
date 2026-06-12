import { Activity } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <Activity className="h-5 w-5 text-brand" strokeWidth={2.5} aria-hidden />
      <span className="text-[18px] font-bold tracking-tight text-foreground">
        핏메이트
      </span>
    </span>
  );
}
