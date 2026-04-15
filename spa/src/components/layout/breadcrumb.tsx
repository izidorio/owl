import { IconType } from "react-icons";
import { Link } from "react-router-dom";

interface BreadcrumbProps {
  icon?: IconType;
  links: { name: string; href?: string }[] | string;
}

export function Breadcrumb({ icon: Icon, links }: BreadcrumbProps) {
  const isString = typeof links === "string";
  return (
    <div className="flex h-16 items-center gap-2 border-b pl-16 text-zinc-500 md:pl-4">
      {Icon && <Icon className="h-6 w-6" />}
      <span className="flex text-lg font-medium">
        {links && isString && <span className="hidden md:flex">{links}</span>}
        {!isString &&
          links?.map((link, index) => {
            if (link.href) {
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className="breadcrumb hidden data-[last=true]:text-zinc-700 md:flex"
                  data-last={links.length === index + 1}
                >
                  {link.name}
                </Link>
              );
            }
            return (
              <span key={link.name} className="hidden text-zinc-700 md:flex">
                {link.name}
              </span>
            );
          })}
      </span>
    </div>
  );
}
