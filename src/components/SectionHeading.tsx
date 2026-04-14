// File: src/components/SectionHeading.tsx

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionHeadingProps {
  tag?: string;
  title: string | ReactNode;
  description?: string | ReactNode;
  align?: "left" | "center" | "right";
  className?: string;
  tagClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  withLine?: boolean;
  linePosition?: "left" | "center" | "right";
  animation?: boolean;
  delay?: number;
}

const SectionHeading = ({
  tag,
  title,
  description,
  align = "center",
  className,
  tagClassName,
  titleClassName,
  descriptionClassName,
  withLine = false,
  linePosition = "center",
  animation = true,
  delay = 0,
}: SectionHeadingProps) => {
  const alignmentClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const linePositionClasses = {
    left: "ml-0 mr-auto",
    center: "mx-auto",
    right: "ml-auto mr-0",
  };

  const content = (
    <>
      {tag && (
        <span
          className={cn(
            "font-mono text-primary text-sm mb-2 block",
            tagClassName,
          )}
        >
          // {tag}
        </span>
      )}

      {withLine && linePosition === "left" && (
        <div
          className={cn(
            "w-16 h-1 bg-primary rounded-full mb-4",
            linePositionClasses[linePosition],
          )}
        />
      )}

      <h2
        className={cn(
          "text-3xl md:text-4xl font-bold text-foreground mb-3",
          withLine && linePosition === "center" && "relative pb-4",
          titleClassName,
        )}
      >
        {title}
        {withLine && linePosition === "center" && (
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-primary rounded-full" />
        )}
      </h2>

      {withLine && linePosition === "right" && (
        <div
          className={cn(
            "w-16 h-1 bg-primary rounded-full mb-4",
            linePositionClasses[linePosition],
          )}
        />
      )}

      {description && (
        <p
          className={cn(
            "text-muted-foreground max-w-2xl",
            align === "center" && "mx-auto",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      )}
    </>
  );

  if (!animation) {
    return (
      <div className={cn(alignmentClasses[align], "mb-12", className)}>
        {content}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={cn(alignmentClasses[align], "mb-12", className)}
    >
      {content}
    </motion.div>
  );
};

// Preset variants for common use cases
export const SectionHeadingWithLine = (
  props: Omit<SectionHeadingProps, "withLine">,
) => <SectionHeading {...props} withLine />;

export const SectionHeadingLeft = (
  props: Omit<SectionHeadingProps, "align">,
) => <SectionHeading {...props} align="left" />;

export const SectionHeadingNoAnimation = (
  props: Omit<SectionHeadingProps, "animation">,
) => <SectionHeading {...props} animation={false} />;

export default SectionHeading;
