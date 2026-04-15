import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import * as Tabs from "@radix-ui/react-tabs";

interface Props extends Tabs.TabsContentProps {
  value: string;
  children: ReactNode;
}

export function Content({ value, children, className, ...rest }: Props) {
  return (
    <Tabs.Content value={value} className={twMerge("p-4", className)} {...rest}>
      {children}
    </Tabs.Content>
  );
}
