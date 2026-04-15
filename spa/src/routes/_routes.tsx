import { ChangePassword } from "@/pages/auth/change-password";
import { Profile } from "@/pages/auth/profile";

import { Home } from "@/pages/home";
import { Roles, Organizations } from "@/pages/settings";
import Apps from "@/pages/settings/apps";
import CodeArea from "@/pages/settings/code-area";
import SettingsPage from "@/pages/settings/settings";
import IntegrationLogsPage from "@/pages/settings/logs";
import Teste from "@/pages/settings/teste";
import UploadTrips from "@/pages/upload-trips";
import { FormStepper } from "@/pages/upload-trips/form-stepper";
import { ListUsers, FormUser } from "@/pages/users";

export interface RoutesProps {
  path: string;
  component: JSX.Element;
  can: string[];
}

export const routes: RoutesProps[] = [
  { path: "/", component: <Home />, can: [] },
  { path: "/me", component: <Profile />, can: [] },
  { path: "/change-password", component: <ChangePassword />, can: [] },
  { path: "/upload-trips", component: <UploadTrips />, can: [] },
  { path: "/form-stepper", component: <FormStepper />, can: [] },

  //users
  { path: "/users", component: <ListUsers />, can: ["r-user"] },
  { path: "/user", component: <FormUser />, can: ["c-user"] },
  { path: "/user/:id", component: <FormUser />, can: ["u-user"] },
  //settings
  { path: "/settings/roles", component: <Roles />, can: ["admin"] },
  { path: "/settings/teste", component: <Teste />, can: ["admin"] },
  {
    path: "/settings/organizations",
    component: <Organizations />,
    can: ["admin"],
  },
  { path: "/settings/apps", component: <Apps />, can: ["admin"] },
  { path: "/settings/code-area", component: <CodeArea />, can: ["admin"] },
  {
    path: "/settings/settings",
    component: <SettingsPage />,
    can: ["admin"],
  },
  {
    path: "/settings/logs",
    component: <IntegrationLogsPage />,
    can: ["admin"],
  },
];
