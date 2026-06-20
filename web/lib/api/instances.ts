import { apiFetch } from "./client";

export async function getInstances() {
  return apiFetch("/instances");
}

export async function createInstance(
  estName: string,
  desc: string,
  ciudad: string,
  direccion: string,
  horario: string,
) {
  return apiFetch("/instances", {
    method: "POST",
    body: JSON.stringify({ estName, desc, ciudad, direccion, horario }),
  });
}
