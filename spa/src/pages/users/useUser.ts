import { useCallback, useState } from "react";
import { useHttp } from "@/hooks";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@/utils";
import { queryClient } from "@/providers";
import { Options } from "@/types";

const formSchema = z.object({
  id: z.string().nullable(),
  first_name: z.string().min(1, { message: "nome é obrigatório" }).trim(),
  last_name: z.string().min(1, { message: "sobrenome é obrigatório" }).trim(),
  email: z.string().email("informe um email válido"),
  status: z
    .string({
      invalid_type_error: "status é obrigatório",
      required_error: "status é obrigatório",
    })
    .transform((value) => (value === "true" ? true : false)),
  role_ids: z
    .object({ label: z.string(), value: z.string() })
    .array()
    .min(1, { message: "selecione" })
    .transform((value) => value.map((item) => item.value)),
  organization_ids: z
    .object({ label: z.string(), value: z.string() })
    .array()
    .min(1, { message: "selecione" })
    .transform((value) => value.map((item) => item.value)),
});

type FormSchema = z.infer<typeof formSchema>;

export function useUser() {
  const navigate = useNavigate();
  const { httpGet, httpPost, httpPut } = useHttp();
  const [isLoading, setIsLoading] = useState(false);
  const [roles, setRoles] = useState<Options>([]);
  const [organization, setOrganization] = useState<Options>([]);

  const methods = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
  });

  const onLoading = useCallback(
    async (id: string | undefined) => {
      setIsLoading(true);
      httpGet<{ id: string; name: string }[]>("/roles/all").then(({ data }) => {
        setRoles(data.map((role) => ({ label: role.name, value: role.id })));
      });
      httpGet<{ id: string; name: string }[]>("/organizations").then(
        ({ data }) => {
          setOrganization(
            data.map((role) => ({ label: role.name, value: role.id })),
          );
        },
      );

      if (id) {
        const { status, data: user } = await httpGet(`/users/${id}`);
        setIsLoading(true);
        if (status === 200) {
          methods.reset({
            ...user,
            status: user.status.toString(),
            role_ids: user.roles?.map((role: any) => ({
              label: role.name,
              value: role.id,
            })),
            organization_ids: user.organizations?.map((role: any) => ({
              label: role.name,
              value: role.id,
            })),
          });
        } else {
          toast.error("usuário não encontrado");
          navigate("/users");
        }
      }
      setIsLoading(false);
    },
    [httpGet, methods, navigate],
  );

  async function onSubmit(payload: FormSchema) {
    if (payload.id) {
      const { status } = await httpPut(`/users/${payload.id}`, payload);
      if (status === 200) {
        queryClient.invalidateQueries(["users"]);
        toast.success("Usuário atualizado com sucesso");
      }
      return;
    }
    const { status, data } = await httpPost("/users", payload);
    if (status === 200) {
      toast.success("Usuário criado com sucesso");
      navigate(`/user/${data.id}`);
    }
  }

  return { onLoading, roles, onSubmit, methods, isLoading, organization };
}
