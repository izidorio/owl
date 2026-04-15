import { Input } from "@/components/form";
import * as InputCheckbox from "@/components/form/input-checkbox";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/button";
import { Link, useNavigate } from "react-router-dom";
import { SignInIcon } from "@/styles";
import { useAuthentication } from "@/hooks";
import { useState } from "react";
import * as Layout from "./components/layout";

const FormSchema = z.object({
  user: z.string().email({ message: "e-mail é obrigatório" }),
  password: z.string().min(1, { message: "senha é obrigatório" }).trim(),
  remember: z.boolean().default(false).optional(),
});

type FormSchema = z.infer<typeof FormSchema>;

const defaultValues = {
  user: import.meta.env.DEV
    ? "izidoriojr@gmail.com"
    : localStorage.getItem("remember") || "",
  password: import.meta.env.DEV ? import.meta.env.VITE_PASSWORD_DEV_USER : "",
  remember: localStorage.getItem("remember") ? true : false,
};

export default function SingIn() {
  const [isLoading, setIsLoading] = useState(false);
  const { signIn } = useAuthentication();
  const nav = useNavigate();

  const methods = useForm<FormSchema>({
    resolver: zodResolver(FormSchema),
    defaultValues,
  });

  async function onSubmit(payload: FormSchema) {
    setIsLoading(true);

    if (payload.remember) {
      localStorage.setItem("remember", payload.user);
    } else {
      localStorage.setItem("remember", "");
    }

    const isLogin = await signIn({
      user: payload.user,
      password: payload.password,
    });

    if (isLogin) {
      nav("/");
    }
    methods.setValue("password", "");
    setIsLoading(false);
  }

  return (
    <Layout.Root>
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            Entrar no sistema
          </h1>
        </div>
        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit(onSubmit)}
            className="flex flex-col gap-2"
          >
            <Input label="E-mail" name="user" />
            <Input label="Senha" name="password" type="password" />
            <div className="flex items-center justify-between">
              <InputCheckbox.Control name="remember" label="Lembrar" />
              <Link
                to="/auth/forgot-password"
                className="text-sm text-primary hover:underline"
              >
                esqueci a senha
              </Link>
            </div>
            <Button type="submit" className="mt-2 gap-2" isLoading={isLoading}>
              <SignInIcon /> Acessar o sistema
            </Button>
          </form>
        </FormProvider>
        <p className="px-8 text-center text-sm text-muted-foreground">
          Ao clicar em continuar, você concorda com nossos{" "}
          <a
            href="/terms"
            className="underline underline-offset-4 hover:text-primary"
          >
            Termos de Serviços
          </a>
          {" e "}
          <a
            href="/privacy"
            className="underline underline-offset-4 hover:text-primary"
          >
            Política de Privacidade
          </a>
          .
        </p>
      </div>
    </Layout.Root>
  );
}
