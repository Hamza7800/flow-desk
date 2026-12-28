import { Button, Card } from "@heroui/react";
import { type LucideIcon, Inbox } from "lucide-react";
import { cn } from "@/lib/utils";

type EmptyStateProps = {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
};

export const EmptyState = ({
  icon: Icon = Inbox,
  title,
  description,
  action,
  className,
}: EmptyStateProps) => {
  return (
    <Card
      variant="transparent"
      className={cn(
        "flex flex-1 flex-col items-center justify-center p-8 text-center duration-200",
        className,
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] border border-[#242424] bg-[#121212] text-[#8f8f8f]">
        <Icon size={22} strokeWidth={1.5} />
      </div>

      <h3 className="text-base font-semibold tracking-[-0.02em] text-[#fafafa]">
        {title}
      </h3>

      {description && (
        <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-[#8f8f8f]">
          {description}
        </p>
      )}

      {action && (
        <Button
          className="mt-4"
          size="sm"
          variant="outline"
          onPress={action.onClick}
        >
          {action.label}
        </Button>
      )}
    </Card>
  );
};
