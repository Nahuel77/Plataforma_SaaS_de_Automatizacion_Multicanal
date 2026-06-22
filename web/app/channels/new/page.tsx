"use client";

import { Sidebar } from "@/components/sidebar";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

type ChannelForm = {
  channelType: string;
};

export default function NewChannel() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ChannelForm>();

  async function onSubmit(data: ChannelForm) {
    try {
      console.log(data);
      //   const response = await fetch("/api/channels", {
      //     method: "POST",
      //     headers: {
      //       "Content-Type": "application/json",
      //     },
      //     body: JSON.stringify({
      //       channelType: data.channelType,
      //     }),
      //   });
      //   if (!response.ok) {
      //     throw new Error("Error creating business");
      //   }
      //   router.push("/dashboard");
      //   router.refresh();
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

          <h2 className="text-xl my-8">Nuevo Canal</h2>
        </div>

        <div className="bg-secondary p-6 border border-secondary-border rounded w-200">
          <h3 className="text-4xl my-3">Crea tu canal</h3>

          <span className="text-third my-3">
            Configura tu canal en segundos.
          </span>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col my-8"
          >
            <span>Tipo del establecimiento</span>

            <select
              className="my-3 border p-3 rounded-md bg-background border-secondary-border"
              {...register("channelType", {
                required: true,
              })}
            >
              <option value="">Seleccione una opción</option>
              <option value="WHATSAPP">WhatsApp</option>
              <option value="INSTAGRAM">Instagram</option>
            </select>

            <button
              disabled={isSubmitting}
              className="
              inline-flex
              items-center
              justify-center
              rounded-md
              w-full
              px-6
              py-3
              my-3
              font-medium
              text-white
              transition
              cursor-pointer
              disabled:opacity-50
              hover:opacity-90
              "
              style={{
                background: "var(--gradient-text)",
              }}
              type="submit"
            >
              {isSubmitting ? "Creando..." : "Crear"}
            </button>
          </form>
          <div
            className="
          flex
          flex-col
          justify-center
          items-center
          w-ful
          hidden
          "
          >
            <span className="text-3xl m-5">Escanea el QR-Code</span>
            <img className="m-5" src="/QRCode.png" alt="qr" />
            <button
              className="inline-flex items-center justify-center rounded-md px-6 py-3 my-3 font-medium text-white transition hover:opacity-90 cursor-pointer w-full disabled:opacity-50"
              style={{
                background: "var(--gradient-text)",
              }}
              type="submit"
            >
              {isSubmitting ? "Creando..." : "Crear"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
