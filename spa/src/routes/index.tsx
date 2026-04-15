import { useEffect } from "react";
import { useRoutes, useLocation, useNavigate } from "react-router-dom";
import SingIn from "@/pages/auth/sing-in";
import { Protected } from "./outlets";
import { Protect } from "@/pages/protect";
import { routes, RoutesProps } from "./_routes";
import { intersection } from "lodash";
import { useAuthentication } from "@/hooks";
import Forgot from "@/pages/auth/forgot";
import { getCookie } from "@/utils";
import ResetPassword from "@/pages/auth/reset-password";
import NewPassword from "@/pages/auth/new-password";
import { useAuth } from "@/states";

export function Routes() {
  const nav = useNavigate();
  const [user] = useAuth((s) => [s.user]);
  const { pathname } = useLocation();
  const { signOut } = useAuthentication();
  const token = getCookie("token");

  useEffect(() => {
    if (pathname == "/logout") {
      signOut();
      nav("/login");
    }
  }, [token, nav, pathname, signOut]);

  function checkCanAccessRoute(route: RoutesProps) {
    if (route.can.length == 0) {
      return route.component;
    }

    route.can.push("admin");
    if (intersection(route.can, user?.acl).length > 0) {
      return route.component;
    }

    return <Protect />;
  }

  const elements = useRoutes([
    { path: "/login", element: <SingIn /> },
    { path: "/logout", element: <SingIn /> },
    { path: "/auth/forgot-password", element: <Forgot /> },
    { path: "/auth/reset-password/:token", element: <ResetPassword /> },
    { path: "/auth/new-password/:token", element: <NewPassword /> },
    // routes protected
    {
      path: "/",
      element: <Protected />,
      children: routes.map((route) => ({
        path: route.path,
        element: checkCanAccessRoute(route),
      })),
    },
  ]);

  return elements;
}
