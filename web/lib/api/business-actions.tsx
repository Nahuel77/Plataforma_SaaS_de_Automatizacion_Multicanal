"use client";

import { deleteBusiness, editBusiness } from "@/lib/api/business.clients";
import { Business, BusinessUpdateDTO } from "@/lib/types/business";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useState } from "react";

type Props = {
  businessId: string;
  business: Business;
};

type BusinessForm = {
  name?: string;
  description?: string;
  city?: string;
  address?: string;
  businessHour?: string;
};

export default function BusinessActions({ businessId, business }: Props) {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<BusinessUpdateDTO>({
    defaultValues: {
      name: business.name,
      description: business.description,
      city: business.city,
      address: business.address,
      businessHour: business.businessHour,
    },
  });

  async function onEdit(data: BusinessForm) {
    try {
      const payload = Object.fromEntries(
        Object.entries(data).filter(
          ([_, value]) => value !== "" && value !== undefined,
        ),
      );

      await editBusiness(businessId, payload);

      setIsEditing(false);
      router.refresh();
    } catch (err) {
      console.error(err);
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
          onClick={() => setIsEditing(!isEditing)}
          className="block w-50 rounded-md px-6 py-3 my-3 text-white cursor-pointer transition hover:opacity-90"
          style={{ background: "var(--gradient-text)" }}
        >
          {isEditing ? "Cancelar" : "Editar"}
        </button>

        <button
          onClick={handleDelete}
          className="block w-50 rounded-md px-6 py-3 my-3 text-white cursor-pointer transition hover:opacity-90"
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
            placeholder="Nombre"
          />

          <span>Descripción</span>
          <input
            {...register("description")}
            className="my-3 border p-3 rounded-md"
            placeholder="Descripción"
          />

          <span>Ciudad</span>
          <input
            {...register("city")}
            className="my-3 border p-3 rounded-md"
            placeholder="Ciudad"
          />

          <span>Dirección</span>
          <input
            {...register("address")}
            className="my-3 border p-3 rounded-md"
            placeholder="Dirección"
          />

          <span>Horario</span>
          <input
            {...register("businessHour")}
            className="my-3 border p-3 rounded-md"
            placeholder="Horario"
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md w-full px-6 py-3 text-white disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ background: "var(--gradient-text)" }}
          >
            {isSubmitting ? "Guardando..." : "Guardar cambios"}
          </button>
        </form>
      )}
    </div>
  );
}
