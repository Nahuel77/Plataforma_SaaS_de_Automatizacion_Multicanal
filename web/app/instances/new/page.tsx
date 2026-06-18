"use client";

import { Sidebar } from "@/components/sidebar";
import { createInstance } from "@/lib/api/instances";
import { useAuth } from "@/lib/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

type InstanceForm = {
  instanceName: string;
  category: string;
  region: string;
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
        data.instanceName,
        data.category,
        data.region,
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
          <h2 className="text-xl my-8">Nueva Instancia</h2>
        </div>
        <div className="bg-secondary p-6 border border-secondary-border rounded w-200">
          <h3 className="text-4xl my-3">Crea tu instancia</h3>
          <span className="text-third my-3">
            Configura tu instancia en segundos.
          </span>
          <form
            className="flex flex-col my-8"
            onSubmit={handleSubmit(onSubmit)}
          >
            <span>Nombre de tu negocio</span>
            <input
              className="my-3 border p-3 rounded-md bg-background border-secondary-border"
              {...register("instanceName")}
              placeholder="Instancia"
            />
            <span>Descripcion</span>
            <input
              className="my-3 border p-3 rounded-md bg-background border-secondary-border"
              {...register("category")}
              placeholder="Descripcion"
            />
            <span>Region</span>
            <input
              className="my-3 border p-3 rounded-md bg-background border-secondary-border"
              {...register("region")}
              placeholder="Region"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
