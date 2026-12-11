import type { kategoriaType } from "../types/kategoriaTypes";
import { GRAPHQL_URL } from "./graphql";

export async function getKategoriak(): Promise<kategoriaType[]> {
  const query = /* GraphQL */ `
    query Kategoriak {
      kategoriak {
        id
        nev
      }
    }
  `;

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ query }),
  });

  if (!response.ok) {
    throw new Error("Sikertelen GraphQL-kérés.");
  }
  const json = await response.json();
  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data.kategoriak;
}
