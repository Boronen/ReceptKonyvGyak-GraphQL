import { createContext, useContext, useEffect, useState, type Dispatch, type SetStateAction, type ReactNode } from "react";
import type { receptType } from "../types/ReceptType";
import { getReceptek } from "../services/ReceptService";
import type { kategoriaType } from "../types/kategoriaTypes";
import { getKategoriak } from "../services/KategoriaServices";

interface ReceptContextType{
    receptekLista: receptType[],
    setReceptekLista: Dispatch<SetStateAction<receptType[]>>,
    kategoriakLista: kategoriaType[],
    load:boolean,
    error:string|null;
}

const ReceptContext = createContext<ReceptContextType | undefined>(undefined);

export function ReceptProvider({children}:{children: ReactNode}){
    const [receptekLista, setReceptekLista]=useState<receptType[]>([])
    const [kategoriakLista, setKategoriakLista]=useState<kategoriaType[]>([])
    const [load, setLoad]=useState<boolean>(true)
    const [error, setError]=useState<string | null>(null)

    useEffect(() => {
        Promise.all([getReceptek(), getKategoriak()])
            .then(([receptek, kategoriak]) => {
                setReceptekLista(receptek)
                setKategoriakLista(kategoriak)
            })
            .catch((problem: Error) => setError(problem.message))
            .finally(() => setLoad(false))
    }, [])
    return(
        <ReceptContext.Provider value={{receptekLista, setReceptekLista, kategoriakLista, load, error}}>
            {children}
        </ReceptContext.Provider>
    )
}

export function useReceptContext() {
    const context=useContext(ReceptContext)
    if (context===undefined) {
        throw new Error("A useReceptContext csak a ReceptProvider-en belül használható");
    }
    return context
}