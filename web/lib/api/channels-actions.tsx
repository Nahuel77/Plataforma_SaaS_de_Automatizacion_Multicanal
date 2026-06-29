"use client";

import { deleteChannel, disconnectChannel } from "@/lib/api/channels.client";
import { useRouter } from "next/navigation";
import { notFound } from "next/navigation";

type Props = {
  businessId: string;
  channelId: string;
};

export default function ChannelActions({ businessId, channelId }: Props) {
  const router = useRouter();

  async function handleDisconnect() {
    try {
      await disconnectChannel(channelId);
      router.refresh();
    } catch (err) {
      console.error(err);
    }
  }

  async function handleDelete() {
    try {
      await deleteChannel(channelId);
      router.replace(`/business/${businessId}`);
    } catch (err) {
      notFound();
      console.error(err);
    }
  }

  return (
    <div>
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
      <button
        onClick={handleDelete}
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
        Eliminar
      </button>
    </div>
  );
}
