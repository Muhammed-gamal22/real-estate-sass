export interface TokenStoreProps{
    token:string|null;
    setToken:(token:string|null)=>void;
    removeToken:()=>void;
}