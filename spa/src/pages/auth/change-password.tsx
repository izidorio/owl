import * as Layout from "@/components/layout";
import { KeyIcon } from "@/styles";
import { Button } from "@/components/button";
import { Input } from "@/components/form";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useHttp } from "@/hooks";
import { toast } from "@/utils";

const strongPasswordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

const formSchema = z
  .object({
    password: z.string().min(1, { message: "senha atual é obrigatória" }),
    new_password: z
      .string()
      .regex(
        strongPasswordRegex,
        "Senha fraca! Combine letras maiúsculas, minúsculas, números e símbolos",
      )
      .min(8, { message: "senha é obrigatória, 8 carácteres mínimos" }),
    new_password_confirmation: z.string(),
  })
  .refine((data) => data.new_password === data.new_password_confirmation, {
    message: "as senhas não conferem",
    path: ["new_password_confirmation"],
  });

type FormSchema = z.infer<typeof formSchema>;

export function ChangePassword() {
  const { httpPost } = useHttp();
  const methods = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
  });

  async function onSubmit(payload: FormSchema) {
    const { status } = await httpPost("/users/change-password", payload);
    if (status === 200) {
      methods.reset();
      toast.success("Senha alterada com sucesso!");
      return;
    }
  }

  return (
    <Layout.Root>
      <Layout.Breadcrumb icon={KeyIcon} links="Alterar senha" />

      <Layout.Content className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit)} className="h-fit w-full">
            <Input label="Senha atual" name="password" type="password" />
            <Input label="Nova senha" name="new_password" type="password" />
            <Input label="Confirma nova senha" name="new_password_confirmation" type="password" />
            <div className="mt-4 flex justify-end">
              <Button type="submit" className="px-6" isLoading={methods.formState.isSubmitting}>
                Alterar senha
              </Button>
            </div>
          </form>
        </FormProvider>
        <div className="p-4 text-lg text-zinc-700">
          A senha deve conter no mínimo 8 caracteres, sendo pelo menos 1 letra maiúscula, 1 letra
          minúscula, 1 número e 1 símbolo.
        </div>
      </Layout.Content>
    </Layout.Root>
  );
}
