import { createContext } from "react";

type themeContextType = {
    bg:boolean;
    handleBg:()=>void
}

export const myContext = createContext<themeContextType>({
    bg:false,
    handleBg: () => {}
})