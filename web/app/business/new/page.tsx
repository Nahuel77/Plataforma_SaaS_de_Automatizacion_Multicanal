"use client";

import { Sidebar } from "@/components/sidebar";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

type InstanceForm = {
  name: string;
  description: string;
  city: string;
  address: string;
  businessHour: string;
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
      const response = await fetch("/api/business", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          description: data.description,
          city: data.city,
          address: data.address,
          businessHour: data.businessHour,
        }),
      });

      if (!response.ok) {
        throw new Error("Error creating business");
      }

      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("No fue posible crear el establecimiento");
    }
  }

  return (
    <div className="flex ml-64 p-8 h-max">
      <Sidebar />

      <div>
        <div className="flex items-center">
          <span
            className="material-symbols-outlined text-primary m-3 rounded-full p-1"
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
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col my-8"
          >
            <span>Nombre del establecimiento</span>

            <input
              className="my-3 border p-3 rounded-md bg-background border-secondary-border"
              {...register("name", {
                required: true,
              })}
            />

            <span>Descripcion</span>

            <input
              className="my-3 border p-3 rounded-md bg-background border-secondary-border"
              {...register("description")}
            />

            <span>Ciudad</span>

            <input
              className="my-3 border p-3 rounded-md bg-background border-secondary-border"
              {...register("city", {
                required: true,
              })}
            />

            <span>Direccion</span>

            <input
              className="my-3 border p-3 rounded-md bg-background border-secondary-border"
              {...register("address", {
                required: true,
              })}
            />

            <span>Horario</span>

            <input
              className="my-3 border p-3 rounded-md bg-background border-secondary-border"
              {...register("businessHour", {
                required: true,
              })}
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
