import { Sidebar } from "@/components/sidebar";
import { cookies } from "next/headers";
import Link from "next/link";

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
      <Sidebar />
      <div className="ml-64">
        <div className="flex justify-between my-5">
          <div>
            <h2 className="text-5xl my-3 font-bold">{business.name}</h2>

            {business.description && (
              <p className="mt-2 text-gray-400">{business.description}</p>
            )}

            <div className="mt-4 text-sm text-gray-500">{business.city}</div>
          </div>
          <Link
            href={`/business/${business.id}/channels/new`}
            className="flex self-end mt-5 mr-15 items-center text-xl justify-center rounded-md px-6 h-20 font-medium text-white transition hover:opacity-90 cursor-pointer"
            style={{
              background: "var(--gradient-text)",
            }}
          >
            <span
              className="material-symbols-outlined text-white m-3"
              style={{ fontSize: "1.5rem" }}
            >
              add_2
            </span>
            Nuevo Canal
          </Link>
        </div>
        <div
          className="flex flex-col border-4 bg-secondary
          border-dashed rounded-xl border-secondary-border
              justify-center items-center my-8 p-6 hover:border-primary
              cursor-pointer"
        >
          <span
            className="material-symbols-outlined text-primary m-3"
            style={{ fontSize: "3rem" }}
          >
            add_2
          </span>

          <span className="m-3 text-primary text-xl">Crear nuevo canal</span>
          <span className="m-3 text-third">Conecta con tus clientes</span>
        </div>
      </div>
    </div>
  );
}
