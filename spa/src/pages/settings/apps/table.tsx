import React from "react";
import { DataTable, ColumnDef } from "@/components/table";
import { ArrowUpDown, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TrashConfirmButton } from "@/components/trash-confirm-button";
import { useApp } from "./state";
import { App } from "@/types";
import { useHttp } from "@/hooks";
import { queryClient } from "@/providers";

interface Props {
  data: App[] | null;
  controller?: React.ReactNode;
}

export function Table({ data, controller }: Props) {
  const { httpDelete } = useHttp();
  const [setApp, setShowModalForm] = useApp((s) => [
    s.setApp,
    s.setShowModalForm,
  ]);

  async function handleDelete(id?: string) {
    const { status } = await httpDelete(`/apps/${id}`);
    if (status === 204) {
      await queryClient.refetchQueries({ queryKey: ["apps"] });
    }
  }

  const _columns: ColumnDef<App>[] = [
    {
      accessorKey: "cod_integration",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Placa
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
    },
    {
      accessorKey: "organization_user",
      header: "Organização",
      cell: ({ row }) => {
        const { organization } = row.original;

        return <p>{organization?.name}</p>;
      },
    },
    {
      id: "actions",
      size: 70,
      cell: ({ row }) => {
        const app = row.original;

        return (
          <div className="flex items-center justify-end gap-2">
            <Pencil
              onClick={() => {
                setApp(app);
                setShowModalForm(true);
              }}
              className="h-4 w-4 cursor-pointer text-zinc-500 hover:text-zinc-700"
            />
            <TrashConfirmButton onAction={() => handleDelete(app.id)} />
          </div>
        );
      },
    },
  ];

  return (
    <DataTable
      columns={_columns}
      filters={[{ placeholder: "filtrar placa...", column: "cod_integration" }]}
      data={data ?? []}
      controller={controller}
    />
  );
}
