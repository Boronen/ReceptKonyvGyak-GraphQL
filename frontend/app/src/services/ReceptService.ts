import type { receptType, UjRecept } from "../types/ReceptType";
import { GRAPHQL_URL } from "./graphql";

export async function getReceptek(): Promise<receptType[]> {
  const query = /* GraphQL */ `
    query Receptek {
      receptek {
        id
        nev
        kat_id
        leiras
        kep_eleresi_ut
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

  return json.data.receptek;
}

export async function postRecept(ujRecept: UjRecept): Promise<receptType> {
  const mutation = /* GraphQL */ `
    mutation UjRecept($input: ReceptInput!) {
      createRecept(input: $input) {
        id
        nev
        kat_id
        leiras
        kep_eleresi_ut
      }
    }
  `;

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ query: mutation, variables: { input: ujRecept } }),
  });

  if (!response.ok) {
    throw new Error("Sikertelen GraphQL-kérés.");
  }
  const json = await response.json();
  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data.createRecept;
}

export async function deleteRecept(id: number): Promise<void> {
  const mutation = /* GraphQL */ `
    mutation ReceptTorles($id: ID!) {
      deleteRecept(id: $id)
    }
  `;

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ query: mutation, variables: { id } }),
  });

  if (!response.ok) {
    throw new Error("Sikertelen GraphQL-kérés.");
  }
  const json = await response.json();
  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }
}
