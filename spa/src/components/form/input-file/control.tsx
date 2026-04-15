import { ChangeEvent, ComponentProps, useEffect } from "react";
import { useInputFile } from "./root";
import { useFormContext } from "react-hook-form";

interface ControlProps extends ComponentProps<"input"> {
  name: string;
}

export function Control({ name, ...rest }: ControlProps) {
  const { id, onFileSelected, setErrors } = useInputFile();
  const {
    register,
    formState: { errors },
  } = useFormContext();

  useEffect(() => {
    setErrors(errors[name]?.message ? errors[name]?.message?.toString() : undefined);
  }, [errors, name, setErrors]);

  function handleSelected(e: ChangeEvent<HTMLInputElement>) {
    if (!e.target.files?.length) return;

    const files = Array.from(e.target.files);
    onFileSelected(files);
  }

  return (
    <input
      id={id}
      type="file"
      accept="text/plain"
      className="sr-only"
      {...register(name)}
      onChange={handleSelected}
      {...rest}
    />
  );
}
