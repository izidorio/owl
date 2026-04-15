import { FormProvider, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/button";
import { Select, InputRadio } from "@/components/form";
import * as InputFile from "@/components/form/input-file";
import { useHttp } from "@/hooks";
import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/states";
import { useUpload } from "./state";

const FormSchema = z.object({
  organization: z.object(
    { value: z.string(), label: z.string() },
    {
      required_error: "selecione uma opção",
      invalid_type_error: "selecione uma opção válida",
    },
  ),
  code_area: z.object(
    { value: z.string(), label: z.string() },
    {
      required_error: "selecione uma opção",
      invalid_type_error: "selecione uma opção válida",
    },
  ),
  encoding: z.string(),
  arquivo: z
    .any()
    .refine((files) => {
      return files && files.length == 1;
    }, "selecione o arquivo .txt")
    .refine(
      (files) => files[0]?.type == "text/plain",
      "aquivo não suportado! selecione .txt",
    ),
});

type FormSchema = z.infer<typeof FormSchema>;

function readText(file: Blob, encoding: string): Promise<string> {
  return new Promise((resolver) => {
    const reader = new FileReader();

    reader.onload = () => {
      const content = reader.result;
      resolver(content as string);
    };

    reader.readAsText(file, encoding); //'CP1251' windows-1252, ascii
    // reader.readAsText(file, "ISO-8859-1"); // TIS-620
    // reader.readAsText(file, "CP1251"); //'CP1251' cP1251
  });
}

export default function UploadTrips() {
  const [user] = useAuth((s) => [s.user]);
  const [setStep, setTrips, setOrganizationSelected] = useUpload((s) => [
    s.setStep,
    s.setTrips,
    s.setOrganizationSelected,
  ]);
  const { httpGet, httpPost } = useHttp();
  const [organizations, setOrganizations] = useState([]);
  const [codeAreas, setCodeAreas] = useState([]);

  const [loadingValidate, setLoadingValidation] = useState(false);

  const methods = useForm<FormSchema>({
    resolver: zodResolver(FormSchema),
    defaultValues: { encoding: "ISO-8859-1" },
  });

  const getCodeAreas = useCallback(
    async (organization_id: string) => {
      const { data } = await httpGet(`/code-areas/${organization_id}`);
      setCodeAreas(
        data.map((codeArea: any) => ({
          value: codeArea.id,
          label: codeArea.name,
        })),
      );
    },
    [httpGet],
  );

  const selectOrganization = useWatch({
    control: methods.control,
    name: "organization",
  });

  useEffect(() => {
    if (!selectOrganization) return;
    getCodeAreas(selectOrganization.value);
  }, [selectOrganization, getCodeAreas]);

  useEffect(() => {
    if (!user?.id) return;
    httpGet(`/organizations/${user.id}`).then(({ status, data }) => {
      if (status == 200) {
        const organizationsParsed = data.map((org: any) => ({
          value: org.id,
          label: org.name,
        }));
        setOrganizations(organizationsParsed);
      }
    });
  }, [httpGet, user]);

  async function onSubmit(payload: z.infer<typeof FormSchema>) {
    setLoadingValidation(true);
    const trips = await readText(payload.arquivo[0], payload.encoding);

    const { status, data } = await httpPost(
      `/trips/uploads/${payload.organization.value}`,
      { trips, code_area_id: payload.code_area.value },
    );

    if (status == 200) {
      setTrips(data);
      setOrganizationSelected(payload.organization.value);
      setStep(2);
    }
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="w-full p-4">
        <div className="flex flex-col gap-2">
          <Select
            label="Organização"
            name="organization"
            options={organizations}
          />
          <Select
            label="Ponto de partida e chegada"
            name="code_area"
            options={codeAreas}
          />

          <div className="flex items-end gap-4">
            <InputRadio
              label="Encoding do arquivo"
              name="encoding"
              options={[
                { value: "ISO-8859-1", label: "ASCII" },
                { value: "", label: "UTF-8" },
              ]}
            />
            <InputFile.Root className="w-[500px]">
              <InputFile.Trigger className="p-x-4 flex flex-row gap-2" />
              <InputFile.Control name="arquivo" />
            </InputFile.Root>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <Button type="submit" isLoading={loadingValidate}>
            Importar Viagens
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
