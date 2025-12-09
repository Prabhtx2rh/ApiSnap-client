 import { apiFetch } from "../../lib/apiFetch";

export function fetchCollections() { return apiFetch("/collections"); }
export function createCollection(name) { return apiFetch("/collections", { method: "POST", body: { name } }); }
export function saveRequestToCollection(collectionId, payload) { return apiFetch(`/collections/${collectionId}/requests`, { method: "POST", body: payload }); }
