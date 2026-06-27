"use client";

import Link from "next/link";

type Channel = {
  channelId: string;
  type: string;
  status: string;
};

type Props = {
  channel: Channel;
};

export default function Channel({ channel }: Props) {
  return (
    <Link href={`/channel/${channel.channelId}`}>
      <div
        className="
          flex
          flex-col
          border-4
          border-secondary-border
          bg-secondary
          p-6
          rounded
          h-80
          cursor-pointer
          hover:border-primary
          hover:text-primary
          transition-colors
        "
      >
        <h3 className="text-2xl font-semibold">{channel.type}</h3>
        <h2 className="text-md">estado: {channel.status}</h2>
      </div>
    </Link>
  );
}
