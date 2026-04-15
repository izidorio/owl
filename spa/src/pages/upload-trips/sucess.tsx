import { useHttp } from "@/hooks";
import { useState } from "react";
import { Trip } from "@/types";
import { Table } from "./table";
import { useAuth } from "@/states";
import { useUpload } from "./state";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { CheckCircleIcon, RefreshCcwIcon } from "lucide-react";

export default function Success() {
  const [user] = useAuth((s) => [s.user]);
  const [organizationSelected, step, setStep] = useUpload((s) => [
    s.organizationSelected,
    s.step,
    s.setStep,
  ]);
  const { httpGet, isLoading } = useHttp();
  const [trips, setTrips] = useState<Trip[]>([]);

  // useEffect(() => {
  //   if (!user?.id || !organizationSelected) return;
  //   httpGet(`/trips/${user?.id}/${organizationSelected}`).then(({ data }) => {
  //     setTrips(data);
  //   });
  // }, [httpGet, organizationSelected, user]);

  const { refetch, isFetching } = useQuery({
    queryKey: ["trips", user?.id, organizationSelected],
    queryFn: async () => {
      const { data } = await httpGet(
        `/trips/${user?.id}/${organizationSelected}`,
      );
      setTrips(data);
      return data;
    },
    enabled: step == 4,
    refetchInterval: 1000 * 60, // 1 minuto
  });

  function countTrips() {
    const processed = trips.filter((trip) => trip.status != "pending").length;
    const pending = trips.filter((trip) => trip.status == "pending").length;
    const success = trips.filter((trip) => trip.status == "success").length;
    const failure = trips.filter((trip) => trip.status == "failure").length;
    return { processed, pending, success, failure };
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="h-[calc(100vh_-_140px)] overflow-y-auto p-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2" title="Atualizar">
            {isFetching ? (
              <RefreshCcwIcon className="h-6 w-6 animate-spin" />
            ) : trips.length === countTrips().processed ? (
              <CheckCircleIcon className="h-6 w-6" />
            ) : (
              <RefreshCcwIcon
                className="h-6 w-6 cursor-pointer"
                onClick={() => refetch()}
              />
            )}
          </div>
          <span className="text-lg">
            {countTrips().processed} de {trips.length} Viagens criadas.
          </span>
          <Button
            onClick={() => {
              setStep(1);
            }}
            variant="outline"
            className="ml-4"
          >
            Importar mais viagens
          </Button>
        </div>
        <Table data={trips} isLoading={isLoading} />
      </div>
    </div>
  );
}
