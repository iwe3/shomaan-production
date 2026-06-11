import { cn } from "@/src/lib/utils";
import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20", className)}>
      {children}
    </div>
  );
}
