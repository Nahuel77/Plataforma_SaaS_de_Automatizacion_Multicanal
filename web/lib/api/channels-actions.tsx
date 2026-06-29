"use client";

import { disconnectChannel } from "@/lib/api/channels.client";
import { useRouter } from "next/navigation";

type Props = {
  channelId: string;
};

export default function ChannelActions({ channelId }: Props) {
  const router = useRouter();

  async function handleDisconnect() {
    try {
      await disconnectChannel(channelId);
      router.refresh();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <button
      onClick={handleDisconnect}
      className="
        block
        max-w-md
        w-full
        rounded-md
        px-6
        py-3
        my-3
        font-medium
        text-white
        transition
        hover:opacity-90
        cursor-pointer
      "
      style={{ background: "var(--gradient-text)" }}
    >
      Desconectar
    </button>
  );
}
