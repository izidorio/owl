import { ComponentProps, ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import logo from "@/assets/owl-logo-lg.jpg";

interface Props extends ComponentProps<"div"> {
  children: ReactNode;
}

export function Root({ children, className, ...rest }: Props) {
  return (
    <div className={twMerge("", className)} {...rest}>
      <div className="flex justify-center md:hidden">
        <img src={logo} alt="logo" className="my-6 w-20" />
      </div>
      <div className="container relative h-screen flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
        <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
          <div className="absolute inset-0 bg-black" />

          <div className="relative mt-6 flex justify-center">
            <img src={logo} alt="logo" className="w-60" />
          </div>
          <div className="relative z-20 mt-auto">
            <blockquote className="space-y-2">
              <p className="text-lg">
                &ldquo;Empresa de Rastreamento, Monitoramento e Gerenciamento de
                Risco.&rdquo;
              </p>
              <footer className="text-sm">https://owltrack.com.br/</footer>
            </blockquote>
          </div>
        </div>
        <div className="lg:p-8">{children}</div>
      </div>
    </div>
  );
}
