import * as Layout from "@/components/layout";
import { useHttp } from "@/hooks";
import { useQuery } from "@tanstack/react-query";
import { Form } from "./form";
import { Table } from "./table";
import { TruckIcon } from "@/styles";

export default function Apps() {
  const { httpGet } = useHttp();
  const { data: organizations } = useQuery({
    queryKey: ["code-areas"],
    queryFn: async () => {
      const { data, status } = await httpGet("/code-areas");
      return status == 200 ? data : [];
    },
  });

  return (
    <Layout.Root>
      <Layout.Breadcrumb icon={TruckIcon} links="App's" />
      <Layout.Content className="flex flex-col p-4">
        <Table data={organizations} controller={<Form />} />
      </Layout.Content>
    </Layout.Root>
  );
}
