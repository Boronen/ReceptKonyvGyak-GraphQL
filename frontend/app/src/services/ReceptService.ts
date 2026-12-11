import type { receptType } from "../types/ReceptType";

const API_URL='http://127.0.0.1:8000/api/receptek'

export function getReceptek() {
    return fetch(API_URL)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Failed to fetch receptek");
            }
            return response.json() as Promise<receptType[]>
        })
        
}

export function postRecept(ujRecept: receptType) {
    return fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify(ujRecept)
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error("Failed to post recept");
            }
            return response.json() as Promise<receptType>
        })
}