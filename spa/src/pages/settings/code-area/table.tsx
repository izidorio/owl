import React from "react";
import { DataTable, ColumnDef } from "@/components/table";
import { ArrowUpDown, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TrashConfirmButton } from "@/components/trash-confirm-button";
import { useCodeArea } from "./state";
import { CodeArea } from "@/types";
import { useHttp } from "@/hooks";
import { queryClient } from "@/providers";

interface Props {
  data: CodeArea[] | null;
  controller?: React.ReactNode;
}

export function Table({ data, controller }: Props) {
  const { httpDelete } = useHttp();
  const [setCodeArea, setShowModalForm] = useCodeArea((s) => [
    s.setCodeArea,
    s.setShowModalForm,
  ]);

  async function handleDelete(id?: string) {
    const { status } = await httpDelete(`/code-areas/${id}`);
    if (status === 204) {
      await queryClient.refetchQueries({ queryKey: ["code-areas"] });
    }
  }

  const _columns: ColumnDef<CodeArea>[] = [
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
      accessorKey: "trip_initial_area_integration_code",
      header: "Código inicial",
    },
    {
      accessorKey: "trip_end_area_integration_code",
      header: "Código final",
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
                setCodeArea(app);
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
      filters={[{ placeholder: "filtrar nome...", column: "name" }]}
      data={data ?? []}
      controller={controller}
    />
  );
}
