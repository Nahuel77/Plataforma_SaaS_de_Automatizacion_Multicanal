import { apiFetch } from "./client";

export async function getInstances() {
  return apiFetch("/instances");
}

export async function createInstance(
  name: string,
  category: string,
  region: string,
) {
  return apiFetch("/instances", {
    method: "POST",
    body: JSON.stringify({ name, category, region }),
  });
}
