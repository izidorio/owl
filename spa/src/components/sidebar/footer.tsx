import { SignOutIcon } from "@/styles";
import { useNavigate } from "react-router-dom";

export function Footer() {
  const nav = useNavigate();
  return (
    <footer className="group mt-auto flex cursor-pointer justify-center border-t py-3 text-zinc-600">
      <div
        onClick={() => nav("/logout")}
        className="txt-sm flex w-full items-center justify-between px-4 text-zinc-500 group-hover:text-zinc-700"
      >
        Sair do sistema
        <SignOutIcon className="text-lg group-hover:text-zinc-700" />
      </div>
    </footer>
  );
}
