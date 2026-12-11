import {
  createContext,
  useContext,
  type Dispatch,
  type SetStateAction,
} from "react";
import type { receptType } from "../types/ReceptType";
import type { kategoriaType } from "../types/kategoriaTypes";
interface ReceptContextType {
  receptekLista: receptType[];
  setReceptekLista: Dispatch<SetStateAction<receptType[]>>;
  kategoriakLista: kategoriaType[];
  load: boolean;
  error: string | null;
}

export const ReceptContext = createContext<ReceptContextType | undefined>(
  undefined,
);

export function useReceptContext() {
  const context = useContext(ReceptContext);
  if (context === undefined) {
    throw new Error(
      "A useReceptContext csak a ReceptProvider-en belül használható",
    );
  }
  return context;
}
