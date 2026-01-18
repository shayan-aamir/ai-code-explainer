import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface UsageCounterProps {
  remaining: number | null;
  total?: number;
}

export function UsageCounter({ remaining, total = 5 }: UsageCounterProps) {
  if (remaining === null) {
    return null;
  }

  const used = total - remaining;
  const percentage = (used / total) * 100;

  return (
    <div className="flex items-center gap-3">
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="flex items-center gap-2 text-sm text-muted-foreground cursor-help">
            <Info className="w-4 h-4" />
            <span>
              <span className="text-foreground font-medium">{remaining}</span>/{total} requests left today
            </span>
          </div>
        </TooltipTrigger>
        <TooltipContent className="bg-card border-border">
          <p>Daily limit resets at midnight. Powered by Gemini AI.</p>
        </TooltipContent>
      </Tooltip>
      <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-500"
          style={{ width: `${100 - percentage}%` }}
        />
      </div>
    </div>
  );
}
