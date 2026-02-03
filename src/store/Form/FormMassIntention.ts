import { create } from "zustand";

interface State {
  isShowNotification: boolean;
  error: boolean;
  message: string;

  notifyFormMass: (message: string) => void;
  errorFormMass: (message: string) => void;
}

export const useFormsStore = create<State>((set) => ({
  isShowNotification: false,
  error: false,
  message: "",

  notifyFormMass: async (message: string) => {
    set({ isShowNotification: true, message, error: false });
    await new Promise((resolve) => setTimeout(resolve, 3000)); //wait 3 seconds
    set({ isShowNotification: false, message: "" });
  },

  errorFormMass: async (message: string) => {
    set({ isShowNotification: true, message, error: true });
    await new Promise((resolve) => setTimeout(resolve, 3000)); //wait 3 seconds
    set({ isShowNotification: false, message: "" });
  },
}));
