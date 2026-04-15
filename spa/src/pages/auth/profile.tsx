import * as Layout from "@/components/layout";
import { useAuth } from "@/states";
import { ProfileIcon } from "@/styles";

import { Button } from "@/components/button";
import { Input, InputMask } from "@/components/form";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useHttp } from "@/hooks";
import { toast } from "@/utils";

const formSchema = z.object({
  first_name: z.string().min(1, { message: "nome é obrigatório" }).trim(),
  last_name: z.string().min(1, { message: "sobrenome é obrigatório" }).trim(),
  phone: z
    .any()
    .refine(
      (phone) => {
        if (!phone) return false;
        return phone.replace(/\D/g, "").length == 11;
      },
      { message: "informe um telefone válido" },
    )
    .transform((phone) => phone.replace(/\D/g, "")),
});

type FormSchema = z.infer<typeof formSchema>;

export function Profile() {
  const { httpGet, httpPost, isLoading } = useHttp();
  const [setUser] = useAuth((s) => [s.setUser]);

  const methods = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    httpGet("me").then(({ status, data }) => {
      if (status === 200) {
        methods.reset(data);
      }
    });
  }, [httpGet, methods]);

  async function onSubmit(payload: FormSchema) {
    const { status, data } = await httpPost("profile", payload);
    if (status === 200) {
      toast.success("Dados atualizados com sucesso");
      setUser(data);
    }
  }

  return (
    <Layout.Root>
      <Layout.Breadcrumb icon={ProfileIcon} links="Meus dados" />

      <Layout.Content isLoading={isLoading}>
        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit(onSubmit)}
            className="grid h-fit w-full max-w-2xl grid-cols-6 gap-4"
          >
            <Input label="Nome" name="first_name" className="col-span-full md:col-span-2" />
            <Input label="Sobrenome" name="last_name" className="col-span-full md:col-span-4" />
            <Input label="Email" name="email" readOnly className="col-span-full md:col-span-4" />
            <InputMask
              label="Celular"
              name="phone"
              mask="(00) 00000-0000"
              className="col-span-full md:col-span-2"
            />

            <div className="col-span-full flex justify-end">
              <Button type="submit" isLoading={methods.formState.isSubmitting} className="px-6">
                Salvar
              </Button>
            </div>
          </form>
        </FormProvider>
      </Layout.Content>
    </Layout.Root>
  );
}
