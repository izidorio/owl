import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/button";
import { Input, InputHidden, Select, InputRadio } from "@/components/form";
import { FormProvider } from "react-hook-form";
import * as Layout from "@/components/layout";
import { UserIcon } from "@/styles";
import { useUser } from "./useUser";

export function FormUser() {
  const { id } = useParams<{ id: string }>();
  const { onLoading, onSubmit, roles, methods, isLoading, organization } =
    useUser();

  useEffect(() => {
    onLoading(id);
  }, [id, onLoading]);

  return (
    <Layout.Root>
      <Layout.Breadcrumb
        icon={UserIcon}
        links={[{ name: "Usuários", href: "/users" }, { name: "Usuário" }]}
      />

      <Layout.Content isLoading={isLoading}>
        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit(onSubmit)}
            className="grid h-fit w-full grid-cols-12 items-start gap-4 "
          >
            <InputHidden name="id" value={id} />
            <Input
              label="Nome"
              name="first_name"
              className="col-span-6 md:col-span-3"
            />
            <Input
              label="Sobrenome"
              name="last_name"
              className="col-span-6 md:col-span-9"
            />
            <InputRadio
              label="Status"
              name="status"
              options={[
                { value: "true", label: "Ativo" },
                { value: "false", label: "Bloqueado" },
              ]}
              className="col-span-6 md:col-span-3"
            />
            <Input
              label="E-mail"
              name="email"
              className="col-span-6 lg:col-span-5"
            />
            <Select
              label="Perfil"
              name="role_ids"
              options={roles}
              isMulti
              className="col-span-full lg:col-span-4"
            />
            <Select
              label="Organizações"
              name="organization_ids"
              options={organization}
              isMulti
              className="col-span-full"
            />
            <div className="col-span-full flex justify-end">
              <Button
                type="submit"
                className="px-8"
                isLoading={methods.formState.isSubmitting}
              >
                Salvar
              </Button>
            </div>
          </form>
        </FormProvider>
      </Layout.Content>
    </Layout.Root>
  );
}
