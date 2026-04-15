import {
  ComponentProps,
  Dispatch,
  ReactNode,
  SetStateAction,
  createContext,
  useContext,
  useId,
  useState,
} from "react";
import { twMerge } from "tailwind-merge";

interface RootProps extends ComponentProps<"div"> {
  children: ReactNode;
}

type InputFileContextType = {
  id: string;
  files: File[];
  onFileSelected: (files: File[]) => void;
  errors?: string;
  setErrors: Dispatch<SetStateAction<string | undefined>>;
};
const InputFileContext = createContext({} as InputFileContextType);

export function Root({ children, className, ...rest }: RootProps) {
  const id = useId();
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<string | undefined>(undefined);

  return (
    <InputFileContext.Provider
      value={{
        id,
        files,
        onFileSelected: setFiles,
        errors,
        setErrors,
      }}
    >
      <div className={twMerge("w-full", className)}>
        <div
          data-error={errors && files.length == 0 ? true : false}
          className="group col-span-full flex w-full rounded-md border py-4 hover:bg-zinc-50 data-[error=true]:border-red-500"
          {...rest}
        >
          {children}
        </div>
        {errors && files.length == 0 && <p className="text-xs italic text-red-500">{errors}</p>}
      </div>
    </InputFileContext.Provider>
  );
}

export const useInputFile = () => useContext(InputFileContext);
