import { ComponentProps } from "react";
import { useFormContext } from "react-hook-form";
import { twMerge } from "tailwind-merge";

interface InputProps extends ComponentProps<"textarea"> {
  name: string;
  label: string;
  readOnly?: boolean;
}

export function InputArea({ name, label, readOnly = false, className, rows, ...rest }: InputProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className={twMerge("col-span-full w-full", className)}>
      <label className="mb-1 block text-sm font-medium text-gray-700" htmlFor={label}>
        {label}
      </label>
      <textarea
        id={label}
        readOnly={readOnly}
        {...register(name)}
        rows={rows}
        {...rest}
        data-error={!!errors[name]?.message}
        className="focus:shadow-outline w-full appearance-none rounded border px-3 py-2 leading-tight text-gray-700 read-only:bg-zinc-100 focus:outline-none data-[error=true]:border-red-500"
      ></textarea>
      {!!errors[name]?.message && (
        <p className="text-xs italic text-red-500">{errors[name]?.message?.toString()}</p>
      )}
    </div>
  );
}
