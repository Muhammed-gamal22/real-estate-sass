export interface TokenStoreProps {
    token: string | null;
    setToken: (token: string | null) => void;
    removeToken: () => void;
}

export interface ModalStoreProps {
    isOpenProjectModal: boolean;
    isOpenUnitModal: boolean;
    openProjectModal: () => void;
    closeProjectModal: () => void;
    openUnitModal: () => void;
    closeUnitModal: () => void;
}