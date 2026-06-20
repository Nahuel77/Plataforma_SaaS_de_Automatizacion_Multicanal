import { Business } from "../types/business";
import { apiFetch } from "./client";

export async function getBusiness(): Promise<Business[]> {
  return apiFetch("/business/get");
}

export async function createBusiness() {
  return apiFetch("/business/create");
}
