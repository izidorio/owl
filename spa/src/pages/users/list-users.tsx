import * as Layout from "@/components/layout";
import { UsersIcon } from "@/styles";
import { useHttp } from "@/hooks";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Paginate } from "@/components/paginate";
import { Card } from "./card";

import { WrapperLoading } from "@/components/wrapper-loading";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export type Meta = {
  filter: string;
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  first_page: number;
};

export type User = {
  id: string;
  name: string;
  document: string;
  email: string;
  phone: string;
  avatar: any;
  status: boolean;
  roles: { name: string }[];
  organizations: { name: string }[];
};

type Data = { data: User[]; meta: Meta };

export function ListUsers() {
  const { httpGet } = useHttp();
  const navigation = useNavigate();
  const [meta, setMeta] = useState<Meta>({
    filter: "",
    current_page: 1,
    first_page: 1,
    last_page: 1,
    per_page: 9,
    total: 0,
  });

  const { data, isLoading } = useQuery<Data>(
    ["users", meta.current_page, meta.filter],
    async () => {
      const { data } = await httpGet("/users", {
        params: {
          filter: meta.filter,
          page: meta.current_page,
          per_page: meta.per_page,
        },
      });
      setMeta((prev) => ({ ...prev, ...data.meta }));
      return data;
    },
    { keepPreviousData: true, staleTime: 5000 },
  );

  async function onSubmit(payload: { filter: string }) {
    setMeta((prev) => ({ ...prev, filter: payload.filter, current_page: 1 }));
  }

  async function handlePageChange({ selected }: { selected: number }) {
    setMeta((prev) => ({ ...prev, current_page: selected + 1 }));
  }

  return (
    <Layout.Root>
      <Layout.Breadcrumb icon={UsersIcon} links="Usuários" />
      <Layout.Control>
        <Layout.Search onSubmit={onSubmit} />
        <Layout.AddButton onClick={() => navigation("/user")} />
      </Layout.Control>

      <Layout.Content className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <WrapperLoading isLoading={isLoading} quantity={9}>
          <Skeleton className="col-span-full h-8" />
          <Skeleton className="col-span-full h-8" />
          <Skeleton className="col-span-3 h-8" />
          <Skeleton className="col-span-3 h-8" />
          <Skeleton className="col-span-full h-8" />
        </WrapperLoading>

        {!isLoading &&
          data?.data?.map((user) => <Card key={user.id} user={user} />)}

        <div className="col-span-full mb-4 flex justify-center">
          <Paginate paginate={meta} onPageChange={handlePageChange} />
        </div>
      </Layout.Content>
    </Layout.Root>
  );
}
