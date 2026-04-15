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

import { Input, InputArea } from "@/components/form";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSettingsPage } from "./state";

import { useHttp } from "@/hooks";
import { useEffect } from "react";
import { queryClient } from "@/providers";
import { Setting } from "@/types";
import { toast } from "@/utils";

const FormSchema = z.object({
  key: z
    .string()
    .min(1, { message: "chave é obrigatória" })
    .max(100, { message: "chave deve ter no máximo 100 caracteres" })
    .trim(),
  value: z.string().min(1, { message: "valor é obrigatório" }).trim(),
});

type FormSchema = z.infer<typeof FormSchema>;

export function Form() {
  const { httpPost, httpPut } = useHttp();

  const [showModalForm, setShowModalForm, setting, setSetting] = useSettingsPage((s) => [
    s.showModalForm,
    s.setShowModalForm,
    s.setting,
    s.setSetting,
  ]);

  const methods = useForm<FormSchema>({
    resolver: zodResolver(FormSchema),
  });

  useEffect(() => {
    methods.reset({
      key: setting?.key ?? "",
      value: setting?.value ?? "",
    });
  }, [methods, setting]);

  async function onSubmit(payload: FormSchema) {
    const data = {
      id: setting.id,
      ...payload,
    };

    if (data.id) {
      const { status } = await httpPut(`settings/${data.id}`, {
        key: data.key,
        value: data.value,
      });
      if (status == 200) {
        await queryClient.refetchQueries({ queryKey: ["settings"] });
        toast.success("Configuração salva com sucesso!");
        setShowModalForm(false);
        return;
      }
    }

    const { status, data: _data } = await httpPost("/settings", {
      key: data.key,
      value: data.value,
    });
    if (status == 200 || status == 201) {
      await queryClient.refetchQueries({ queryKey: ["settings"] });
      toast.success("Configuração criada com sucesso!");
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
            setSetting({ id: undefined } as Setting);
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
          <DialogTitle>Configuração</DialogTitle>
        </DialogHeader>
        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit(onSubmit)}
            className="flex flex-col gap-2"
          >
            <Input label="Chave" name="key" />
            <InputArea label="Valor" name="value" rows={4} />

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
