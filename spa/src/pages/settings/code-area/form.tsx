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

import { Input, Select } from "@/components/form";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCodeArea } from "./state";

import { useHttp } from "@/hooks";
import { useEffect, useState } from "react";
import { queryClient } from "@/providers";
import { CodeArea } from "@/types";
import { toast } from "@/utils";

const option = z.object({
  label: z.string(),
  value: z.string(),
});
type Option = z.infer<typeof option>;

const FormSchema = z.object({
  name: z.string().min(1, { message: "Nome é obrigatório" }).trim(),
  TripInitialAreaIntegrationCode: z
    .string()
    .min(1, { message: "Código inicial da viagem é obrigatório" })
    .trim(),
  TripEndAreaIntegrationCode: z
    .string()
    .min(1, { message: "Código final da viagem é obrigatório" })
    .trim(),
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

  const [showModalForm, setShowModalForm, codeArea, setCodeArea] = useCodeArea(
    (s) => [s.showModalForm, s.setShowModalForm, s.codeArea, s.setCodeArea],
  );

  const methods = useForm<FormSchema>({
    resolver: zodResolver(FormSchema),
  });

  useEffect(() => {
    methods.reset({
      ...codeArea,
      TripInitialAreaIntegrationCode:
        codeArea.trip_initial_area_integration_code,
      TripEndAreaIntegrationCode: codeArea.trip_end_area_integration_code,
      organization_id: {
        value: codeArea?.organization?.id,
        label: codeArea?.organization?.name,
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
  }, [httpGet, methods, codeArea]);

  async function onSubmit(payload: FormSchema) {
    const data = {
      id: codeArea.id,
      ...payload,
      organization_id: payload.organization_id.value,
    };

    if (data.id) {
      const { status } = await httpPut(`code-areas/${data.id}`, data);
      if (status == 200) {
        await queryClient.refetchQueries({ queryKey: ["code-areas"] });
        toast.success("Área de partida e chegada salva com sucesso!");
        setShowModalForm(false);
        return;
      }
    }

    const { status, data: _data } = await httpPost("/code-areas", data);
    if (status == 200) {
      await queryClient.refetchQueries({ queryKey: ["code-areas"] });
      toast.success("Área de partida e chegada criada com sucesso!");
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
            setCodeArea({ id: undefined } as CodeArea);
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
          <DialogTitle>Área de Partida e Chegada</DialogTitle>
        </DialogHeader>
        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit(onSubmit)}
            className="flex flex-col gap-2"
          >
            <div className="grid grid-cols-12 gap-2">
              <Select
                label="Organização"
                name="organization_id"
                options={organizations}
              />
              <Input label="Nome da área de partida e chegada" name="name" />
              <Input
                label="Código inicial da viagem"
                name="TripInitialAreaIntegrationCode"
                className="col-span-6"
              />
              <Input
                label="Código final da viagem"
                name="TripEndAreaIntegrationCode"
                className="col-span-6"
              />
              <div />
            </div>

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
