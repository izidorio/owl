import { ComponentProps, ReactNode } from "react";

interface Props extends ComponentProps<"ol"> {
  children: ReactNode;
}

export function Root({ children }: Props) {
  return (
    <ol className="relative ml-4 border-l border-gray-200 text-gray-500 dark:border-gray-700 dark:text-gray-400">
      {children}
    </ol>
  );
}
