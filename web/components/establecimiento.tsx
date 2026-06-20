"use client";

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
    <div className="flex flex-col border-4 border-secondary-border bg-secondary p-6 rounded h-80">
      <h3 className="text-2xl font-semibold">{business.name}</h3>

      {business.description && (
        <p className="text-third mt-2">{business.description}</p>
      )}

      <div className="mt-auto">
        <span className="text-sm text-third">{business.city}</span>
      </div>
    </div>
  );
}
