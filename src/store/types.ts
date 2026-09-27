export interface TokenStoreProps {
    token: string | null;
    setToken: (token: string | null) => void;
    removeToken: () => void;
}

export interface ModalStoreProps {
    isOpenProjectModal: boolean;
    isOpenUnitModal: boolean;
    isOpenPropertyModal: boolean;
    openProjectModal: () => void;
    closeProjectModal: () => void;
    openUnitModal: () => void;
    closeUnitModal: () => void;
    openPropertyModal: () => void;
    closePropertyModal: () => void;
    isOpenNewClient: boolean;
    openNewClient: () => void;
    closeNewClient: () => void;
    isOpenUserModal: boolean;
    openUserModal: () => void;
    closeUserModal: () => void;
}
export interface SettingsStoreProps {
    logoFile: File | null;
    setLogoFile: (file: File | null) => void;
    heroFile: File | null;
    setHeroFile: (file: File | null) => void;
    aboutFile: File | null;
    setAboutFile: (file: File | null) => void;
}