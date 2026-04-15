import { deleteCookies, setCookie } from "@/utils/cookies";
import { useHttp } from "./useHttp";

export function useAuthentication() {
  const { httpPost } = useHttp();

  async function signIn({ user, password }: { user: string; password: string }) {
    const response = await httpPost("/auth/sign-in", { user, password });

    if (response?.status === 200) {
      setCookie("token", response.data.token);
      setCookie("refreshToken", response.data.refreshToken);
      return true;
    }

    return false;
  }

  async function signOut() {
    deleteCookies(["token", "refreshToken"]);
  }

  return {
    signIn,
    signOut,
  };
}
