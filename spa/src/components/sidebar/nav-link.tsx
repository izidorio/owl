import { Link, LinkProps, useMatch, useResolvedPath } from "react-router-dom";
import { IconType } from "react-icons";
import { cn } from "@/lib/utils";
import { useAuth } from "@/states";
import { intersection } from "lodash";

interface NavLinkProps extends LinkProps {
  name: string;
  icon?: IconType;
  can?: Array<string>;
}

export function NavLink({ can, name, icon: Icon, ...rest }: NavLinkProps) {
  const resolved = useResolvedPath(rest.to);
  const match = useMatch({ path: resolved.pathname, end: true });
  const [user] = useAuth((s) => [s.user]);

  if (can && can?.length > 0) {
    can.push("admin");
  }

  if (!can || intersection(can, user?.acl).length > 0) {
    return (
      <Link
        {...rest}
        data-active={!!match}
        data-icon={!!Icon}
        className={cn(
          "flex items-center gap-2 py-1.5 px-2.5 rounded-md",
          "hover:bg-zinc-100 hover:text-zinc-900",
          "transition-colors duration-200 ease-in-out",
          "text-base data-[icon=true]:ml-2 data-[active=true]:bg-zinc-100 data-[active=true]:text-zinc-900",
        )}
      >
        {Icon && <Icon />}
        {name}
      </Link>
    );
  }
  return null;
}
