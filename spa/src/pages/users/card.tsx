import { ComponentProps } from "react";
import { CardGrid } from "@/components/card-grid";
import { twMerge } from "tailwind-merge";
import { User } from ".";
import { Wl } from "@/components/wrapper-label";
import { CheckCircle, CircleSlash2 } from "lucide-react";
import { useAuth } from "@/states";
import { useNavigate } from "react-router-dom";

interface Props extends ComponentProps<"div"> {
  user: User;
}

export function Card({ user, className, ...rest }: Props) {
  const [can] = useAuth((s) => [s.can]);
  const nav = useNavigate();

  function handleUpdate() {
    if (can("admin")) {
      nav(`/user/${user.id}`);
    }
  }

  return (
    <CardGrid
      data-update={can("admin")}
      className={twMerge(
        "relative grid max-h-48 grid-cols-2 data-[update=true]:hover:cursor-pointer",
        className,
      )}
      onClick={handleUpdate}
      {...rest}
    >
      <div className="absolute right-3 top-3 flex items-center gap-1 rounded-xl bg-zinc-700 px-1.5 py-1 text-white">
        {!user.status && (
          <>
            <CircleSlash2 className="h-3 w-3" />{" "}
            <span className="text-xs">Bloqueado</span>
          </>
        )}

        {user.status && (
          <>
            <CheckCircle className="h-3 w-3" />{" "}
            <span className="text-xs">Ativo</span>
          </>
        )}
      </div>
      <Wl label="Nome" copyToClipboard className="col-span-full">
        {user.name}
      </Wl>
      <Wl label="E-mail" copyToClipboard className="col-span-1">
        {user.email}
      </Wl>
      <Wl label="Perfil" className="col-span-1">
        {user.roles.map((role) => role.name).join(", ")}
      </Wl>
      <Wl label="Organizações" className="col-span-full">
        {user.organizations.map((org) => org.name).join(", ")}
      </Wl>
    </CardGrid>
  );
}
