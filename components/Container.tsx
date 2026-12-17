import { cn } from "@/lib/utils";
import React from "react";

const Container = ({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) => {
  return (
    <div className={cn("mx-auto max-w-345", className)} style={style}>
      {children}
    </div>
  );
};

export function SectionJoin({ className }: { className?: string }) {
  return (
    <div className={cn("w-full border-t border-slate-200/80", className)}>
      <Container className="relative">
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -top-[4.5px] -left-[3.5px] w-2 h-2 bg-slate-900  z-20"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -top-[4.5px] -right-[3.5px] w-2 h-2 bg-slate-900    z-20"
        />
      </Container>
    </div>
  );
}

export default Container;
