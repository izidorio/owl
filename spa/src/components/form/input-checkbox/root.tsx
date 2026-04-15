import { ComponentProps, ReactNode, createContext, useContext, useId, useState } from "react";
import { twMerge } from "tailwind-merge";

interface RootProps extends ComponentProps<"div"> {
  children: ReactNode;
}

type InputFileContextType = {
  id: string;
  errors?: string;
  setErrors: (value: string | undefined) => void;
};
const InputFileContext = createContext({} as InputFileContextType);

export function Root({ children, className, ...rest }: RootProps) {
  const id = useId();
  const [errors, setErrors] = useState<string | undefined>(undefined);

  return (
    <InputFileContext.Provider
      value={{
        id,
        errors,
        setErrors,
      }}
    >
      <div className={twMerge("w-full", className)}>
        <div
          data-error={!!errors}
          className="group col-span-full flex w-full rounded-md border py-4 hover:bg-zinc-50 data-[error=true]:border-red-500"
          {...rest}
        >
          {children}
        </div>
        {errors && <p className="text-xs italic text-red-500">{errors}</p>}
      </div>
    </InputFileContext.Provider>
  );
}

export const useInputCheckbox = () => useContext(InputFileContext);
