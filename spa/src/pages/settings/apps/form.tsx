import { Button } from "@/components/ui/button";
import { Button as ButtonLoading } from "@/components/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Plus, X } from "lucide-react";

import { InputMask, Select } from "@/components/form";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useApp } from "./state";

import { useHttp } from "@/hooks";
import { useEffect, useState } from "react";
import { queryClient } from "@/providers";
import { App } from "@/types";
import { toast } from "@/utils";

const option = z.object({
  label: z.string(),
  value: z.string(),
});
type Option = z.infer<typeof option>;

const FormSchema = z.object({
  cod_integration: z
    .string()
    .min(1, { message: "placa é obrigatória" })
    .trim()
    .transform((val) => val.toUpperCase()),

  organization_id: z.object(
    { label: z.string(), value: z.string() },
    {
      required_error: "selecione uma opção",
      invalid_type_error: "selecione uma opção",
    },
  ),
});

type FormSchema = z.infer<typeof FormSchema>;

export function Form() {
  const { httpPost, httpPut, httpGet } = useHttp();
  const [organizations, setOrganizations] = useState([] as Option[]);

  const [showModalForm, setShowModalForm, app, setApp] = useApp((s) => [
    s.showModalForm,
    s.setShowModalForm,
    s.app,
    s.setApp,
  ]);

  const methods = useForm<FormSchema>({
    resolver: zodResolver(FormSchema),
  });

  useEffect(() => {
    methods.reset({
      ...app,
      organization_id: {
        value: app?.organization?.id,
        label: app?.organization?.name,
      },
    });

    httpGet("/organizations").then(({ data }) => {
      setOrganizations(
        data.map((organization: any) => ({
          value: organization.id,
          label: organization.name,
        })),
      );
    });
  }, [httpGet, methods, app]);

  async function onSubmit(payload: FormSchema) {
    const data = {
      id: app.id,
      ...payload,
      organization_id: payload.organization_id.value,
    };

    if (data.id) {
      const { status } = await httpPut(`apps/${data.id}`, data);
      if (status == 200) {
        await queryClient.refetchQueries({ queryKey: ["apps"] });
        toast.success("App salvo com sucesso!");
        setShowModalForm(false);
        return;
      }
    }

    const { status, data: _data } = await httpPost("/apps", data);
    if (status == 200) {
      await queryClient.refetchQueries({ queryKey: ["apps"] });
      toast.success("App criado com sucesso!");
      setShowModalForm(false);
      return;
    }
    toast.error(_data?.message);
  }

  return (
    <Dialog modal open={showModalForm}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          onClick={() => {
            setApp({ id: undefined } as App);
            setShowModalForm(true);
          }}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent
        className="sm:max-w-[425px]"
        onCloseAutoFocus={() => setShowModalForm(false)}
      >
        <div
          onClick={() => setShowModalForm(false)}
          className="absolute right-4 top-4 cursor-pointer rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </div>

        <DialogHeader>
          <DialogTitle>App</DialogTitle>
        </DialogHeader>
        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit(onSubmit)}
            className="flex flex-col gap-2"
          >
            <div className="grid grid-cols-2 gap-2">
              <InputMask
                label="Código integração"
                name="cod_integration"
                mask="aaa-9*99"
              />
              <div />
            </div>
            <Select
              label="Organização"
              name="organization_id"
              options={organizations}
            />

            <DialogFooter>
              <ButtonLoading
                type="submit"
                isLoading={methods.formState.isSubmitting}
              >
                Salvar
              </ButtonLoading>
            </DialogFooter>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
