import type { LucideIcon } from "lucide-react";
import { InboxIcon } from "lucide-react";

import { Text, Heading } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

interface EmptyStateProps extends React.ComponentProps<"div"> {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

// Generic "no data" state (docs/UI-DESIGN-SYSTEM.md §9) — empty lists, empty
// search results, empty cart, etc. Pass an `action` (e.g. a Button) when there's
// a clear next step for the user.
function EmptyState({
  icon: Icon = InboxIcon,
  title,
  description,
  action,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 rounded-card border border-dashed border-border bg-card px-6 py-12 text-center",
        className,
      )}
      {...props}
    >
      <Icon className="size-10 text-muted-foreground" aria-hidden="true" />
      <Heading as="h3" size="h4">
        {title}
      </Heading>
      {description && (
        <Text size="body-sm" muted className="max-w-sm">
          {description}
        </Text>
      )}
      {action}
    </div>
  );
}

export { EmptyState };
