import { DataTable, ColumnDef } from "@/components/table";
import {
  AlertCircle,
  ArrowUpDown,
  CheckCircle2,
  PauseCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

import { Trip } from "@/types";

interface Props {
  data: Trip[] | null;
  isLoading: boolean;
}

export function Table({ data, isLoading }: Props) {
  const _columns: ColumnDef<Trip>[] = [
    {
      id: "status",
      accessorKey: "status",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="p-0"
          >
            Status
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const trip = row.original;
        return (
          <div className="flex items-center gap-1">
            {trip.status == "failure" && (
              <div className="flex items-center justify-center gap-1 text-red-500">
                <AlertCircle className="h-4 w-4 text-red-500" />
                <span>Error</span>
              </div>
            )}
            {trip.status == "pending" && (
              <div className="flex items-center justify-center gap-1 text-yellow-500">
                <PauseCircle className="h-4 w-4 text-yellow-500" />
                <span>Pendente</span>
              </div>
            )}
            {trip.status == "success" && (
              <div className="flex items-center justify-center gap-1 text-lime-500">
                <CheckCircle2 className="h-4 w-4 text-lime-500" />
                <span>Importado</span>
              </div>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "TripName",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="m-0 w-[80px] p-0"
          >
            Viagem
            <ArrowUpDown className="ml-2 h-4 w-4 p-0" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const trip = row.original;
        return <div className="w-[80px] truncate">{trip.TripName}</div>;
      },
    },
    {
      accessorKey: "TripExpectedStartDate",
      header: () => {
        return <div>Data Início</div>;
      },
      cell: ({ row }) => {
        const trip = row.original;
        return (
          <div className="w-[110px] truncate">{trip.TripExpectedStartDate}</div>
        );
      },
    },
    {
      accessorKey: "TripExpectedEndDate",
      header: () => {
        return <div>Data Fim</div>;
      },
      cell: ({ row }) => {
        const trip = row.original;
        return (
          <div className="w-[110px] truncate">{trip.TripExpectedEndDate}</div>
        );
      },
    },
    {
      accessorKey: "ClientTradingName",
      header: "Cliente",
      cell: ({ row }) => {
        const trip = row.original;
        return (
          <div className="w-[150px] truncate" title={trip.ClientTradingName}>
            {trip.ClientTradingName}
          </div>
        );
      },
    },
    {
      id: "address",
      header: () => {
        return <div>Endereço</div>;
      },
      cell: ({ row }) => {
        const trip = row.original;
        return (
          <div className="w-[200px] truncate" title={trip.ServiceAddress}>
            {trip.ServiceAddress}, {trip.ServiceAddressNumber}
          </div>
        );
      },
    },
    {
      id: "TripInitialAreaIntegrationCode",
      header: "Partida/Chegada",
      cell: ({ row }) => {
        const trip = row.original;
        return (
          <div
            className="w-[100px] truncate"
            title={
              trip.TripInitialAreaIntegrationCode +
              "/" +
              trip.TripEndAreaIntegrationCode
            }
          >
            {trip.TripInitialAreaIntegrationCode}/
            {trip.TripEndAreaIntegrationCode}
          </div>
        );
      },
    },
    {
      id: "notes",
      header: "Observação",
      cell: ({ row }) => {
        const trip = row.original;
        return (
          <div className="w-[150px] truncate" title={trip.notes}>
            {trip.notes}
          </div>
        );
      },
    },
  ];

  return (
    <DataTable
      columns={_columns}
      filters={[{ placeholder: "filtrar Viagem...", column: "TripName" }]}
      data={data ?? []}
      onLoading={isLoading}
    />
  );
}
