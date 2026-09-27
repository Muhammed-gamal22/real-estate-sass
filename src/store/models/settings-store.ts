import { create } from "zustand";
import { SettingsStoreProps } from "../types";
const useSettingsStore = create<SettingsStoreProps>((set) => ({
    logoFile: null,
    setLogoFile: (file: File | null) => set({ logoFile: file }),
    heroFile: null,
    setHeroFile: (file: File | null) => set({ heroFile: file }),
    aboutFile: null,
    setAboutFile: (file: File | null) => set({ aboutFile: file }),
}))

export default useSettingsStore;