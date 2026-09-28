import { cookies } from "next/headers";

export async function getChannelById(channelId: string) {
  const token = (await cookies()).get("token")?.value;

  if (!token) {
    throw new Error("Unauthorized");
  }

  const response = await fetch(
    `${process.env.API_URL}/channels/${channelId}/getbyid`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error("Failed to get channel");
  }

  return response.json();
}