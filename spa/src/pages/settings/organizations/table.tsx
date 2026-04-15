import { DataTable, ColumnDef } from "@/components/table";
import { ArrowUpDown, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TrashConfirmButton } from "@/components/trash-confirm-button";
import { useOrganization } from "./state";
import { Organization } from "@/types";
import { queryClient } from "@/providers";
import { useHttp } from "@/hooks";

interface Props {
  data: Organization[] | null;
  controller?: React.ReactNode;
}
export function Table({ data, controller }: Props) {
  const { httpDelete } = useHttp();

  const [setOrganization, setShowModalForm] = useOrganization((s) => [
    s.setOrganization,
    s.setShowModalForm,
  ]);

  async function handleDelete(id?: string) {
    const { status } = await httpDelete(`/organizations/${id}`);
    if (status === 204) {
      await queryClient.refetchQueries({ queryKey: ["organizations"] });
    }
  }

  const _columns: ColumnDef<Organization>[] = [
    {
      accessorKey: "name",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Nome
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
    },
    {
      accessorKey: "cod_integration",
      header: "Cód Integração",
    },
    {
      id: "actions",
      size: 70,
      cell: ({ row }) => {
        const organization = row.original;

        return (
          <div className="flex items-center justify-end gap-2">
            <Pencil
              onClick={() => {
                setOrganization(organization);
                setShowModalForm(true);
              }}
              className="h-4 w-4 cursor-pointer text-zinc-500 hover:text-zinc-700"
            />
            <TrashConfirmButton
              onAction={() => handleDelete(organization.id)}
            />
          </div>
        );
      },
    },
  ];

  return (
    <DataTable
      columns={_columns}
      filters={[{ placeholder: "filtrar nome...", column: "name" }]}
      data={data ?? []}
      controller={controller}
    />
  );
}
