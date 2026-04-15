import { Permission as PermissionType } from "@/types";
import { ComponentProps, ReactNode, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { useHttp } from "@/hooks";
import { SquareLoader } from "react-spinners";
import { usePermission } from "./state";
import { useAuth } from "@/states";

interface Props extends ComponentProps<"div"> {
  role_id: string;
  permission: PermissionType;
}

export function Permission({ role_id, permission, ...rest }: Props) {
  const [isSuperAdmin] = useAuth((s) => [s.isSuperAdmin]);
  const { httpPut } = useHttp();
  const [p, setP] = useState<PermissionType>(permission);
  const [setPermission, setShowModalForm] = usePermission((s) => [
    s.setPermission,
    s.setShowModalForm,
  ]);
  const [isLoading, setIsLoading] = useState<string | null>(null);

  async function handleSave(initial: "c" | "r" | "u" | "d", checked: boolean | string) {
    setIsLoading(initial);
    const { status, data } = await httpPut(`/permissions/partial/${permission.id}`, {
      initial,
      checked,
    });

    if (status === 200) {
      setP(data);
    }
    setIsLoading(null);
  }

  function handleLoading(initial: string, children: ReactNode) {
    return isLoading === initial ? (
      <SquareLoader size={16} color="#000" className="overflow-hidden rounded-md" />
    ) : (
      children
    );
  }

  function handleEdit() {
    if (!isSuperAdmin()) return;
    setPermission({ ...permission, role_id });
    setShowModalForm(true);
  }

  return (
    <div {...rest}>
      <div className="flex items-center gap-3">
        {handleLoading("c", <Checkbox checked={p.c} onCheckedChange={(e) => handleSave("c", e)} />)}
        {handleLoading("r", <Checkbox checked={p.r} onCheckedChange={(e) => handleSave("r", e)} />)}
        {handleLoading("u", <Checkbox checked={p.u} onCheckedChange={(e) => handleSave("u", e)} />)}
        {handleLoading("d", <Checkbox checked={p.d} onCheckedChange={(e) => handleSave("d", e)} />)}
        <span
          data-link={isSuperAdmin()}
          className="font-medium data-[link='true']:cursor-pointer data-[link='true']:hover:underline"
          onClick={handleEdit}
        >
          {permission.name}
        </span>
      </div>
    </div>
  );
}
