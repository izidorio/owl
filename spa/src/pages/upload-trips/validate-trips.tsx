import { useEffect, useState } from "react";
import { Table } from "./table";
import { useUpload } from "./state";
import { Button } from "@/components/button";

export default function ValidateTrips() {
  const [setStep, trips] = useUpload((s) => [s.setStep, s.trips]);

  const [_, setFailure] = useState(true);

  useEffect(() => {
    if (trips.length < 1) return;

    for (const trip of trips) {
      if (trip.status == "failure") {
        setFailure(true);
        return;
      }
    }

    setFailure(false);
  }, [trips]);

  return (
    <div className="flex flex-col gap-4">
      <div className="h-[calc(100vh_-_140px)] overflow-y-auto p-4">
        <span>{trips.length} Viagens</span>
        <Table data={trips} isLoading={false} />
      </div>
      <div className="flex w-full justify-between border-t px-4 py-2 shadow-2xl">
        <Button onClick={() => setStep(1)}>Voltar</Button>
        <Button disabled={false} onClick={() => setStep(3)}>
          Criar rotas
        </Button>
      </div>
    </div>
  );
}
