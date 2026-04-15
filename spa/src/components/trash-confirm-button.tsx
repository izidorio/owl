import { ReactNode, useEffect, useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import { twMerge } from "tailwind-merge";
import { Loader2 } from "lucide-react";

interface Props extends React.InputHTMLAttributes<HTMLDivElement> {
  disable?: boolean;
  children?: ReactNode;
  onAction: () => void;
}

export function TrashConfirmButton({
  onAction,
  children,
  className,
  ...rest
}: Props) {
  const [hidden, setHidden] = useState(true);
  const [isLoading, setLoading] = useState(false);
  const refBtn = useRef<HTMLSpanElement>(null);

  function handleConfirm() {
    setHidden(false);
  }

  function handleClick() {
    setLoading(true);

    onAction();
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setHidden(true);
      setLoading(false);
    }, 1000 * 5);
    return () => clearTimeout(timer);
  }, [hidden]);

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        refBtn.current?.click();
      }}
      className={twMerge(
        "flex cursor-pointer items-center gap-2 text-sm text-zinc-900",
        className,
      )}
      {...rest}
    >
      {!hidden && (
        <div>
          {!isLoading && (
            <span ref={refBtn} onClick={handleClick}>
              <Trash2 className="h-4 w-4 text-red-500" />
            </span>
          )}
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        </div>
      )}

      {hidden && (
        <span ref={refBtn} onClick={handleConfirm}>
          <Trash2 className="h-4 w-4 text-zinc-500 hover:text-zinc-700" />
        </span>
      )}

      {children}
    </div>
  );
}
