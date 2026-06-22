import { cookies } from "next/headers";
import Establecimiento from "@/components/establecimiento";
import { Sidebar } from "@/components/sidebar";
import Link from "next/link";

type Business = {
  id: string;
  name: string;
  description?: string;
  city: string;
};

export default async function DashboardPage() {
  const token = (await cookies()).get("token")?.value;

  if (!token) {
    throw new Error("Usuario no autenticado.");
  }

  const response = await fetch(`${process.env.API_URL}/business/get`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const businesses: Business[] = response.ok ? await response.json() : [];
  console.log("businesses: ", businesses);

  return (
    <main className="flex min-h-screen">
      <Sidebar />

      <section className="flex-1 ml-64 p-8 h-max">
        <div className="flex flex-row justify-between">
          <div>
            <h2 className="text-5xl my-3">¡Bienvenido, usuario! 👋</h2>

            <span className="text-third my-3">
              Administra tus comercios y canales desde un solo lugar.
            </span>
          </div>

          <Link
            href="/establishments/new"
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
            Nuevo establecimiento
          </Link>
        </div>

        <div className="my-8">
          <h3 className="text-3xl mb-6">Tus establecimientos</h3>

          <div className="grid grid-cols-3 gap-4 w-full">
            {businesses.map((business) => (
              <Establecimiento key={business.id} business={business} />
            ))}
          </div>

          {businesses.length === 0 && (
            <div
              className="flex flex-col border-4 bg-secondary border-dashed rounded-xl border-secondary-border
              justify-center items-center my-3 p-6 hover:border-primary cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-primary m-3"
                style={{ fontSize: "3rem" }}
              >
                add_2
              </span>

              <span className="m-3 text-primary text-xl">
                Crear nuevo establecimiento
              </span>

              <span className="m-3 text-third">Comienza en minutos</span>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
