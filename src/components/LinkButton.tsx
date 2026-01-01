import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LinkButtonProps {
  name: string;
  url: string;
  icon: LucideIcon;
  color: string;
}

export function LinkButton({ name, url, icon: Icon, color }: LinkButtonProps) {
  return (
    <Button
      variant="outline"
      className={cn(
        "w-full justify-start gap-3 h-12 text-base font-medium transition-all duration-300",
        "border-2 hover:border-transparent hover:scale-[1.02] hover:shadow-md",
        color
      )}
      asChild
    >
      <a href={url} target="_blank" rel="noopener noreferrer">
        <Icon className="w-5 h-5" />
        {name}
      </a>
    </Button>
  );
}
