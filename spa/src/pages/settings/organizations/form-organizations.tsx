import { Button } from "@/components/ui/button";
import { Button as ButtonLoading } from "@/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Plus, X } from "lucide-react";

import { Input } from "@/components/form";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useOrganization } from "./state";
import { useHttp } from "@/hooks";
import { useEffect } from "react";
import { queryClient } from "@/providers";
import { toast } from "@/utils";

const FormSchema = z.object({
  name: z.string().min(1, { message: "nome é obrigatório" }).trim(),
  cod_integration: z
    .string()
    .min(1, { message: "código é obrigatório" })
    .trim(),
});

type FormSchema = z.infer<typeof FormSchema>;

export function FormOrganizations() {
  const { httpPost, httpPut } = useHttp();

  const [showModalForm, setShowModalForm, organization, setOrganization] =
    useOrganization((s) => [
      s.showModalForm,
      s.setShowModalForm,
      s.organization,
      s.setOrganization,
    ]);

  const methods = useForm<FormSchema>({
    resolver: zodResolver(FormSchema),
  });

  useEffect(() => {
    methods.reset(organization);
  }, [methods, organization]);

  async function onSubmit(payload: FormSchema) {
    const data = {
      id: organization.id,
      ...payload,
    };

    if (organization.id) {
      const { status } = await httpPut(
        `/organizations/${organization.id}`,
        data,
      );
      if (status == 200) {
        await queryClient.refetchQueries({ queryKey: ["organizations"] });
        toast.success("Organização salva com sucesso");
        setShowModalForm(false);
      }
      return;
    }

    const { status } = await httpPost("/organizations", data);
    if (status == 200) {
      await queryClient.refetchQueries({ queryKey: ["organizations"] });
      toast.success("Organização salva com sucesso");
      setShowModalForm(false);
      return;
    }
  }

  return (
    <Dialog modal open={showModalForm}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          onClick={() => {
            setOrganization({ id: undefined, name: "", cod_integration: "" });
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
          <DialogTitle>Organização</DialogTitle>
          <DialogDescription>
            Click em salvar para persistir as alterações
          </DialogDescription>
        </DialogHeader>
        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit(onSubmit)}
            className="flex flex-col gap-2"
          >
            <Input label="Nome" name="name" />
            <Input label="Cód Integração" name="cod_integration" />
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
