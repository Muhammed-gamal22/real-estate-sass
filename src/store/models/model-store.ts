import { create } from "zustand";
import { ModalStoreProps } from "../types";

export const useModalStore = create<ModalStoreProps>((set) => ({
    isOpenProjectModal: false,
    openProjectModal: () => set({ isOpenProjectModal: true }),
    closeProjectModal: () => set({ isOpenProjectModal: false })
}))