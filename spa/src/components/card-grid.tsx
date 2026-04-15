import { ComponentProps, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

interface Props extends ComponentProps<"div"> {
  children: ReactNode;
}

export function CardGrid({ children, className, ...rest }: Props) {
  return (
    <div
      className={twMerge("grid grid-cols-6 gap-2 border rounded-md p-4 shadow-sm", className)}
      {...rest}
    >
      {children}
    </div>
  );
}
