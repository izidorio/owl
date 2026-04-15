import { Outlet, useNavigate } from "react-router-dom";
import { SideBar } from "@/components/sidebar";
import { useEffect, useRef } from "react";
import { useHttp } from "@/hooks";
import { useAuth } from "@/states/auth";
import { getCookie } from "@/utils";
import { motion } from "framer-motion";
import { AxiosError } from "axios";

export function Protected() {
  const nav = useNavigate();
  const { httpGet } = useHttp();
  const [user, setUser] = useAuth((s) => [s.user, s.setUser]);
  const token = getCookie("token");
  const pristine = useRef(true);

  useEffect(() => {
    if (token) {
      pristine.current = false;

      httpGet("/me")
        .then(({ status, data }) => {
          if (status === 200) {
            setUser(data);
          } else {
            setUser(null);
            nav("/login");
          }
        })
        .catch((err) => {
          if (
            err instanceof AxiosError &&
            (err.response?.status === 401 || err.response?.status === 500)
          ) {
            setUser(null);
            nav("/login");
          }
        });
    }

    if (pristine.current) {
      nav("/login");
    }
  }, [httpGet, nav, setUser, token, pristine]);

  return (
    <>
      {user ? (
        <motion.div
          key="main"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.2 }}
        >
          <div className="mx-auto flex max-h-screen min-h-screen max-w-[1440px] flex-col shadow-sm md:grid md:grid-cols-[15rem_1fr]">
            <SideBar />
            <Outlet />
          </div>
        </motion.div>
      ) : null}

      {!user && <div className="flex h-screen w-screen items-center justify-center bg-zinc-100" />}
    </>
  );
}
