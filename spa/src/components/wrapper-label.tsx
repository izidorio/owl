import { ComponentProps, ReactNode, useEffect, useState } from "react";
import ReactDOMServer from "react-dom/server";
import ReactCopyToClipboard from "react-copy-to-clipboard";
import { twMerge } from "tailwind-merge";
import { Copy, CopyCheck } from "lucide-react";

interface Props extends ComponentProps<"div"> {
  label: string;
  children: ReactNode;
  copyToClipboard?: boolean;
  align?: "left" | "right";
}

export function WrapperLabel({
  label,
  children,
  className,
  align = "left",
  copyToClipboard,
  ...rest
}: Props) {
  const [show, setShow] = useState(false);
  const title = ReactDOMServer.renderToStaticMarkup(<>{children}</>);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShow(false);
    }, 1000 * 2);

    return () => {
      clearTimeout(timeout);
    };
  }, [show]);

  return (
    <div
      data-align={align}
      className={twMerge("flex flex-col text-gray-900 data-[align='right']:ml-auto", className)}
      {...rest}
    >
      <span className="block text-xs leading-3 text-gray-600">{label}</span>

      {copyToClipboard ? (
        <span className="flex items-center truncate">
          <p className="text-md">{children}</p>
          <ReactCopyToClipboard text={title} onCopy={() => setShow(true)}>
            <span title="copiar para área de transferência" onClick={(e) => e.stopPropagation()}>
              {show && (
                <CopyCheck strokeWidth={1} className="ml-1 h-4 w-4 shrink-0 text-green-600" />
              )}
              {!show && <Copy strokeWidth={1} className="ml-1 h-4 w-4 shrink-0 cursor-pointer" />}
            </span>
          </ReactCopyToClipboard>
        </span>
      ) : (
        <p className="text-md mt-0.5 truncate leading-4">{children}</p>
      )}
    </div>
  );
}

export { WrapperLabel as Wl };
