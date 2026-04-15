import { useState } from "react";
import { Role as RoleType, Options, Permission as PermissionType } from "@/types";
import { useHttp } from "@/hooks";
import * as Layout from "@/components/layout";
import { GearIcon, PlusIcon } from "@/styles";
import { Permission } from "./permission";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import ReactSelect from "react-select";
import { style } from "@/components/form/select";

import { FormPermission } from "./form-permission";
import { useQuery } from "@tanstack/react-query";
import { usePermission, PermissionData } from "./state";
import { useAuth } from "@/states";

export function Roles() {
  const [isSuperAdmin] = useAuth((s) => [s.isSuperAdmin]);
  const { httpGet } = useHttp();
  const [roleSelected, setRoleSelected] = useState<RoleType>({} as RoleType);
  const [optionsRoles, setOptionsRoles] = useState<Options>([]);
  const [permissions, setPermissions] = useState<PermissionType[]>([]);
  const [setPermission, setShowModalForm] = usePermission((s) => [
    s.setPermission,
    s.setShowModalForm,
  ]);

  const { data: roles } = useQuery<RoleType[]>({
    queryKey: ["roles"],
    queryFn: async () => {
      const { data, status } = await httpGet<RoleType[]>(`/roles`);
      if (status == 200) {
        setOptionsRoles(data.map((role) => ({ label: role.name, value: role.id })));
        if (roleSelected.id) {
          const [role] = data.filter((r) => r.id === roleSelected.id);
          setPermissions(role.permissions || []);
        }

        return data;
      }
      return [];
    },
  });

  const handleRoleChange = (option: any) => {
    if (!roles) return;
    const [roleSelected] = roles.filter((r) => r.id === option?.value);
    setRoleSelected(roleSelected);
    setPermissions(roleSelected?.permissions || []);
  };

  return (
    <Layout.Root>
      <Layout.Breadcrumb icon={GearIcon} links="Configurações - Perfis" />
      <Layout.Content>
        <div className="flex min-h-[20rem] w-96 flex-col">
          <span className="mb-1 text-zinc-600">Perfil</span>
          <div className="focus:shadow-outline w-full appearance-none rounded border leading-tight focus:outline-none data-[error=true]:border-red-500">
            <ReactSelect
              isClearable={true}
              styles={style}
              classNamePrefix="react-select"
              placeholder="Selecione"
              options={optionsRoles}
              onChange={handleRoleChange}
            />
          </div>

          {permissions.length > 0 && (
            <div className="relative ml-2 mt-4 flex flex-col">
              <div className="flex gap-3 text-xs">
                <p className="h-4 w-4 text-center">C</p>
                <p className="h-4 w-4 text-center">R</p>
                <p className="h-4 w-4 text-center">U</p>
                <p className="h-4 w-4 text-center">D</p>
              </div>
              <div className="flex flex-col gap-2">
                {permissions.map((permission) => (
                  <Permission
                    key={permission.id}
                    role_id={roleSelected.id}
                    permission={permission}
                  />
                ))}
              </div>

              <div className="mt-1 flex gap-3 text-sm text-zinc-500">
                <span className="w-4 rotate-90">Create</span>
                <span className="w-4 rotate-90">Read</span>
                <span className="w-4 rotate-90">Update</span>
                <span className="w-4 rotate-90">Delete</span>
              </div>
              {isSuperAdmin() && (
                <div className="absolute right-1 top-1">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <button
                          onClick={() => {
                            setPermission({
                              role_id: roleSelected.id,
                              c: false,
                              r: false,
                              u: false,
                              d: false,
                            } as PermissionData);
                            setShowModalForm(true);
                          }}
                          className="rounded-md bg-zinc-100 p-1.5 hover:bg-zinc-200"
                        >
                          <PlusIcon className="h-6 w-6 text-zinc-500" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent side="bottom" align="end">
                        adicionar nova permissão
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              )}
            </div>
          )}

          <FormPermission role_id={roleSelected.id} />
        </div>
      </Layout.Content>
    </Layout.Root>
  );
}
