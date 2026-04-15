import * as Layout from "@/components/layout";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/button";
import { Select, InputRadio } from "@/components/form";
import * as InputFile from "@/components/form/input-file";

import { useHttp } from "@/hooks";
import { useCallback, useEffect, useState } from "react";

import { Trip } from "@/types";
import { Table } from "./table";
import { useAuth } from "@/states";
import { toast } from "@/utils";
import { UploadIcon } from "@/styles";

// import jschardet from "jschardet";

const FormSchema = z.object({
  organization: z.object(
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
      console.log({ files });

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

    console.log({ encoding });

    reader.readAsText(file, encoding); //'CP1251' windows-1252, ascii
    // reader.readAsText(file, "ISO-8859-1"); // TIS-620
    // reader.readAsText(file, "CP1251"); //'CP1251' cP1251
  });
}

export default function UploadTrips() {
  const [user] = useAuth((s) => [s.user]);
  const { httpGet, httpPost, isLoading } = useHttp();
  const [organizations, setOrganizations] = useState([]);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [failure, setFailure] = useState(true);
  const [loadingValidate, setLoadingValidation] = useState(false);
  const [loadingImport, setLoadingImport] = useState(false);
  const methods = useForm<FormSchema>({
    resolver: zodResolver(FormSchema),
    defaultValues: { encoding: "ISO-8859-1" },
  });

  const selectOrganization = useWatch({
    control: methods.control,
    name: "organization",
  });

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

  const getTrips = useCallback(
    async (organization_id: string) => {
      if (!user?.id) return;
      const { data } = await httpGet(`/trips/${user.id}/${organization_id}`);

      const isFailure = data?.some((data: any) => data.status == "failure");
      setTrips(data);

      if (isFailure || data?.length < 1) {
        setFailure(true);
        return;
      }

      setFailure(isFailure);
    },
    [httpGet, user],
  );

  useEffect(() => {
    if (!user?.id || !selectOrganization) return;

    getTrips(selectOrganization.value);
  }, [user, selectOrganization, getTrips]);

  async function onSubmit(payload: z.infer<typeof FormSchema>) {
    setLoadingValidation(true);
    const trips = await readText(payload.arquivo[0], payload.encoding);

    const { status, data } = await httpPost(
      `/trips/uploads/${payload.organization.value}`,
      { trips },
    );

    if (status == 200) {
      await getTrips(payload.organization.value);
      setLoadingValidation(false);
      return;
    }

    setTrips([]);
    toast.error(data?.message);

    setLoadingValidation(false);
  }

  async function handleImport() {
    setLoadingImport(true);
    const organization_id = methods.getValues("organization").value;
    const { data, status } = await httpPost("/api/trips/import", {
      organization_id,
    });

    if (status == 200) {
      setFailure(true);
      getTrips(organization_id);
      toast.success("As viagens foram importadas com sucesso.");

      setLoadingImport(false);
      return;
    }

    toast.error(data?.message);
    setLoadingImport(false);
  }

  return (
    <Layout.Root>
      <Layout.Breadcrumb icon={UploadIcon} links="Importar viagens" />
      <Layout.Content className="">
        <div className="flex flex-col gap-4 p-4">
          <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)} className="w-full">
              <div className="flex w-full items-end gap-4">
                <div className="flex flex-col gap-2">
                  <Select
                    label="Organização"
                    name="organization"
                    options={organizations}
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

                <div className="flex h-full  w-[320px] flex-col">
                  {failure && trips.length > 0 && (
                    <div>
                      <span className=" px-1 text-sm text-red-500">
                        Erro existem viagens que não foram validadas.
                      </span>
                    </div>
                  )}
                  <Button type="submit" isLoading={loadingValidate}>
                    1º Validar viagens
                  </Button>

                  <Button
                    type="button"
                    className="mt-2"
                    disabled={failure}
                    isLoading={loadingImport}
                    onClick={handleImport}
                  >
                    2º Importar viagens
                  </Button>
                </div>
              </div>
            </form>
          </FormProvider>
          <div>
            <span>{trips.length} Viagens</span>
            <Table data={trips} isLoading={isLoading} />
          </div>
        </div>
      </Layout.Content>
    </Layout.Root>
  );
}
