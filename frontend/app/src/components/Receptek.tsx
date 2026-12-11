import { useState } from "react";
import { useReceptContext } from "../contexts/ReceptekContext";
import { deleteRecept } from "../services/ReceptService";
import Recept from "./Recept";

export default function Receptek() {
  const { receptekLista, setReceptekLista, kategoriakLista, load, error } =
    useReceptContext();
  const [category, setCategory] = useState(0);
  const [deleting, setDeleting] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  async function remove(id: number) {
    setDeleting(id);
    setMessage("");
    try {
      await deleteRecept(id);
      setReceptekLista((previous) =>
        previous.filter((recipe) => recipe.id !== id),
      );
    } catch (problem) {
      setMessage(
        problem instanceof Error ? problem.message : "Sikertelen törlés.",
      );
    } finally {
      setDeleting(null);
    }
  }

  if (load) return <p>Receptek betöltése…</p>;
  if (error) return <p role="alert">{error}</p>;
  const visible = receptekLista.filter(
    (recipe) => !category || recipe.kat_id === category,
  );

  return (
    <>
      <label>
        Kategóriaszűrő{" "}
        <select
          value={category}
          onChange={(e) => setCategory(Number(e.target.value))}
        >
          <option value={0}>Mind</option>
          {kategoriakLista.map((item) => (
            <option
              key={item.id}
              value={item.id}
            >
              {item.nev}
            </option>
          ))}
        </select>
      </label>
      {message && <p role="alert">{message}</p>}
      {visible.length ? (
        <table>
          <thead>
            <tr>
              <th>Név</th>
              <th>Kategória</th>
              <th>Leírás</th>
              <th>Kép</th>
              <th>Művelet</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((recipe) => (
              <Recept
                key={recipe.id}
                recept={recipe}
                kategoria={
                  kategoriakLista.find((item) => item.id === recipe.kat_id)?.nev
                }
                busy={deleting !== null}
                onDelete={() => void remove(recipe.id)}
              />
            ))}
          </tbody>
        </table>
      ) : (
        <p>Nincs megjeleníthető recept.</p>
      )}
    </>
  );
}
