import * as Layout from "@/components/layout";
import { useHttp } from "@/hooks";
import { useQuery } from "@tanstack/react-query";
import { Form } from "./form";
import { Table } from "./table";
import { GearIcon } from "@/styles";

export default function SettingsPage() {
  const { httpGet } = useHttp();
  const { data: settings } = useQuery({
    queryKey: ["settings"],
    queryFn: async () => {
      const { data, status } = await httpGet("/settings");
      return status == 200 ? data : [];
    },
  });

  return (
    <Layout.Root>
      <Layout.Breadcrumb icon={GearIcon} links="Configurações gerais" />
      <Layout.Content className="flex flex-col p-4">
        <Table data={settings} controller={<Form />} />
      </Layout.Content>
    </Layout.Root>
  );
}
