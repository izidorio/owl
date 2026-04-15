import { Organization } from "@/types";
import { create } from "zustand";

interface BearState {
  showModalForm: boolean;
  setShowModalForm: (payload: boolean) => void;
  organization: Organization;
  setOrganization: (payload: Organization) => void;
}

export const useOrganization = create<BearState>()((set) => ({
  showModalForm: false,
  setShowModalForm: (payload) => set(() => ({ showModalForm: payload })),
  organization: {
    id: undefined,
    name: "",
    cod_integration: "",
  },
  setOrganization: (payload) => set(() => ({ organization: payload })),
}));
