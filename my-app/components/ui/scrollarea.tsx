import { forwardRef, ReactNode } from "react";

export const ScrollArea = forwardRef<HTMLDivElement, { className?: string; children: ReactNode }>(
    ({ className, children }, ref) => {
      return (
        <div
          ref={ref}
          className={`relative overflow-auto ${className}`}
          style={{ maxHeight: "400px" }}
        >
          <div>{children}</div>
        </div>
      );
    }
  );
  
  ScrollArea.displayName = "ScrollArea";