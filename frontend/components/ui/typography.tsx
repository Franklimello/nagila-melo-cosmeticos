import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Mobile-first sizes with a step-up at md (768px) to the desktop value, per the
// two-column scale in docs/UI-DESIGN-SYSTEM.md §4.3. `font-heading` carries the
// editorial serif (Cormorant Garamond) on every heading, not just marketing
// displays — see docs/UI-DESIGN-SYSTEM.md §4.1.
const headingVariants = cva("font-heading text-balance text-foreground", {
  variants: {
    size: {
      display: "text-display font-bold md:text-[48px] md:leading-[1.1]",
      h1: "text-h1 font-bold md:text-[36px] md:leading-[1.2]",
      h2: "text-h2 font-bold md:text-[30px] md:leading-[1.25]",
      h3: "text-h3 font-semibold md:text-[24px] md:leading-[1.3]",
      h4: "text-h4 font-semibold md:text-[20px] md:leading-[1.4]",
    },
  },
  defaultVariants: {
    size: "h2",
  },
});

type HeadingElement = "h1" | "h2" | "h3" | "h4";

interface HeadingProps
  extends React.ComponentProps<"h1">,
    VariantProps<typeof headingVariants> {
  as?: HeadingElement;
}

// Semantic tag (`as`) and visual size (`size`) are independent — e.g. an <h1> that
// should look like an H2 in a given context. Defaults to matching `as` when size is unset.
function Heading({ as, size, className, ...props }: HeadingProps) {
  const Tag = as ?? "h2";

  return <Tag className={cn(headingVariants({ size: size ?? as }), className)} {...props} />;
}

const textVariants = cva("text-foreground", {
  variants: {
    size: {
      "body-lg": "text-body-lg md:text-[18px] md:leading-[1.6]",
      body: "text-body",
      "body-sm": "text-body-sm",
      caption: "text-caption font-medium",
    },
    muted: {
      true: "text-muted-foreground",
      false: "",
    },
  },
  defaultVariants: {
    size: "body",
    muted: false,
  },
});

interface TextProps
  extends React.ComponentProps<"p">,
    VariantProps<typeof textVariants> {
  as?: "p" | "span" | "div";
}

function Text({ as, size, muted, className, ...props }: TextProps) {
  const Tag = as ?? "p";

  return <Tag className={cn(textVariants({ size, muted }), className)} {...props} />;
}

export { Heading, Text, headingVariants, textVariants };
