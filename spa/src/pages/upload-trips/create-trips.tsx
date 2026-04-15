import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/button";
import { Input } from "@/components/form";
import { useHttp } from "@/hooks";
import { useAuth } from "@/states";
import { toast } from "@/utils";
import { useUpload } from "./state";

const FormSchema = z.object({
  email: z.string().email("informe um e-mail válido"),
  password: z.string().min(1, "a senha obrigatória"),
});

type FormSchema = z.infer<typeof FormSchema>;

export default function CreateTrips() {
  const [user] = useAuth((s) => [s.user]);
  const [setStep, organizationSelected] = useUpload((s) => [
    s.setStep,
    s.organizationSelected,
  ]);
  const { httpPost } = useHttp();


  const defaultValues = {
    email: import.meta.env.DEV ? "teste12345@teste.com.br" : user?.email,
    password: import.meta.env.DEV ? "Teste@123" : "",
  };

  const methods = useForm<FormSchema>({
    resolver: zodResolver(FormSchema),
    defaultValues,
  });

  async function onSubmit(payload: FormSchema) {
    const { status } = await httpPost("/trips/create", {
      ...payload,
      organization_id: organizationSelected,
    });

    if (status == 200) {
      toast.success(
        "As viagens foram importadas com sucesso. Acompanhe o progresso de Viagens criadas.",
      );
      setStep(4);
      return;
    }
  }

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="flex w-80 flex-col gap-4 p-4"
      >
        <Input label="E-mail" name="email" />
        <Input
          label="Senha"
          name="password"
          type="password"
          placeholder="use a senha da plataforma web"
        />

        <div className="flex w-full justify-between">
          <Button type="button" onClick={() => setStep(2)}>
            Voltar
          </Button>
          <Button type="submit" isLoading={methods.formState.isSubmitting}>
            Criar rotas
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
