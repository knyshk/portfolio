import React from "react";
import { cn } from "@/lib/utils";

const Container = ({ children, className, id }: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) => {
  return (
    <div id={id} className={cn("relative mx-auto h-full w-full max-w-4xl bg-neutral-50 px-4 dark:bg-neutral-950 sm:px-6 md:px-10", className)}>
      {children}
    </div>
  );
};

export default Container;
