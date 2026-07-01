"use client";

import Link from "next/link";

type Channel = {
  id: string;
  name: string;
  type: string;
  status: string;
};

type Props = {
  businessId: string;
  channel: Channel;
};

export default function Channel({ businessId, channel }: Props) {
  return (
    <Link href={`/business/${businessId}/channels/${channel.id}`}>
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
        <h2 className="text-2xl font-semibold my-1">{channel.type}</h2>
        <h2 className="text-xl my-1">{channel.name}</h2>
        <h3 className="text-md my-1">Estado: {channel.status}</h3>
      </div>
    </Link>
  );
}
