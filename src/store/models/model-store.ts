import { create } from "zustand";
import { ModalStoreProps } from "../types";
export const useModalStore = create<ModalStoreProps>((set) => ({
    isOpenProjectModal: false,
    isOpenUnitModal: false,
    isOpenPropertyModal: false,
    openProjectModal: () => set({ isOpenProjectModal: true }),
    closeProjectModal: () => set({ isOpenProjectModal: false }),
    openUnitModal: () => set({ isOpenUnitModal: true }),
    closeUnitModal: () => set({ isOpenUnitModal: false }),
    openPropertyModal: () => set({ isOpenPropertyModal: true }),
    closePropertyModal: () => set({ isOpenPropertyModal: false }),
}))