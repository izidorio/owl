import { UsersIcon, GearIcon, DashboardIcon, UploadIcon } from "@/styles";
import packageJson from "../../../package.json";
import { NavLink } from "./nav-link";
import { Submenu } from "./submenu";

export function Menu() {
  return (
    <div className="flex flex-col gap-2">
      <p className="px-4 text-xs leading-3 text-zinc-500">
        Versão {packageJson.version}
      </p>
      <NavLink icon={DashboardIcon} to="/" name="Dashboard" />
      {/* <NavLink icon={UploadIcon} to="/upload-trips" name="Importar Viagens" /> */}
      <NavLink icon={UploadIcon} to="/form-stepper" name="Importar Viagens" />

      <Submenu icon={UsersIcon} title="Usuários" can={["r-user"]}>
        <NavLink to="/users" name="Listar" />
        <NavLink to="/user" name="Novo" can={["c-user"]} />
      </Submenu>
      <Submenu icon={GearIcon} title="Configuração" can={["admin"]}>
        <NavLink to="/settings/organizations" name="Organizações" />
        <NavLink to="/settings/apps" name="App's" />
        <NavLink to="/settings/code-area" name="Áreas de Partida e Chegada" />
        <NavLink to="/settings/settings" name="Parâmetros" />
        <NavLink to="/settings/logs" name="Logs de importação" />
        <NavLink to="/settings/roles" name="Perfis" />
      </Submenu>
    </div>
  );
}
