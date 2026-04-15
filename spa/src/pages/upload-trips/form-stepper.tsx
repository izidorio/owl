import * as Layout from "@/components/layout";
import * as Stepper from "@/components/stepper";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion";

import {
  CheckFillIcon,
  FolderUpIcon,
  ListCheckIcon,
  RouteIcon,
  UploadIcon,
} from "@/styles";
import { useUpload } from "./state";
import UploadTrips from "./upload-trips";
import ValidateTrips from "./validate-trips";
import CreateTrips from "./create-trips";
import Success from "./sucess";

export function FormStepper() {
  const [step, setStep] = useUpload((s) => [s.step, s.setStep]);

  return (
    <Layout.Root>
      <Layout.Breadcrumb icon={UploadIcon} links="Importar viagens" />
      <Layout.Content className="grid h-[calc(100vh_-_4px)] grid-cols-[18rem_1fr] overflow-y-hidden p-0">
        <div className="p-4">
          <Stepper.Root>
            <Stepper.Item
              title="Importar viagens"
              subtitle="Selecione o arquivo .txt com as viagens"
              icon={FolderUpIcon}
              checked
              onClick={() => {
                if (step > 0) setStep(1);
              }}
            />
            <Stepper.Item
              title="Validar viagens"
              subtitle="Valide as viagens para criar as rotas"
              icon={ListCheckIcon}
              checked={step > 1}
              onClick={() => {
                if (step > 1) setStep(2);
              }}
            />
            <Stepper.Item
              title="Importar viagens"
              subtitle="Criar rotas para monitoramento"
              icon={RouteIcon}
              checked={step > 2}
              onClick={() => {
                if (step > 2) setStep(3);
              }}
            />
            <Stepper.Item
              title="Sucesso"
              subtitle="Rotas criadas"
              icon={CheckFillIcon}
              checked={step > 3}
            />
          </Stepper.Root>
        </div>
        <div className="border-l">
          <Accordion type="single" value={String(step)}>
            <AccordionItem value="1" className="w-full border-none px-2">
              <AccordionContent className="flex flex-col">
                <UploadTrips />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="2" className="w-full border-none">
              <AccordionContent>
                <ValidateTrips />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="3" className="w-full border-none px-2">
              <AccordionContent>
                <CreateTrips />
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="4" className="w-full border-none px-2">
              <AccordionContent>
                <Success />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </Layout.Content>
    </Layout.Root>
  );
}
300;
