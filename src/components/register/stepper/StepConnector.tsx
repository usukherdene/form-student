import { cn } from "@/lib/utils";

export const StepConnector = ({ filled }: { filled: boolean }) => (
  <span
    className={cn(
      "flex-1 origin-left bg-[#d9a2b5] transition-transform duration-300",
      filled ? "scale-x-100" : "scale-x-0",
    )}
  />
);
