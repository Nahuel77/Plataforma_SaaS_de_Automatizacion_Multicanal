"use client";

import { deleteBusiness, editBusiness } from "@/lib/api/business.clients";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

type Props = {
  businessId: string;
};

type BusinessForm = {
  name?: string;
  description?: string;
  city?: string;
  address?: string;
  businessHour?: string;
};

export default function BusinessActions({ businessId }: Props) {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);

  const { register, handleSubmit } = useForm<BusinessForm>();

  async function onEdit(data: BusinessForm) {
    try {
      setIsEditing(true);

      await editBusiness(businessId, data);

      router.refresh();
    } catch (err) {
      console.error(err);
    } finally {
      setIsEditing(false);
    }
  }

  async function handleDelete() {
    try {
      await deleteBusiness(businessId);
      router.replace("/dashboard");
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>
      {/* ACTION BUTTONS */}
      <div>
        <button
          onClick={() => setIsEditing(true)}
          className="block w-full rounded-md px-6 py-3 my-3 text-white"
          style={{ background: "var(--gradient-text)" }}
        >
          Editar
        </button>

        <button
          onClick={handleDelete}
          className="block w-full rounded-md px-6 py-3 my-3 text-white"
          style={{ background: "var(--gradient-text)" }}
        >
          Eliminar
        </button>
      </div>

      {/* FORM */}
      {isEditing && (
        <form onSubmit={handleSubmit(onEdit)} className="flex flex-col my-8">
          <span>Nombre</span>
          <input
            {...register("name")}
            className="my-3 border p-3 rounded-md"
            placeholder="nombre"
          />

          <span>Descripción</span>
          <input
            {...register("description")}
            className="my-3 border p-3 rounded-md"
            placeholder="descripcion"
          />

          <span>Ciudad</span>
          <input
            {...register("city")}
            className="my-3 border p-3 rounded-md"
            placeholder="ciudad"
          />

          <span>Dirección</span>
          <input
            {...register("address")}
            className="my-3 border p-3 rounded-md"
            placeholder="direccion"
          />

          <span>Horario</span>
          <input
            {...register("businessHour")}
            className="my-3 border p-3 rounded-md"
            placeholder="horario"
          />

          <button
            disabled={isEditing}
            type="submit"
            className="rounded-md w-full px-6 py-3 text-white disabled:opacity-50"
            style={{ background: "var(--gradient-text)" }}
          >
            {isEditing ? "Guardando..." : "Guardar cambios"}
          </button>
        </form>
      )}
    </div>
  );
}
