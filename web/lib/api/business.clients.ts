import { BusinessUpdateDTO } from "../types/business";

// export async function createChannel(businessId: string, name: string) {
//   const res = await fetch(`/api/channels?businessId=${businessId}`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     credentials: "include",
//     body: JSON.stringify({
//       name,
//       type,
//     }),
//   });

//   if (!res.ok) {
//     const error = await res.json();

//     throw new Error(error?.message || "Failed to create channel");
//   }

//   return res.json();
// }

export async function editBusiness(
  businessId: string,
  data: BusinessUpdateDTO,
) {
  const res = await fetch(`/api/business/${businessId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error?.message || "Failed to update business");
  }

  return res.json();
}

export async function deleteBusiness(businessId: string) {
  const res = await fetch(`/api/business/${businessId}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error?.message || "Failed to delete business");
  }

  return;
}
