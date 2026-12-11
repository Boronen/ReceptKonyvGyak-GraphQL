import type { receptType } from "../types/ReceptType";

interface ReceptProps {
  recept: receptType;
  kategoria?: string;
  busy: boolean;
  onDelete: () => void;
}

//'nev','kat_id','kep_eleresi_ut','leiras'
export function Recept({ recept, kategoria, busy, onDelete }: ReceptProps) {
  return (
    <tr>
      <td>{recept.nev}</td>
      <td>{kategoria}</td>
      <td>{recept.leiras}</td>
      <td>
        <img
          src={recept.kep_eleresi_ut}
          alt={recept.nev}
        />
      </td>
      <td>
        <button
          disabled={busy}
          onClick={onDelete}
        >
          Törlés
        </button>
      </td>
    </tr>
  );
}

export default Recept;
