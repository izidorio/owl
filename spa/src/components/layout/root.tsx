import { ComponentProps, ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import { useLayoutState } from "@/states";
import { Profile } from "@/components/header/profile";
import { Separator } from "@/components/ui/separator";
import { BellIcon, MenuIcon } from "@/styles";

interface Props extends ComponentProps<"div"> {
  children: ReactNode;
}
export function Root({ children, className, ...rest }: Props) {
  const [toggleShowMobileMenu] = useLayoutState((s) => [s.toggleShowMobileMenu]);
  return (
    <div
      data-control="true"
      className={twMerge("group relative flex max-h-screen min-h-screen flex-col", className)}
      {...rest}
    >
      <div className="absolute right-3 top-3.5 flex items-center space-x-2 md:top-2.5">
        <BellIcon className="h-6 w-6 text-zinc-500" /> <Separator orientation="vertical" />{" "}
        <Profile />
      </div>

      <div className="absolute left-4 top-4 md:hidden" onClick={toggleShowMobileMenu}>
        <MenuIcon className="h-8 w-8 text-zinc-500" />
      </div>

      {children}
    </div>
  );
}
