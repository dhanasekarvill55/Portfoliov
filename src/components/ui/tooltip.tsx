// File: src/components/ui/tooltip.tsx

import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn } from "@/lib/utils";

const TooltipProvider = TooltipPrimitive.Provider;
const Tooltip = TooltipPrimitive.Root;
const TooltipTrigger = TooltipPrimitive.Trigger;
const TooltipPortal = TooltipPrimitive.Portal;

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(
      "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md",
      "animate-in fade-in-0 zoom-in-95",
      "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
      "data-[side=bottom]:slide-in-from-top-2",
      "data-[side=left]:slide-in-from-right-2",
      "data-[side=right]:slide-in-from-left-2",
      "data-[side=top]:slide-in-from-bottom-2",
      className,
    )}
    {...props}
  />
));
TooltipContent.displayName = TooltipPrimitive.Content.displayName;

// Simple Tooltip component with provider included
interface SimpleTooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  delayDuration?: number;
  className?: string;
  asChild?: boolean;
}

const SimpleTooltip = ({
  content,
  children,
  side = "top",
  align = "center",
  delayDuration = 300,
  className,
  asChild = false,
}: SimpleTooltipProps) => {
  return (
    <TooltipProvider delayDuration={delayDuration}>
      <Tooltip>
        <TooltipTrigger asChild={asChild}>{children}</TooltipTrigger>
        <TooltipPortal>
          <TooltipContent side={side} align={align} className={className}>
            {content}
          </TooltipContent>
        </TooltipPortal>
      </Tooltip>
    </TooltipProvider>
  );
};

// Tooltip that only shows when text is truncated
interface TruncatedTooltipProps extends SimpleTooltipProps {
  children: React.ReactElement;
}

const TruncatedTooltip = ({
  children,
  content,
  ...props
}: TruncatedTooltipProps) => {
  const [isTruncated, setIsTruncated] = React.useState(false);
  const ref = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const element = ref.current;
    if (element) {
      setIsTruncated(element.scrollWidth > element.clientWidth);
    }
  }, [children]);

  const clonedChild = React.cloneElement(children, { ref });

  if (!isTruncated) {
    return children;
  }

  return (
    <SimpleTooltip content={content} {...props}>
      {clonedChild}
    </SimpleTooltip>
  );
};

// Hook for programmatic tooltip control
const useTooltip = () => {
  const [open, setOpen] = React.useState(false);

  return {
    open,
    setOpen,
    show: () => setOpen(true),
    hide: () => setOpen(false),
    toggle: () => setOpen((prev) => !prev),
    tooltipProps: {
      open,
      onOpenChange: setOpen,
    },
  };
};

export {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
  TooltipPortal,
  SimpleTooltip,
  TruncatedTooltip,
  useTooltip,
};
