import { apiFetch } from "./client";

export async function getChannels() {
  return apiFetch("/channels");
}
