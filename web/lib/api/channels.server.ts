import { headers } from "next/headers";

export async function getChannelById(channelId: string) {
  const h = await headers();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/channels/${channelId}`,
    {
      headers: {
        cookie: h.get("cookie") ?? "",
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error("Failed to get channel");
  }

  return response.json();
}
