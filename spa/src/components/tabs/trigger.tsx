import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import * as Tabs from "@radix-ui/react-tabs";

interface Props extends Tabs.TabsTriggerProps {
  value: string;
  children: ReactNode;
  disabled?: boolean;
}

export function Trigger({ value, children, className, disabled = false, ...rest }: Props) {
  return (
    <Tabs.Trigger
      value={value}
      className={twMerge(
        "text-md group relative flex px-6 pb-4 font-semibold text-zinc-500 hover:text-zinc-900 disabled:cursor-not-allowed disabled:hover:text-zinc-500 data-[state=active]:text-zinc-900",
        className,
      )}
      disabled={disabled}
      {...rest}
    >
      <span className="flex items-center gap-2 whitespace-nowrap">{children}</span>
      <div className="absolute -bottom-px left-0 right-0 hidden h-0.5 bg-zinc-900 group-data-[state=active]:block" />
    </Tabs.Trigger>
  );
}
