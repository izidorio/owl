import { ComponentProps, ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import { Loader2 } from "lucide-react";

interface ButtonProps extends ComponentProps<"button"> {
  children: ReactNode;
  isLoading?: boolean;
}
export function Button({
  children,
  isLoading = false,
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      data-loading={isLoading}
      disabled={isLoading}
      className={twMerge(
        "inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...rest}
    >
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      <span
        className={twMerge(
          "flex items-center gap-2",
          isLoading ? "loading-svg-none" : "",
        )}
      >
        {children}
      </span>
    </button>
  );
}
