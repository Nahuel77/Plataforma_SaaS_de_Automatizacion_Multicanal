import { cookies } from "next/headers";

type Props = {
  params: {
    id: string;
  };
};

async function getBusinessById(id: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const res = await fetch(`${process.env.API_URL}/business/${id}`, {
    method: "GET",
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token ?? ""}`,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch business");
  }

  return res.json();
}

export default async function Page({ params }: Props) {
  const { id } = await params;

  if (!id) {
    throw new Error("Missing business id");
  }

  const business = await getBusinessById(id);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">{business.name}</h1>

      {business.description && (
        <p className="mt-2 text-gray-400">{business.description}</p>
      )}

      <div className="mt-4 text-sm text-gray-500">{business.city}</div>
    </div>
  );
}
