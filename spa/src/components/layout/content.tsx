import { useLayoutState } from "@/states";
import { ComponentProps, ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import { BarLoader } from "react-spinners";

interface Props extends ComponentProps<"div"> {
  children: ReactNode;
  isLoading?: boolean;
}
export function Content({ children, isLoading = false, className, ...rest }: Props) {
  const [hasControlArea] = useLayoutState((s) => [s.hasControlArea]);

  return (
    <div
      data-control={hasControlArea}
      className={twMerge(
        "max-w-[100vw], scrollbar-none md:scrollbar-thin scrollbar-thumb-zinc-400 dark:scrollbar-track-zinc-900 relative flex max-h-[calc(100vh-4rem)] overflow-y-auto p-4  data-[control=true]:max-h-[calc(100vh-8rem)] dark:bg-zinc-900 md:max-w-content",
        className,
      )}
      {...rest}
    >
      {isLoading && (
        <div className="absolute left-0 right-0 top-0 z-50 flex h-full flex-col">
          <BarLoader width={1200} speedMultiplier={0.5} color="#000" />
          <div className="h-full w-full overflow-hidden bg-white opacity-50" />
        </div>
      )}

      {children}
    </div>
  );
}
