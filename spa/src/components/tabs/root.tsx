import { ReactNode } from "react";
import * as Tabs from "@radix-ui/react-tabs";

interface Props extends Tabs.TabsProps {
  children: ReactNode;
  defaultValue: string;
  className?: string;
}

export function Root({ children, className, defaultValue, ...rest }: Props) {
  return (
    <Tabs.Root defaultValue={defaultValue} className={className} {...rest}>
      {children}
    </Tabs.Root>
  );
}
