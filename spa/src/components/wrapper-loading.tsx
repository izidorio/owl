import { ComponentProps, ReactNode, useId } from "react";
import { twMerge } from "tailwind-merge";
import { CardGrid } from "./card-grid";

interface Props extends ComponentProps<"div"> {
  children: ReactNode;
  quantity: number;
  isLoading: boolean;
}

export function WrapperLoading({ children, isLoading, quantity, className, ...rest }: Props) {
  const id = useId();
  return (
    isLoading &&
    Array.from({ length: quantity }, (_, index) => index).map((_, index) => (
      <CardGrid key={`sk${id}-${index}`} className={twMerge("", className)} {...rest}>
        {children}
      </CardGrid>
    ))
  );
}
