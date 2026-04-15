import { Button } from "@/components/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { X } from "lucide-react";
import { Input } from "@/components/form";
import * as Checkbox from "@/components/form/input-checkbox";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useHttp } from "@/hooks";
import { queryClient } from "@/providers";
import { useEffect } from "react";
import { usePermission } from "./state";
import { TrashConfirmButton } from "@/components/trash-confirm-button";

const formSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, { message: "nome é obrigatório" }).trim(),
  initials: z.string().optional(),
  slug: z
    .string()
    .min(1, { message: "slug é obrigatório" })
    .trim()
    .transform((slug) => slug?.toLocaleLowerCase()),
  c: z.boolean().optional(),
  r: z.boolean().optional(),
  u: z.boolean().optional(),
  d: z.boolean().optional(),
});

type FormSchema = z.infer<typeof formSchema>;

interface Props {
  role_id: string;
}

export function FormPermission({ role_id }: Props) {
  const [permission, showModalForm, setShowModalForm] = usePermission((s) => [
    s.permission,
    s.showModalForm,
    s.setShowModalForm,
  ]);
  const { httpPost, httpPut, httpDelete } = useHttp();
  const methods = useForm<FormSchema & { favorite: any }>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", initials: "", slug: "", c: false, r: false, u: false, d: false },
  });

  const watch = useWatch({ control: methods.control, name: ["c", "r", "u", "d"] });

  async function onSubmit(payload: FormSchema) {
    console.log({ role_id, ...payload });

    if (payload.id) {
      const { status } = await httpPut(`/permissions/related-role/${payload.id}`, {
        role_id,
        ...payload,
      });
      if (status == 200) {
        setShowModalForm(false);
        queryClient.invalidateQueries({ queryKey: ["roles"] });
      }
      return;
    }

    const { status } = await httpPost(`/permissions/related-role`, { role_id, ...payload });
    if (status == 200) {
      setShowModalForm(false);
      queryClient.invalidateQueries({ queryKey: ["roles"] });
    }
  }

  async function handleDelete() {
    const { status } = await httpDelete(`/permissions/${permission.id}`);
    if (status == 204) {
      setShowModalForm(false);
      queryClient.invalidateQueries({ queryKey: ["roles"] });
    }
  }
  useEffect(() => {
    methods.setValue(
      "initials",
      `${watch[0] ? "c" : ""}${watch[1] ? "r" : ""}${watch[2] ? "u" : ""}${watch[3] ? "d" : ""}`,
    );
  }, [methods, watch]);

  useEffect(() => {
    methods.reset(permission);
  }, [methods, permission]);

  return (
    <Dialog modal open={showModalForm}>
      <DialogContent>
        <div
          onClick={() => setShowModalForm(false)}
          className="absolute right-4 top-4 cursor-pointer rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none"
        >
          <X className="h-6 w-6" />
          <span className="sr-only">Close</span>
        </div>

        <DialogHeader>
          <DialogTitle>Permissão</DialogTitle>
        </DialogHeader>
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit)} className="grid grid-cols-8 gap-2">
            <Input label="Nome" name="name" className="col-span-full" />
            <div className="my-2 flex gap-2">
              <Checkbox.Control name="c" label="Create" />
              <Checkbox.Control name="r" label="Read" />
              <Checkbox.Control name="u" label="Update" />
              <Checkbox.Control name="d" label="Delete" />
            </div>
            <div className="col-span-full flex items-start">
              <Input label="Initials" name="initials" className="w-20" readOnly />
              <span className="mx-2 flex h-14 items-end text-lg font-medium">-</span>
              <Input label="Slug" name="slug" className="w-full" />
            </div>

            <DialogFooter className="col-span-full mt-2 flex">
              {permission.id && <TrashConfirmButton onAction={handleDelete} className="mr-auto" />}

              <Button type="submit" isLoading={methods.formState.isSubmitting}>
                Salvar
              </Button>
            </DialogFooter>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
