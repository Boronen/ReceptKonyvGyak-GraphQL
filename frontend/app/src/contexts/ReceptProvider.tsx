import { useEffect, useState, type ReactNode } from "react";
import type { receptType } from "../types/ReceptType";
import { getReceptek } from "../services/ReceptService";
import type { kategoriaType } from "../types/kategoriaTypes";
import { getKategoriak } from "../services/KategoriaServices";

import { ReceptContext } from "./ReceptekContext";
export function ReceptProvider({ children }: { children: ReactNode }) {
  const [receptekLista, setReceptekLista] = useState<receptType[]>([]);
  const [kategoriakLista, setKategoriakLista] = useState<kategoriaType[]>([]);
  const [load, setLoad] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([getReceptek(), getKategoriak()])
      .then(([receptek, kategoriak]) => {
        setReceptekLista(receptek);
        setKategoriakLista(kategoriak);
      })
      .catch((problem: Error) => setError(problem.message))
      .finally(() => setLoad(false));
  }, []);
  return (
    <ReceptContext.Provider
      value={{ receptekLista, setReceptekLista, kategoriakLista, load, error }}
    >
      {children}
    </ReceptContext.Provider>
  );
}
