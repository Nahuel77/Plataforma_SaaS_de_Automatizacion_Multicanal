import Channel from "@/components/channel";
import { Sidebar } from "@/components/sidebar";
import { cookies, headers } from "next/headers";
import Link from "next/link";

type Props = {
  params: {
    id: string;
  };
};

type Channel = {
  channelId: string;
  type: string;
  status: string;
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
  const h = await headers();

  if (!id) {
    throw new Error("Missing business id");
  }

  const business = await getBusinessById(id);

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/channels?businessId=${business.id}`,
    {
      headers: {
        cookie: h.get("cookie") ?? "",
      },
      cache: "no-store",
    },
  );

  const channels: Channel[] = response.ok ? await response.json() : [];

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
        <div className="my-8">
          <h3 className="text-3xl mb-6">Canales Activos</h3>

          <div className="grid grid-cols-3 gap-4 w-full">
            {channels.map((channel) => (
              <Channel key={channel.channelId} channel={channel} />
            ))}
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
    </div>
  );
}
