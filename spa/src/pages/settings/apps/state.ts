import { App } from "@/types";
import { create } from "zustand";

interface BearState {
  showModalForm: boolean;
  setShowModalForm: (payload: boolean) => void;
  app: App;
  setApp: (payload: App) => void;
}

export const useApp = create<BearState>()((set) => ({
  showModalForm: false,
  setShowModalForm: (payload) => set(() => ({ showModalForm: payload })),
  app: {} as App,
  setApp: (payload) => set(() => ({ app: payload })),
}));
