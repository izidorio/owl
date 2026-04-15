import { Setting } from "@/types";
import { create } from "zustand";

interface SettingsPageState {
  showModalForm: boolean;
  setShowModalForm: (payload: boolean) => void;
  setting: Setting;
  setSetting: (payload: Setting) => void;
}

export const useSettingsPage = create<SettingsPageState>()((set) => ({
  showModalForm: false,
  setShowModalForm: (payload) => set(() => ({ showModalForm: payload })),
  setting: {} as Setting,
  setSetting: (payload) => set(() => ({ setting: payload })),
}));
