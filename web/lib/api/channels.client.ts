type ChannelType = "WHATSAPP" | "INSTAGRAM";

export async function createChannel(
  businessId: string,
  name: string,
  type: ChannelType,
) {
  const res = await fetch(`/api/channels?businessId=${businessId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({
      name,
      type,
    }),
  });

  if (!res.ok) {
    const error = await res.json();

    throw new Error(error?.message || "Failed to create channel");
  }

  return res.json();
}

export async function getQrCode(channelId: string) {
  const res = await fetch(`/api/channels/${channelId}/qrcode`, {
    cache: "no-store",
  });

  if (!res.ok) {
    const error = await res.json();

    throw new Error(error.message ?? "Failed to get QR Code");
  }

  return res.json();
}

export async function getChannelStatus(channelId: string) {
  const res = await fetch(`/api/channels/${channelId}/status`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to get channel status");
  }

  return res.json();
}

export async function disconnectChannel(channelId: string) {
  const res = await fetch(`/api/channels/${channelId}/disconnect`, {
    method: "POST",
  });

  if (!res.ok) {
    const error = await res.json();

    throw new Error(error?.message || "Failed to disconnect channel");
  }

  return res.json();
}

export async function deleteChannel(channelId: string) {
  const res = await fetch(`/api/channels/${channelId}/delete`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const error = await res.json();

    throw new Error(error?.message || "Failed to delete channel");
  }

  return res.json();
}
