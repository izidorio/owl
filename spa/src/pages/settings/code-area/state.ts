import { CodeArea } from "@/types";
import { create } from "zustand";

interface BearState {
  showModalForm: boolean;
  setShowModalForm: (payload: boolean) => void;
  codeArea: CodeArea;
  setCodeArea: (payload: CodeArea) => void;
}

export const useCodeArea = create<BearState>()((set) => ({
  showModalForm: false,
  setShowModalForm: (payload) => set(() => ({ showModalForm: payload })),
  codeArea: {} as CodeArea,
  setCodeArea: (payload) => set(() => ({ codeArea: payload })),
}));
