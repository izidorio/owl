import { create } from "zustand";
import _ from "lodash";

interface User {
  id: string;
  first_name: string;
  name: string;
  document: string;
  email: string;
  phone: string;
  avatar: any;
  acl: Array<string>;
}

interface UserState {
  user: User | null;
  setUser: (payload: User | null) => void;
  can: (acl: string | string[]) => boolean;
  isSuperAdmin: () => boolean;
}

export const useAuth = create<UserState>()((set, get) => ({
  user: null,
  setUser: (payload) => {
    if (!payload) {
      set(() => ({ user: null }));
      return;
    }

    set(() => ({ user: payload }));

    let acl: Array<string> = payload?.acl || [];
    for (const permission of acl) {
      if (permission.match(/-/)) {
        const [initialsAction, name] = permission.split("-");
        const _permissions: Array<string> = initialsAction
          .split("")
          .map((initial) => `${initial}-${name}`);
        acl = [...acl, ..._permissions];
      }
    }
    set(() => ({ user: { ...payload, acl } }));
  },

  can: (payload) => {
    const { user } = get();
    const aclUser = user?.acl || [];

    if (typeof payload === "string") {
      return _.intersection(aclUser, [payload, "admin"]).length > 0;
    }

    if (Array.isArray(payload)) {
      return _.intersection(aclUser, [payload, "admin"]).length > 0;
    }

    return false;
  },
  isSuperAdmin: () => {
    const { user } = get();
    const aclUser = user?.acl || [];
    return _.intersection(aclUser, ["sup_admin"]).length > 0;
  },
}));
