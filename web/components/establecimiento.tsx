"use client";

import Link from "next/link";

type Business = {
  id: string;
  name: string;
  description?: string;
  city: string;
};

type Props = {
  business: Business;
};

export default function Establecimiento({ business }: Props) {
  return (
    <Link href={`/establishments/${business.id}`}>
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
        <h3 className="text-2xl font-semibold">{business.name}</h3>

        {business.description && (
          <p className="text-third mt-2">{business.description}</p>
        )}

        <div className="flex mt-auto justify-between">
          <span className="text-sm text-third">{business.city}</span>
        </div>
      </div>
    </Link>
  );
}
