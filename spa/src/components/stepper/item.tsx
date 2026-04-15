import { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { IconType } from "react-icons";

interface Props extends ComponentProps<"li"> {
  title: string;
  subtitle: string;
  checked: boolean;
  icon: IconType;
}

export function Item({
  icon: Icon,
  title,
  subtitle,
  checked,
  className,
  ...rest
}: Props) {
  return (
    <li
      className={twMerge(
        "mb-10 ml-6 cursor-pointer last-of-type:mb-0",
        className,
      )}
      {...rest}
    >
      <span
        data-checked={checked}
        className="absolute -left-4 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-300 text-white ring-4 ring-white data-[checked='true']:bg-zinc-700"
      >
        <Icon size={18} />
      </span>
      <h3
        data-checked={checked}
        className="font-medium leading-tight data-[checked='true']:text-zinc-900"
      >
        {title}
      </h3>
      <p className="text-xs">{subtitle}</p>
    </li>
  );
}
