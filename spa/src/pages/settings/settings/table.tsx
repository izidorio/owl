import React from "react";
import { DataTable, ColumnDef } from "@/components/table";
import { ArrowUpDown, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TrashConfirmButton } from "@/components/trash-confirm-button";
import { useSettingsPage } from "./state";
import { Setting } from "@/types";
import { useHttp } from "@/hooks";
import { queryClient } from "@/providers";

interface Props {
  data: Setting[] | null;
  controller?: React.ReactNode;
}

function truncateValue(value: string, max = 80) {
  if (value.length <= max) return value;
  return `${value.slice(0, max)}…`;
}

export function Table({ data, controller }: Props) {
  const { httpDelete } = useHttp();
  const [setSetting, setShowModalForm] = useSettingsPage((s) => [
    s.setSetting,
    s.setShowModalForm,
  ]);

  async function handleDelete(id?: string) {
    const { status } = await httpDelete(`/settings/${id}`);
    if (status === 204) {
      await queryClient.refetchQueries({ queryKey: ["settings"] });
    }
  }

  const _columns: ColumnDef<Setting>[] = [
    {
      accessorKey: "key",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Chave
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
    },
    {
      accessorKey: "value",
      header: "Valor",
      cell: ({ row }) => (
        <p className="max-w-md truncate" title={row.original.value}>
          {truncateValue(row.original.value)}
        </p>
      ),
    },
    {
      id: "actions",
      size: 70,
      cell: ({ row }) => {
        const setting = row.original;

        return (
          <div className="flex items-center justify-end gap-2">
            <Pencil
              onClick={() => {
                setSetting(setting);
                setShowModalForm(true);
              }}
              className="h-4 w-4 cursor-pointer text-zinc-500 hover:text-zinc-700"
            />
            <TrashConfirmButton onAction={() => handleDelete(setting.id)} />
          </div>
        );
      },
    },
  ];

  return (
    <DataTable
      columns={_columns}
      filters={[{ placeholder: "filtrar chave...", column: "key" }]}
      data={data ?? []}
      controller={controller}
    />
  );
}
