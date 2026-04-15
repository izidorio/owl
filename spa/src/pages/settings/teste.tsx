import { Button } from "@/components/ui/button";
import { useHttp } from "@/hooks";
import { toast } from "@/utils";
import * as Layout from "@/components/layout";
import { GearIcon } from "@/styles";

export default function Teste() {
  const { httpPost, isLoading } = useHttp();


async function handleTeste() {
  const response = await httpPost("/trips/teste",{});
  if (response.status === 200) {
    toast.success("Teste realizado com sucesso");
  } else {
    toast.error("Erro ao realizar teste");
  }
}
  
  return (
    <Layout.Root>
      <Layout.Breadcrumb icon={GearIcon} links="Teste" />
    <Layout.Content className="flex flex-col p-4">
      <Button type="button" disabled={isLoading}
      className="w-32" onClick={handleTeste} >
        {isLoading ? "Testando..." : "Teste"}</Button>
    </Layout.Content>
    </Layout.Root>
  );
}