import * as Layout from "@/components/layout";
import { DashboardIcon } from "@/styles";

export function Home() {
  return (
    <Layout.Root>
      <Layout.Breadcrumb icon={DashboardIcon} links="Dashboard" />
      <Layout.Content>
        <div />
      </Layout.Content>
    </Layout.Root>
  );
}
