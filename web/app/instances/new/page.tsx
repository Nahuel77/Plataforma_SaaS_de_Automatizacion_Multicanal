"use client";

import { Sidebar } from "@/components/sidebar";
import { createInstance } from "@/lib/api/instances";
import { useAuth } from "@/lib/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

type InstanceForm = {
  estName: string;
  desc: string;
  ciudad: string;
  direccion: string;
  horario: string;
};

export default function NewInstance() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<InstanceForm>();

  async function onSubmit(data: InstanceForm) {
    try {
      const response = await createInstance(
        data.estName,
        data.desc,
        data.ciudad,
        data.direccion,
        data.horario,
      );

      console.log("creado (mock)");

      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Credenciales inválidas");
    }
  }

  return (
    <div className="flex ml-64 p-8 h-max">
      <Sidebar />
      <div>
        <div className="flex items-center">
          <span
            className="material-symbols-outlined text-primary m-3 rounded-full p-1 bg-"
            style={{
              fontSize: "1.5rem",
              background: "#5313d46f",
            }}
          >
            add_2
          </span>
          <h2 className="text-xl my-8">Nuevo Establecimiento</h2>
        </div>
        <div className="bg-secondary p-6 border border-secondary-border rounded w-200">
          <h3 className="text-4xl my-3">Crea tu establecimiento</h3>
          <span className="text-third my-3">
            Configura tu instancia en segundos.
          </span>
          <form
            className="flex flex-col my-8"
            onSubmit={handleSubmit(onSubmit)}
          >
            <span>Nombre del establecimiento</span>
            <input
              className="my-3 border p-3 rounded-md bg-background border-secondary-border"
              {...register("estName")}
              placeholder="Establecimiento"
            />
            <span>Descripcion</span>
            <input
              className="my-3 border p-3 rounded-md bg-background border-secondary-border"
              {...register("desc")}
              placeholder="Descripcion"
            />
            <span>Ciudad</span>
            <input
              className="my-3 border p-3 rounded-md bg-background border-secondary-border"
              {...register("ciudad")}
              placeholder="Ciudad"
            />
            {/* Tanto para direccion como para horario, cambiar a inputs
            para direccion y para horarios */}
            <span>Direccion</span>
            <input
              className="my-3 border p-3 rounded-md bg-background border-secondary-border"
              {...register("direccion")}
              placeholder="Direccion"
            />
            <span>Horario</span>
            <input
              className="my-3 border p-3 rounded-md bg-background border-secondary-border"
              {...register("horario")}
              placeholder="Horario"
            />
            <button
              disabled={isSubmitting}
              className="inline-flex items-center justify-center rounded-md px-6 py-3 my-3 font-medium text-white transition hover:opacity-90 cursor-pointer w-full disabled:opacity-50"
              style={{
                background: "var(--gradient-text)",
              }}
              type="submit"
            >
              {isSubmitting ? "Creando..." : "Crear"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
