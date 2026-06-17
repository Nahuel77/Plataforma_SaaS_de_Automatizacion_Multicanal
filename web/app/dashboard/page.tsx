import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";

export default function DashboardPage() {
  return (
    <main className="flex min-h-screen">
      <Sidebar />
      <section className="flex-1 p-8 h-max">
        <div className="flex flex-row justify-between">
          <div>
            <h2 className="text-5xl my-3">¡Bienvenido, usuario!{} 👋</h2>
            <span className="text-third my-3">
              Administra tus instancias y canales desde un solo lugar.
            </span>
          </div>
          <button
            className="flex items-center text-xl justify-center rounded-md px-6 py-3 font-medium text-white
                transition hover:opacity-90 cursor-pointer"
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
            Nueva Instancia
          </button>
        </div>
        <div className="my-8">
          <h3 className="text-3xl">Tus instancias</h3>
          <div className="grid grid-cols-3 gap-4 w-full">
            <div className="flex border-4 border-secondary-border bg-secondary justify-center items-center my-3 w-full h-80 rounded">
              <span>Instancia ejemplo</span>
            </div>
            <div className="flex border-4 border-secondary-border bg-secondary justify-center items-center my-3 w-full h-80 rounded">
              <span>Instancia ejemplo</span>
            </div>
            <div className="flex border-4 border-secondary-border bg-secondary justify-center items-center my-3 w-full h-80 rounded">
              <span>Instancia ejemplo</span>
            </div>
          </div>
          <div
            className="flex flex-col border-4 bg-secondary border-dashed rounded-xl border-secondary-border
          justify-center items-center my-3 p-6"
          >
            <span
              className="material-symbols-outlined text-primary m-3"
              style={{ fontSize: "3rem" }}
            >
              add_2
            </span>
            <span className="m-3 text-primary text-xl">
              Crear nueva instancia
            </span>
            <span className="m-3 text-third">Comienza en minutos</span>
          </div>
        </div>
      </section>
    </main>
  );
}
