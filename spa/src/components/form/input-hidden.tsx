import { ComponentProps, useId } from "react";
import { useFormContext } from "react-hook-form";

interface InputProps extends ComponentProps<"input"> {
  name: string;
}

export function InputHidden({ name, ...rest }: InputProps) {
  const id = useId();
  const { register } = useFormContext();

  return <input id={`${id}-${name}`} type="hidden" {...register(name)} {...rest} />;
}
