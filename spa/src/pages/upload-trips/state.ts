import { Trip } from "@/types";
import { create } from "zustand";

interface State {
  step: number;
  organizationSelected: string | null;
  setOrganizationSelected: (payload: string) => void;
  isLoading: boolean;
  setStep: (payload: number) => void;
  setIsLoading: (payload: boolean) => void;
  trips: Trip[];
  setTrips: (payload: Trip[]) => void;
}

export const useUpload = create<State>((set) => ({
  step: 1,
  organizationSelected: null,
  setOrganizationSelected: (payload: string) =>
    set(() => ({ organizationSelected: payload })),
  isLoading: false,
  setStep: (payload: number) => set(() => ({ step: payload })),
  setIsLoading: (payload: boolean) => set(() => ({ isLoading: payload })),
  trips: [],
  setTrips: (payload: Trip[]) => set(() => ({ trips: payload })),
}));
