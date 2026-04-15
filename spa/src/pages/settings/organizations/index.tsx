import * as Layout from "@/components/layout";
import { useQuery } from "@tanstack/react-query";
import { FormOrganizations } from "./form-organizations";
import { useHttp } from "@/hooks";
import { Table } from "./table";
import { BuildingIcon } from "@/styles";

export function Organizations() {
  const { httpGet } = useHttp();
  const { data: organizations } = useQuery({
    queryKey: ["organizations"],
    queryFn: async () => {
      const { data, status } = await httpGet("/organizations");
      return status == 200 ? data : [];
    },
  });

  return (
    <Layout.Root>
      <Layout.Breadcrumb icon={BuildingIcon} links="Organizações" />
      <Layout.Content className="flex flex-col p-4">
        <Table data={organizations} controller={<FormOrganizations />} />
      </Layout.Content>
    </Layout.Root>
  );
}
