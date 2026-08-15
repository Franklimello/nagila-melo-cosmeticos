import { TriangleAlertIcon, WifiOffIcon, LockIcon } from "lucide-react";

import { Text, Heading } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

type ErrorStateKind = "error" | "offline" | "forbidden";

const iconByKind = {
  error: TriangleAlertIcon,
  offline: WifiOffIcon,
  forbidden: LockIcon,
} as const;

interface ErrorStateProps extends React.ComponentProps<"div"> {
  kind?: ErrorStateKind;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

// Recoverable-error state (docs/UI-DESIGN-SYSTEM.md §9): failed request, no
// connection, or missing permission. Always pair with a way forward (`action`) —
// e.g. a "Tentar novamente" button — never leave the user without a next step.
function ErrorState({
  kind = "error",
  title,
  description,
  action,
  className,
  ...props
}: ErrorStateProps) {
  const Icon = iconByKind[kind];

  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center gap-3 rounded-card border border-border bg-card px-6 py-12 text-center",
        className,
      )}
      {...props}
    >
      <Icon className="size-10 text-destructive" aria-hidden="true" />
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

export { ErrorState };
