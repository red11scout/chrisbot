import { Sparkles } from "lucide-react";
import { Badge } from "../ui/badge";

interface SmartDefaultProps {
  reason: string;
  onAccept: () => void;
  accepted: boolean;
}

export default function SmartDefault({ reason, onAccept, accepted }: SmartDefaultProps) {
  if (accepted) return null;

  return (
    <div className="flex items-start gap-2 mt-2 p-2.5 rounded-lg bg-primary/5 border border-primary/10">
      <Sparkles className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <Badge variant="secondary" className="text-[10px] px-1.5 py-0 bg-primary/10 text-primary border-0">
            Suggested
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">{reason}</p>
      </div>
      <button
        onClick={onAccept}
        className="text-xs text-primary hover:text-primary/80 font-medium whitespace-nowrap px-2 py-1 rounded hover:bg-primary/10 transition-colors"
      >
        Accept
      </button>
    </div>
  );
}
