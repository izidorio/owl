import { toast } from "@/utils";
import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export function Protect() {
  const { pathname } = useLocation();
  const nav = useNavigate();

  useEffect(() => {
    nav("/");
    toast.error(`Você tentou acessar: "${pathname}" um recurso o qual você não tem permissão.`, {
      toastId: "protect",
    });
  }, [nav]);
  return <div>Protect</div>;
}
