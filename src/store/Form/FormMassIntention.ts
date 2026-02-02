import { create } from "zustand";

interface State {
  isShowNotification: boolean;
  message: string;

  notifyFormMass: (message: string) => void;
}

export const useFormsStore = create<State>((set) => ({
  isShowNotification: false,
  message: "",

  notifyFormMass: async (message: string) => {
    set({ isShowNotification: true, message });
    await new Promise((resolve) => setTimeout(resolve, 3000)); //wait 3 seconds
    set({ isShowNotification: false, message: "" });
  },
}));
