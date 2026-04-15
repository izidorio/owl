import { Permission } from "@/types";
import { create } from "zustand";

export type PermissionData = Permission & {
  id?: string;
  role_id: string;
};

interface StateProps {
  showModalForm: boolean;
  setShowModalForm: (payload: boolean) => void;
  permission: PermissionData;
  setPermission: (payload: PermissionData) => void;
}

export const usePermission = create<StateProps>()((set) => ({
  showModalForm: false,
  setShowModalForm: (payload) => set(() => ({ showModalForm: payload })),
  permission: {} as PermissionData,
  setPermission: (payload) => set(() => ({ permission: payload })),
}));
