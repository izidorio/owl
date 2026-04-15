import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import * as Tabs from "@radix-ui/react-tabs";
import * as ScrollArea from "@radix-ui/react-scroll-area";

interface Props extends Tabs.TabsListProps {
  children: ReactNode;
}

export function List({ children, className, ...rest }: Props) {
  return (
    <ScrollArea.Root className="w-full" type="scroll">
      <ScrollArea.Viewport className="w-full overflow-x-scroll">
        <Tabs.List
          className={twMerge(
            "mt-4 flex w-full items-center gap-4 border-b border-zinc-200",
            className,
          )}
          {...rest}
        >
          {children}
        </Tabs.List>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar
        orientation="horizontal"
        className="fle-col flex h-0.5 translate-y-1.5 touch-none select-none bg-zinc-100 "
      >
        <ScrollArea.Thumb className="relative flex-1 rounded-lg bg-zinc-300" />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}
