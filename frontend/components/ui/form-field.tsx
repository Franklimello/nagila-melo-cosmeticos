import * as React from "react";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface FormFieldProps extends React.ComponentProps<"div"> {
  label: string;
  htmlFor: string;
  helpText?: string;
  error?: string;
  required?: boolean;
}

// Label above the field, help text below, and an explicit (non-color-only) error
// message — never relies on placeholder-as-label. See docs/UI-DESIGN-SYSTEM.md §7.4.
function FormField({
  label,
  htmlFor,
  helpText,
  error,
  required,
  className,
  children,
  ...props
}: FormFieldProps) {
  const helpId = helpText ? `${htmlFor}-help` : undefined;
  const errorId = error ? `${htmlFor}-error` : undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)} {...props}>
      <Label htmlFor={htmlFor}>
        {label}
        {required && (
          <span className="text-destructive" aria-hidden="true">
            *
          </span>
        )}
      </Label>
      {children}
      {error ? (
        <p id={errorId} role="alert" className="text-body-sm text-destructive">
          {error}
        </p>
      ) : helpText ? (
        <p id={helpId} className="text-body-sm text-muted-foreground">
          {helpText}
        </p>
      ) : null}
    </div>
  );
}

export { FormField };
